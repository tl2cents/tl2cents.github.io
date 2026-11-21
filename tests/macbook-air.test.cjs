const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../assets/js/macbook-air.js'), 'utf8');

function boot({ mobile = false, saved = {}, cached = false, blank = false, withLoader = false, withStudio = false } = {}) {
  const events = {}, timers = new Map();
  const root = { dataset: withLoader ? { studioLoading: 'true' } : {} };
  let nextTimer = 0;
  const makeElement = (dataset = {}) => ({
    dataset, events: {}, hidden: true, focused: false,
    setAttribute(key, value) { this[key] = value; },
    addEventListener(key, handler) { this.events[key] = handler; },
    focus() { this.focused = true; }
  });
  const frame = makeElement(), enter = makeElement(), error = makeElement(), screen = makeElement();
  const loader = withLoader ? makeElement() : null;
  const webgl = withStudio ? makeElement() : null;
  const camera = withStudio ? makeElement() : null;
  if (loader) loader.hidden = false;
  const label = makeElement({ computerEn: 'Enter desktop', computerZh: '进入桌面' });
  const meta = makeElement();
  frame.src = '/retro/desktop/';
  frame.contentWindow = {};
  frame.contentDocument = {
    readyState: cached || blank ? 'complete' : 'loading',
    getElementById: id => cached && id === 'desktop' ? {} : null
  };
  const mobileQuery = { matches: mobile, addEventListener(_, handler) { this.change = handler; } };
  const darkQuery = { matches: false, addEventListener(_, handler) { this.change = handler; } };
  const document = {
    documentElement: root,
    getElementById: id => ({
      'desktop-frame': frame,
      'air-enter': enter,
      'air-load-error': error,
      'air-screen': screen,
      'studio-loader': loader,
      'webgl-layer': webgl,
      'css3d-camera': camera,
    })[id],
    querySelectorAll: () => [label], querySelector: () => meta
  };
  const window = { addEventListener: (type, handler) => { events[type] = handler; } };
  vm.runInNewContext(source, {
    document,
    matchMedia: query => query.includes('max-width') ? mobileQuery : darkQuery,
    localStorage: { getItem: key => saved[key] || null },
    location: { origin: 'http://127.0.0.1:4001' },
    window,
    setTimeout: (handler, delay) => { timers.set(++nextTimer, { handler, delay }); return nextTimer; },
    clearTimeout: id => timers.delete(id)
  });
  const message = (overrides = {}) => events.message({
    origin: 'http://127.0.0.1:4001', source: frame.contentWindow,
    data: { type: 'tang:computer-overview' }, ...overrides
  });
  const desktopDocument = (readyState = 'complete', signaledReady = false) => ({
    readyState, documentElement: { dataset: { desktopReady: String(signaledReady) } },
    getElementById: id => id === 'desktop' ? {} : null,
  });
  const loadDesktop = () => {
    frame.contentDocument = desktopDocument();
    frame.events.load();
  };
  if (withStudio) window.TangMacbookStudioController.mount3D(() => ({ setMode() {} }));
  return { root, frame, enter, error, screen, label, mobileQuery, darkQuery, events, timers, message,
    desktopDocument, loadDesktop,
    timeout: () => { for (const { handler } of [...timers.values()]) handler(); } };
}

test('overview is inert; entering and returning retain the live iframe', () => {
  const ui = boot(), identity = ui.frame.contentWindow;
  assert.equal(ui.root.dataset.computerView, 'overview');
  assert.equal(ui.frame.inert, true);
  assert.equal(ui.frame.tabIndex, -1);
  ui.loadDesktop();
  ui.enter.events.click();
  assert.equal(ui.root.dataset.computerView, 'desktop');
  assert.equal(ui.frame.inert, false);
  assert.equal(ui.frame.tabIndex, 0);
  assert.equal(ui.frame.focused, true);
  ui.message();
  assert.equal(ui.root.dataset.computerView, 'overview');
  assert.equal(ui.enter.focused, true);
  assert.equal(ui.frame.inert, true);
  assert.equal(ui.frame.contentWindow, identity);
  assert.equal(ui.frame.src, '/retro/desktop/');
});

test('clicking directly on the desktop screen in overview enters immediately without clicking bottom controls', () => {
  const ui = boot({ cached: true });
  assert.equal(ui.root.dataset.computerView, 'overview');
  ui.screen.events.click();
  assert.equal(ui.root.dataset.computerView, 'desktop');
  assert.equal(ui.frame.inert, false);
  assert.equal(ui.frame.focused, true);
});

