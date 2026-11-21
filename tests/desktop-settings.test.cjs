const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = process.env.DESKTOP_REVIEW_ROOT || path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

// This fixture verifies actual event handlers and absent-control behavior, not layout.
function shell({ theme = 'system', dark = false, reduced = false, denied = false } = {}) {
  const document = { activeElement: null, documentElement: { dataset: {} } };
  const events = [], reads = [], writes = [], appends = [];
  const listeners = new Map();
  function node(dataset = {}) {
    const attrs = new Map(), handlers = new Map();
    return {
      dataset, handlers, disabled: false,
      setAttribute: (name, value) => attrs.set(name, value),
      getAttribute: name => attrs.get(name),
      addEventListener: (name, handler) => handlers.set(name, handler),
      focus() { document.activeElement = this; },
      scrollIntoView() { this.scrolled = true; },
      getClientRects: () => [{}],
      send(name, event = {}) { let prevented = false; handlers.get(name)?.({ preventDefault() { prevented = true; }, ...event }); return prevented; }
    };
  }
  const choices = ['system', 'light', 'dark'].map(themeChoice => node({ themeChoice }));
  const apps = ['world', 'welcome', 'research', 'personal', 'workbench'].map(open => node({ open }));
  const dock = node(), start = node(), settings = node(), meta = node(), relock = node();
  const controls = [...choices, relock];
  dock.querySelectorAll = selector => selector === '.scene-app' ? apps.slice() : [];
  dock.contains = item => apps.includes(item);
  dock.append = item => { appends.push(item); apps.splice(apps.indexOf(item), 1); apps.push(item); };
  settings.querySelectorAll = () => controls.filter(control => !control.disabled);
  const nodes = { 'scene-dock': dock, 'start-button': start, 'start-menu': settings };
  document.getElementById = id => {
    assert.ok(!/^(scene-motion-(?:toggle|label|note)|scene-dock-(?:shuffle|restore|status)|reset-puzzles)$/.test(id), 'removed control must not be queried: ' + id);
    return nodes[id] || null;
  };
  document.querySelectorAll = selector => selector === '[data-theme-choice]' ? choices : [];
  document.querySelector = selector => selector === 'meta[name="theme-color"]' ? meta : null;
  const media = value => ({ matches: value, addEventListener(_, handler) { this.handler = handler; }, change(value) { this.matches = value; this.handler?.(); } });
  const darkQuery = media(dark), reduceQuery = media(reduced);
  const storage = new Map([['tang-scene-theme', theme], ['tang-scene-motion', 'paused'], ['tang-dock-order-v1', JSON.stringify(apps.map(app => app.dataset.open).reverse())]]);
  const context = {
    document, window: { TangDesktop: { getLanguage: () => 'en' } },
    matchMedia: query => query.includes('color-scheme') ? darkQuery : reduceQuery,
    localStorage: {
      getItem(key) { reads.push(key); if (denied) throw new Error('storage unavailable'); return storage.get(key) || null; },
      setItem(key, value) { if (denied) throw new Error('storage unavailable'); writes.push([key, value]); storage.set(key, value); },
      removeItem() { assert.fail('cleanup must not clear user storage'); }
    },
    dispatchEvent: event => events.push(event),
    addEventListener: (name, handler) => listeners.set(name, handler),
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } }
  };
  vm.runInNewContext(read('assets/js/scene-shell.js'), context, { filename: 'scene-shell.js' });
  return { document, choices, apps, dock, start, settings, controls, meta, darkQuery, reduceQuery, reads, writes, appends, storage, events,
    language(value) { listeners.get('tang:world-language-changed')?.({ detail: { language: value } }); } };
}

test('settings initialize without retired controls and preserve fixed HTML dock order', () => {
  const h = shell();
  assert.equal(h.document.documentElement.dataset.motion, 'full');
  assert.deepEqual(h.reads.filter(key => key !== 'tang-scene-theme'), []);
  assert.deepEqual(h.appends, [], 'a stale saved order must not rearrange launchers');
  assert.equal(h.storage.get('tang-scene-motion'), 'paused');
  assert.equal(h.storage.get('tang-dock-order-v1'), '["workbench","personal","research","welcome","world"]');
  assert.deepEqual(h.writes, [], 'initialization must leave optional user storage untouched');
  assert.ok(h.apps.every(app => app.getAttribute('aria-expanded') === 'false'));
});

test('system reduced motion changes remain live without a manual motion setting', () => {
  const h = shell({ reduced: true });
  assert.equal(h.document.documentElement.dataset.motion, 'reduced');
  h.reduceQuery.change(false);
  assert.equal(h.document.documentElement.dataset.motion, 'full');
  h.reduceQuery.change(true);
  assert.equal(h.document.documentElement.dataset.motion, 'reduced');
  assert.equal(h.events.filter(event => event.type === 'tang:motion-changed').at(-1).detail.motion, 'reduced');
});

test('appearance choices, system changes, and unavailable optional storage work', () => {
  const h = shell({ dark: true });
  assert.equal(h.document.documentElement.dataset.theme, 'dark');
  h.darkQuery.change(false);
  assert.equal(h.document.documentElement.dataset.theme, 'light');
  h.choices[2].send('click');
  assert.equal(h.document.documentElement.dataset.theme, 'dark');
  assert.equal(h.document.documentElement.dataset.themePreference, 'dark');
  assert.equal(h.choices[2].getAttribute('aria-pressed'), 'true');
  assert.equal(h.choices[0].getAttribute('aria-pressed'), 'false');
  assert.deepEqual(h.writes, [['tang-scene-theme', 'dark']]);
  h.darkQuery.change(false);
  assert.equal(h.document.documentElement.dataset.theme, 'dark', 'explicit appearance survives a system change');
  const unavailable = shell({ denied: true });
  unavailable.choices[2].send('click');
  assert.equal(unavailable.document.documentElement.dataset.theme, 'dark');
});

test('dock arrows wrap in fixed order and settings trap Tab at visible controls', () => {
  const h = shell();
  h.apps[0].focus();
  assert.equal(h.dock.send('keydown', { key: 'ArrowLeft' }), true);
  assert.equal(h.document.activeElement, h.apps.at(-1));
  assert.equal(h.dock.send('keydown', { key: 'ArrowRight' }), true);
  assert.equal(h.document.activeElement, h.apps[0]);
  h.dock.send('keydown', { key: 'End' });
  assert.equal(h.document.activeElement, h.apps.at(-1));
  h.dock.send('keydown', { key: 'Home' });
  assert.equal(h.document.activeElement, h.apps[0]);
  h.controls.at(-1).focus();
  assert.equal(h.settings.send('keydown', { key: 'Tab' }), true);
  assert.equal(h.document.activeElement, h.controls[0]);
  assert.equal(h.settings.send('keydown', { key: 'Tab', shiftKey: true }), true);
  assert.equal(h.document.activeElement, h.controls.at(-1));
});

test('localization needs no removed controls and updates accessible shell names', () => {
  const h = shell();
  h.language('zh');
  assert.equal(h.start.getAttribute('aria-label'), '桌面设置');
  assert.match(h.dock.getAttribute('aria-label'), /方向键/);
  h.language('en');
  assert.equal(h.start.getAttribute('aria-label'), 'Desktop settings');
  assert.match(h.dock.getAttribute('aria-label'), /arrow keys/);
});

test('desktop removes all games and fingerprint bypass while retaining the 9-dot pattern lock gate', () => {
  const index = read('retro/desktop/index.html');
  const lockInclude = read('_includes/desktop-lock.html');
  assert.doesNotMatch(
    index + lockInclude,
    /data-open="(?:games|permutations|resume|pattern-lock)"|id="window-(?:games|permutations|resume)"|include (?:game-folder|permutation-game|penguin-post-office|retro-mini-permutation|retro-challenges)|data-lock-quick-enter|icon-touchid|id="(?:reset-puzzles|scene-motion-toggle|scene-dock-shuffle|scene-dock-restore)"/
  );
  assert.match(index, /include desktop-lock\.html\s*%}/);
  assert.match(index, /\/assets\/js\/lock-pattern\.js/);
  assert.match(index, /\/assets\/js\/desktop-lock\.js/);
  assert.doesNotMatch(read('assets/css/scene-desktop.css'), /include_relative (?:game-folder|permutation-learning|penguin-playground|retro-challenges)\.css/);
});

test('the first paint ignores a stale pause setting and follows system motion', () => {
  const page = read('retro/desktop/index.html');
  const firstScript = page.match(/<script>\s*([\s\S]*?)<\/script>/)[1]
    .replace(/{{\s*'([^']+)'\s*\|\s*relative_url\s*\|\s*jsonify\s*}}/g, (_, value) => JSON.stringify(value));
  const initialLock = page.match(/<html[^>]* data-desktop-locked="([^"]+)"/)[1];
  assert.equal(initialLock, 'true', 'the HTML initially presents the lock screen');
  function firstPaint(reduced, getItem = () => null) {
    const reads = [], rootElement = { dataset: { desktopLocked: initialLock } };
    vm.runInNewContext(firstScript, {
      window: {}, document: { documentElement: rootElement, head: { append() {} }, createElement: () => ({ append() {} }) },
      localStorage: { getItem(key) { reads.push(key); return key === 'tang-scene-motion' ? 'paused' : null; } },
      sessionStorage: { getItem },
      matchMedia: query => ({ matches: query.includes('reduced-motion') && reduced }),
      Image: class { constructor() { this.dataset = {}; this.style = { setProperty() {} }; } },
      setTimeout: () => 1, clearTimeout() {}
    });
    assert.equal(rootElement.dataset.motion, reduced ? 'reduced' : 'full');
    assert.ok(!reads.includes('tang-scene-motion'));
    return rootElement.dataset.desktopLocked;
  }
  for (const reduced of [false, true]) {
    assert.equal(firstPaint(reduced), 'true', 'fresh desktop starts locked by default');
  }
  assert.equal(firstPaint(false, key => key === 'tang-desktop-unlocked-v1' ? '1' : null), 'false', 'session unlock survives reload');
  assert.equal(firstPaint(false, () => '1'), 'true', 'an explicit lock takes precedence over a stale unlock');
  assert.equal(firstPaint(false, () => { throw new Error('storage unavailable'); }), 'true', 'unavailable storage leaves the desktop locked');
});