test('only the expected child document can request the computer overview', () => {
  const ui = boot();
  ui.enter.events.click();
  for (const message of [
    { origin: 'https://example.com' },
    { source: {} },
    { data: { type: 'tang:other-message' } },
    { data: null }
  ]) {
    ui.message(message);
    assert.equal(ui.root.dataset.computerView, 'desktop');
  }
  ui.message();
  assert.equal(ui.root.dataset.computerView, 'overview');
});

test('the live studio desktop toggles the screen view and full screen only for the same-origin iframe', () => {
  const data = { type: 'tang:toggle-desktop-fullscreen' };
  const ui = boot({ withStudio: true, cached: true });
  ui.message({ data });
  assert.equal(ui.root.dataset.computerView, 'overview');
  ui.enter.events.click();
  assert.equal(ui.root.dataset.computerView, 'screen');
  ui.message({ data, origin: 'https://example.com' });
  ui.message({ data, source: {} });
  assert.equal(ui.root.dataset.computerView, 'screen');
  ui.message({ data });
  assert.equal(ui.root.dataset.computerView, 'desktop');
  ui.message({ data });
  assert.equal(ui.root.dataset.computerView, 'screen');
  assert.equal(ui.frame.inert, false);

  const phone = boot({ withStudio: true, mobile: true, cached: true });
  phone.enter.events.click();
  phone.message({ data });
  assert.equal(phone.root.dataset.computerView, 'desktop');
  const fallback = boot({ cached: true });
  fallback.enter.events.click();
  fallback.message({ data });
  assert.equal(fallback.root.dataset.computerView, 'desktop');
});

test('phones show the phone-on-desk scene, pick up into the desktop, and can put the phone back down', () => {
  const ui = boot({ mobile: true });
  assert.equal(ui.root.dataset.phoneDesk, 'true');
  assert.equal(ui.root.dataset.computerView, 'overview', 'phone starts lying on the desk');
  assert.equal(ui.frame.inert, true, 'desk phone preview is not interactive');
  ui.enter.events.click();
  assert.equal(ui.root.dataset.computerView, 'desktop', 'tapping picks the phone up full-screen');
  assert.equal(ui.frame.inert, false);
  ui.message();
  assert.equal(ui.root.dataset.computerView, 'overview', 'child "back to desk" puts the phone down');
  ui.mobileQuery.matches = false;
  ui.mobileQuery.change();
  assert.equal(ui.root.dataset.phoneDesk, 'false');
  assert.equal(ui.root.dataset.computerView, 'overview');
});

test('phone desk markup: live iframe scaled into a tilted phone with playful desk props, and no WebGL on phones', () => {
  const html = fs.readFileSync(path.join(__dirname, '../retro/index.html'), 'utf8');
  for (const id of ['phone-desk', 'phone-device', 'phone-overlay', 'phone-pickup', 'desk-cube']) {
    assert.match(html, new RegExp(`id="${id}"`), `${id} exists`);
  }
  for (const prop of ['mug', 'glasses', 'notebook', 'cube']) {
    assert.match(html, new RegExp(`data-desk-prop="${prop}"`), `desk prop ${prop}`);
  }
  assert.match(html, /dataset\.phoneDesk = 'true'/, 'phones flagged before first paint');
  assert.match(html, /if \(!compact\.matches\) load\(\)/, 'WebGL bundle is lazy-loaded only on wide screens');
  const css = fs.readFileSync(path.join(__dirname, '../assets/css/macbook-air.css'), 'utf8');
  assert.match(css, /html\[data-phone-desk="true"\]:not\(\[data-computer-view="desktop"\]\) \.air-screen/);
  assert.match(css, /@keyframes phone-buzz/);
});

test('cached desktop readiness cancels the fallback; about:blank does not', () => {
  const cached = boot({ cached: true });
  assert.equal(cached.timers.size, 0);
  cached.timeout();
  assert.equal(cached.error.hidden, true);
  cached.enter.events.click();
  assert.equal(cached.frame.focused, true);
  const blank = boot({ blank: true });
  assert.equal(blank.timers.size, 1);
  blank.timeout();
  assert.equal(blank.error.hidden, false);
  blank.frame.events.load();
  assert.equal(blank.error.hidden, false, 'a blank load cannot clear the desktop error');
  blank.loadDesktop();
  assert.equal(blank.timers.size, 0);
  assert.equal(blank.error.hidden, true);
});

test('verified desktop DOM readiness reveals the scene before iframe load, without a loading hold', () => {
  const ui = boot({ mobile: true, withLoader: true });
  const data = { type: 'tang:desktop-ready' };
  ui.frame.contentDocument = ui.desktopDocument('interactive');
  ui.message({ data });
  assert.equal(ui.root.dataset.studioLoading, 'true', 'an unmarked child document is not ready');

  ui.frame.contentDocument.documentElement.dataset.desktopReady = 'true';
  ui.message({ origin: 'https://example.com', data });
  ui.message({ source: {}, data });
  assert.equal(ui.root.dataset.studioLoading, 'true', 'messages from other origins or frames are ignored');

  ui.message({ data });
  assert.equal(ui.root.dataset.studioLoading, 'false');
  assert.deepEqual([...ui.timers.values()].map(timer => timer.delay), [220], 'only the short exit fade remains');
  ui.frame.contentDocument.readyState = 'complete';
  ui.frame.events.load();
  assert.equal(ui.timers.size, 1, 'the later load event does not repeat readiness');
});

test('stored language and theme changes propagate without reloading the desktop', () => {
  const saved = { 'tang-os-world-language': 'zh', 'tang-scene-theme': 'dark' };
  const ui = boot({ saved });
  assert.equal(ui.root.lang, 'zh');
  assert.equal(ui.label.textContent, '进入桌面');
  assert.equal(ui.root.dataset.theme, 'dark');
  saved['tang-os-world-language'] = 'en';
  saved['tang-scene-theme'] = 'light';
  ui.events.storage({ key: 'tang-os-world-language' });
  assert.equal(ui.root.lang, 'en');
  assert.equal(ui.label.textContent, 'Enter desktop');
  assert.equal(ui.root.dataset.theme, 'light');
  assert.equal(ui.frame.src, '/retro/desktop/');
});

test('3D studio HUD omits top prompt, bookshelf button & hover text hints, uses Light/Dark Background labels, and supports book popover card', () => {
  const retroHtml = fs.readFileSync(path.join(__dirname, '../retro/index.html'), 'utf8');
  assert.equal(retroHtml.includes('id="studio-nav-guide"'), false, 'top desktop prompt bar removed');
  assert.equal(retroHtml.includes('id="studio-books-focus"'), false, 'bookshelf button removed from HUD');
  assert.equal(retroHtml.includes('id="studio-hover-hint"'), false, 'floating hover text prompt removed');
  assert.equal(retroHtml.includes('id="studio-book-inspect-hint"'), false, 'book details omit the interaction hint');
  assert.equal(retroHtml.includes('日光工作室'), false, 'silly Daylight Studio label removed');
  assert.equal(retroHtml.includes('浅色背景'), true, 'Light Background label present');
  assert.equal(retroHtml.includes('id="studio-loader"'), true, 'initial loading screen curtain present');
  assert.equal(retroHtml.includes('data-studio-loading="true"'), true, 'starts in studio loading state');
  assert.equal(retroHtml.includes('data-lid-open="true"'), true, 'starts with laptop lid open');

  const events = {};
  const root = { dataset: {} };
  const makeEl = (dataset = {}) => ({
    dataset,
    events: {},
    hidden: true,
    style: {},
    setAttribute(key, value) { this[key] = value; },
    addEventListener(key, handler) { this.events[key] = handler; },
    focus() {},
  });

  const frame = makeEl();
  frame.src = '/retro/desktop/';
  frame.contentWindow = {};
  frame.contentDocument = { readyState: 'complete', getElementById: () => ({}) };

  const enter = makeEl();
  const error = makeEl();
  const screen = makeEl();
  const webgl = makeEl();
  const cssCam = makeEl();
  const themeToggle = makeEl();
  const themeLabel = makeEl({ computerEn: 'Light Background', computerZh: '浅色背景' });
  const resetViewBtn = makeEl();
  const bookCard = makeEl();
  const bookDismiss = makeEl();
  const bookPutback = makeEl();
  const bookPrev = makeEl();
  const bookNext = makeEl();
  const bookCoverWrap = makeEl();
  const bookCover = makeEl();
  const bookBadge = makeEl();
  const bookCounter = makeEl();
  const bookTitle = makeEl();
  const bookSubtitle = makeEl();
  const bookMeta = makeEl();
  const bookLink = makeEl();
  const overviewBtn = makeEl({ studioView: 'overview' });
  const orbitBtn = makeEl({ studioView: 'orbit' });

  const idMap = {
    'desktop-frame': frame,
    'air-enter': enter,
    'air-load-error': error,
    'air-screen': screen,
    'webgl-layer': webgl,
    'css3d-camera': cssCam,
    'studio-theme-toggle': themeToggle,
    'studio-theme-label': themeLabel,
    'studio-view-reset': resetViewBtn,
    'studio-book-card': bookCard,
    'studio-book-dismiss': bookDismiss,
    'studio-book-putback': bookPutback,
    'studio-book-prev': bookPrev,
    'studio-book-next': bookNext,
    'studio-book-cover-wrap': bookCoverWrap,
    'studio-book-cover': bookCover,
    'studio-book-badge': bookBadge,
    'studio-book-counter': bookCounter,
    'studio-book-title': bookTitle,
    'studio-book-subtitle': bookSubtitle,
    'studio-book-meta': bookMeta,
    'studio-book-link': bookLink,
  };

  const store = { 'tang-os-world-language': 'zh' };
  const win = { addEventListener: (type, handler) => { events[type] = handler; } };
  vm.runInNewContext(source, {
    document: {
      documentElement: root,
      getElementById: id => idMap[id],
      querySelectorAll: sel => sel === '[data-studio-view]' ? [overviewBtn, orbitBtn] : [themeLabel],
      querySelector: () => makeEl(),
    },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    localStorage: { getItem: key => store[key] || null, setItem: (key, val) => { store[key] = val; } },
    location: { origin: 'http://127.0.0.1:4002' },
    window: win,
    innerWidth: 1440,
    innerHeight: 900,
    setTimeout: () => 1,
    clearTimeout: () => {},
  });

  let rendererCallbacks = null;
  let clearedBookCount = 0;
  let resetViewCount = 0;
  const steppedDirs = [];
  win.TangMacbookStudioController.mount3D(opts => {
    rendererCallbacks = opts;
    return {
      setMode() {},
      setLidOpen() {},
      isLidOpen: () => false,
      setLanguage() {},
      setEvening() {},
      focusBookcase() {},
      stepSelectedBook(dir) { steppedDirs.push(dir); },
      resetView() { resetViewCount += 1; },
      clearSelectedBook() { clearedBookCount += 1; },
    };
  });

  assert.equal(root.dataset.studioReady, 'true');
  assert.equal(rendererCallbacks.initialLidOpen, true, '3D laptop mounts open by default');
  assert.equal(root.dataset.studioLoading, 'false', 'loading curtain dismisses cleanly once frame and 3D studio are ready');
  assert.equal(themeLabel.textContent, '浅色背景');
  themeToggle.events.click();
  assert.equal(themeLabel.textContent, '深色背景');
  themeToggle.events.click();
  assert.equal(themeLabel.textContent, '浅色背景');

  resetViewBtn.events.click();
  assert.equal(resetViewCount, 1);

  // Wheel / drag or direct 3D bookcase click syncs HUD state cleanly without a separate bookshelf button
  rendererCallbacks.onModeSync('bookshelf');
  assert.equal(root.dataset.computerView, 'bookshelf');
  assert.equal(orbitBtn['aria-pressed'], 'true');
  assert.equal(overviewBtn['aria-pressed'], 'false');

  // Hovering an interactive item emits zero floating text prompt
  const sampleBook = {
    id: 'su-lv-zhi-wang',
    index: 0,
    total: 11,
    column: 'literature',
    title: '素履之往',
    subtitle: '木心作品第一辑',
    author: '木心',
    publisher: '广西师范大学出版社 · 理想国',
    year: '2007',
    url: 'https://book.douban.com/subject/1949679/',
    coverDataUrl: 'data:image/jpeg;base64,AAA',
  };
  rendererCallbacks.onHoverItem('book:su-lv-zhi-wang', 600, 420, sampleBook);

  // Clicking a book opens the popover card with jump URL, index counter & cover preview
  rendererCallbacks.onSelectBook(sampleBook);
  assert.equal(bookCard.hidden, false);
  assert.equal(bookBadge.textContent, 'Literature');
  assert.equal(bookTitle.textContent, '《素履之往》');
  assert.equal(bookCounter.textContent, '1 / 11');
  assert.equal(bookLink.href, 'https://book.douban.com/subject/1949679/');
  assert.equal(bookCover.src, 'data:image/jpeg;base64,AAA');

  // Prev / Next buttons step through books cleanly
  bookPrev.events.click();
  bookNext.events.click();
  assert.deepEqual(steppedDirs, [-1, 1]);

  // Escape key puts the book back on the shelf and hides the card
  events.keydown({ key: 'Escape' });
  assert.equal(bookCard.hidden, true);
  assert.equal(clearedBookCount, 1);
});
