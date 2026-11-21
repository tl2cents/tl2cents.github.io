const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const index = read('retro/desktop/index.html');

// Offline event/DOM fixture: selectors, ancestry, focus, right-click menu & user folders.
function desktopHarness({ width = 800, height = 600, viewport, studioView } = {}) {
  let document, selection = '', topSurface, language = 'en';
  const storage = new Map();

  class Node {
    constructor(tag = 'div', attributes = {}) {
      this.tagName = tag; this.attrs = attributes; this.dataset = {}; this.children = [];
      this.parent = null; this.style = { setProperty() {} }; this.listeners = new Map();
      this.hidden = 'hidden' in attributes; this._text = ''; this.value = attributes.value || '';
      this.classes = new Set((attributes.class || '').split(' ').filter(Boolean));
      Object.entries(attributes).forEach(([key, value]) => {
        if (key.startsWith('data-')) this.dataset[key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
      });
      this.classList = {
        contains: c => this.classes.has(c), add: (...cs) => cs.forEach(c => this.classes.add(c)),
        remove: (...cs) => cs.forEach(c => this.classes.delete(c)),
        toggle: (c, on = !this.classes.has(c)) => on ? this.classes.add(c) : this.classes.delete(c)
      };
    }
    set textContent(text) { this._text = String(text); this.children.forEach(child => { child.parent = null; }); this.children = []; }
    get textContent() { return this._text + this.children.map(child => child.textContent).join(''); }
    set className(value) { this.classes = new Set(String(value).split(' ').filter(Boolean)); this.attrs.class = String(value); }
    get className() { return [...this.classes].join(' '); }
    append(...children) {
      children.forEach(child => {
        if (typeof child === 'string' || typeof child === 'number') {
          this.children.push({ textContent: String(child), parent: this, remove() {}, matches: () => false, querySelectorAll: () => [] });
          return;
        }
        child.remove();
        child.parent = this;
        this.children.push(child);
      });
    }
    replaceWith(replacement) {
      if (!this.parent) return;
      const idx = this.parent.children.indexOf(this);
      if (idx >= 0) {
        replacement.remove();
        replacement.parent = this.parent;
        this.parent.children[idx] = replacement;
        this.parent = null;
      }
    }
    remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); this.parent = null; }
    contains(node) { return node === this || this.children.some(child => child.contains(node)); }
    matches(selector) {
      return selector.split(',').some(part => {
        const simple = part.trim(), tag = /^[a-z][\w-]*/i.exec(simple)?.[0];
        if (tag && tag !== this.tagName) return false;
        if ([...simple.matchAll(/\.([\w-]+)/g)].some(match => !this.classes.has(match[1]))) return false;
        if ([...simple.matchAll(/#([\w-]+)/g)].some(match => this.attrs.id !== match[1])) return false;
        return [...simple.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)].every(([, key, value]) => {
          const attrVal = key.startsWith('data-')
            ? (this.dataset[key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] ?? this.attrs[key])
            : this.attrs[key];
          return attrVal !== undefined && (value === undefined || attrVal === value);
        });
      });
    }
    closest(selector) { return this.matches(selector) ? this : this.parent?.closest(selector) || null; }
    querySelectorAll(selector) { return this.children.flatMap(child => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]); }
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    setAttribute(key, value) {
      this.attrs[key] = String(value);
      if (key.startsWith('data-')) this.dataset[key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = String(value);
    }
    getAttribute(key) { return this.attrs[key]; }
    removeAttribute(key) { delete this.attrs[key]; }
    hasAttribute(key) { return key in this.attrs; }
    getClientRects() { for (let node = this; node; node = node.parent) if (node.hidden) return []; return [this.getBoundingClientRect()]; }
    getBoundingClientRect() { return this.bounds || { left: 20, top: 80, width: 440, height: 300, bottom: 380 }; }
    focus() {
      if (document.activeElement === this) return;
      document.activeElement = this;
      dispatch('focus', this);
      dispatch('focusin', this);
    }
    select() {}
    addEventListener(type, fn, options = {}) {
      const entries = this.listeners.get(type) || [];
      entries.push({ fn, capture: options === true || Boolean(options.capture) }); this.listeners.set(type, entries);
    }
  }

  const make = (tag, attrs, parent) => { const node = new Node(tag, attrs); parent?.append(node); return node; };
  document = new Node('document');
  const html = make('html', {}, document); html.dataset.desktopLocked = 'false'; document.documentElement = html;
  document.getElementById = id => document.querySelector(`#${id}`);
  document.createElement = tag => new Node(tag);
  document.createElementNS = (_, tag) => new Node(tag);
  document.elementFromPoint = () => topSurface;

  const header = make('header', { class: 'desktop-menubar' }, html); header.bounds = { bottom: 56 };
  const startControl = make('div', { class: 'start-control' }, header);
  const start = make('button', { id: 'start-button' }, startControl);
  const settings = make('div', { id: 'start-menu', hidden: '' }, startControl);
  make('button', { 'data-desktop-relock': '' }, settings);

  const desktop = make('main', { id: 'desktop' }, html);
  desktop.bounds = { left: 0, top: 56, width, height: height - 56, bottom: height };
  const scenery = make('div', { id: 'desktop-world' }, desktop);
  const wallpaper = make('div', { id: 'world-scene' }, scenery);

  const surfaceLayer = make('div', { id: 'desktop-surface-layer', class: 'desktop-surface-layer' }, desktop);
  const folderGrid = make('div', { id: 'desktop-folder-grid', class: 'desktop-folder-grid' }, surfaceLayer);
  const widgets = make('aside', { id: 'desktop-widgets', class: 'desktop-widgets' }, surfaceLayer);

  const dock = make('footer', { class: 'taskbar' }, html); dock.bounds = { top: height - 100, height: 80 };
  const taskList = make('div', { id: 'task-list', hidden: '' }, dock);
  make('div', { id: 'desktop-announcement' }, desktop);

  const wins = {}, buttons = {}, launchers = {};
  for (const id of ['welcome', 'research', 'workbench', 'blogs', 'projects', 'photography', 'ai-gallery', 'user-folder', 'user-file']) {
    const win = make('section', { id: `window-${id}`, 'data-window': id, class: 'os-window', hidden: '' }, desktop);
    wins[id] = win;
    const titlebar = make('div', {}, win);
    if (id === 'user-folder') {
      make('span', { id: 'user-folder-window-title' }, titlebar);
      make('span', { id: 'user-folder-path' }, win);
      make('textarea', { id: 'user-folder-notes' }, win);
    } else if (id === 'user-file') {
      make('span', { id: 'user-file-window-title' }, titlebar);
      make('span', { id: 'user-file-path' }, win);
      const fmtWrap = make('div', { class: 'user-file-seg' }, win);
      make('button', { 'data-file-format': 'txt' }, fmtWrap);
      make('button', { 'data-file-format': 'md' }, fmtWrap);
      const viewWrap = make('div', { id: 'user-file-view-seg' }, win);
      make('button', { 'data-file-view': 'edit' }, viewWrap);
      make('button', { 'data-file-view': 'split' }, viewWrap);
      make('button', { 'data-file-view': 'preview' }, viewWrap);
      make('button', { id: 'user-file-rename-btn' }, win);
      make('button', { id: 'user-file-delete-btn' }, win);
      const panes = make('div', { id: 'user-file-panes', 'data-view': 'edit' }, win);
      make('textarea', { id: 'user-file-editor' }, panes);
      make('article', { id: 'user-file-preview', hidden: '' }, panes);
      make('span', { id: 'user-file-stats' }, win);
      make('span', { id: 'user-file-saved' }, win);
    } else if (id === 'blogs') {
      make('span', { 'data-desktop-name': 'blogs' }, titlebar);
      const search = make('div', { class: 'blogs-search-controls' }, win);
      make('input', {
        id: 'blogs-search-input',
        'data-placeholder-en': 'Search posts…',
        'data-placeholder-zh': '搜索文章…'
      }, search);
      make('button', { id: 'blogs-search-clear', hidden: '' }, search);
      const picker = make('div', { id: 'blogs-tag-picker' }, search);
      make('input', { id: 'blogs-filter-input', role: 'combobox', 'aria-expanded': 'false' }, picker);
      make('button', { id: 'blogs-filter-clear', hidden: '' }, picker);
      const popup = make('div', { id: 'blogs-filter-popup', hidden: '' }, picker);
      const filter = make('div', { id: 'blogs-filter-list', role: 'listbox' }, popup);
      make('div', { id: 'blogs-filter-empty', hidden: '' }, popup);
      make('div', { id: 'blogs-filter-all', 'data-blog-filter': '', 'data-world-en': 'All tags', 'data-world-zh': '全部标签' }, filter);
      make('div', { id: 'blogs-tag-options' }, filter);
      const topics = make('div', { id: 'blogs-topic-options' }, filter);
      for (const [cat, en, zh] of [['zkp', 'ZKP', '零知识'], ['pqc', 'PQC & Math', '后量子'], ['ctf', 'CTF', 'CTF 题解']]) {
        make('div', { id: `blogs-topic-${cat}`, 'data-blog-filter': `topic:${cat}`, 'data-world-en': en, 'data-world-zh': zh }, topics);
      }
      const noteList = make('div', { id: 'blogs-note-list' }, win);
      const samplePosts = [
        {
          id: 'fast-fourier-transform',
          cat: 'pqc',
          date: '2026-04-29',
          titleEn: 'Fast Fourier Transform and Number Theoretic Transform',
          titleZh: '快速傅里叶变换与数论变换',
          summaryEn: 'Cooley-Tukey FFT and finite-field NTT.',
          summaryZh: '快速傅里叶变换与数论变换原理。',
          tags: 'FFT,fft,NTT,Post-Quantum',
          url: 'https://blog.tang.cat/2026/04/29/Fast-Fourier-Transform.html',
          urlEn: 'https://blog.tang.cat/2026/04/29/Fast-Fourier-Transform-en.html',
          bilingual: 'true'
        },
        {
          id: 'zkp-groth16',
          cat: 'zkp',
          date: '2026-01-29',
          titleEn: 'ZK-SNARK: Deep Dive into Groth16',
          titleZh: 'ZK-SNARK：深入理解 Groth16 证明系统',
          summaryEn: 'R1CS, QAP and Groth16 pairing verification.',
          summaryZh: 'R1CS、QAP 与 Groth16 双线性配对验证。',
          tags: 'ZKP,Groth16,QAP',
          url: 'https://blog.tang.cat/2026/01/29/ZKP-Deep-Dive-into-Groth16.html',
          urlEn: 'https://blog.tang.cat/2026/01/29/ZKP-Deep-Dive-into-Groth16.html',
          bilingual: 'false'
        }
      ];
      samplePosts.forEach((p, idx) => {
        const row = make('button', {
          class: `blogs-note-item${idx === 0 ? ' is-selected' : ''}`,
          'data-blog-id': p.id,
          'data-blog-cat': p.cat,
          'data-date': p.date,
          'data-cat-en': p.cat.toUpperCase(),
          'data-cat-zh': p.cat.toUpperCase(),
          'data-title-en': p.titleEn,
          'data-title-zh': p.titleZh,
          'data-summary-en': p.summaryEn,
          'data-summary-zh': p.summaryZh,
          'data-tags': p.tags,
          'data-reading': '15',
          'data-bilingual': p.bilingual,
          'data-url': p.url,
          'data-url-en': p.urlEn
        }, noteList);
        make('strong', { class: 'blogs-note-title' }, row);
        make('span', { class: 'blogs-note-snippet' }, row);
      });
      make('p', { id: 'blogs-empty-state', hidden: '' }, win);
      const reader = make('article', { id: 'blogs-reader' }, win);
      make('time', { id: 'blogs-detail-date' }, reader);
      make('span', { id: 'blogs-detail-cat' }, reader);
      make('span', { id: 'blogs-detail-reading' }, reader);
      make('span', { id: 'blogs-detail-bilingual' }, reader);
      make('h3', { id: 'blogs-detail-title' }, reader);
      make('p', { id: 'blogs-detail-summary' }, reader);
      make('a', { id: 'blogs-detail-open', href: '' }, reader);
      make('a', { id: 'blogs-detail-alt-lang', href: '' }, reader);
      make('span', { id: 'blogs-detail-alt-label' }, reader);
    } else if (id === 'projects') {
      make('span', { 'data-desktop-name': 'projects' }, titlebar);
      const grid = make('div', { id: 'projects-grid' }, win);
      const projCard = make('article', {
        class: 'project-item-card',
        'data-project-id': 'lock-game',
        'data-title-en': 'The Most Complicated Lock Pattern Game',
        'data-title-zh': '最复杂的九宫斜率解锁游戏',
        'data-subtitle-en': 'Combinatorial Slope-Covering Puzzle',
        'data-subtitle-zh': '组合斜率解锁博弈',
        'data-cat-en': 'Interactive Math & Game',
        'data-cat-zh': '数学博弈',
        'data-status-en': 'Live Web App',
        'data-status-zh': '在线可玩',
        'data-summary-en': 'Connect all nodes while covering every distinct slope.',
        'data-summary-zh': '连接所有格点并覆盖全部互异斜率。',
        'data-url': 'https://tang.cat/lock-game',
        'data-repo-url': 'https://github.com/tl2cents/lock-game',
        'data-repo-label': 'tl2cents/lock-game',
        'data-stack': 'TypeScript,Next.js',
        'data-metrics': JSON.stringify([{ label_en: 'Grid', label_zh: '九宫', value: '3×3 · 8 Slopes' }]),
        'data-highlights-en': JSON.stringify(['GCD jump check']),
        'data-highlights-zh': JSON.stringify(['GCD 跨越检测'])
      }, grid);
      make('span', { class: 'project-card-cat' }, projCard);
      make('h3', { class: 'project-card-title' }, projCard);
      make('p', { class: 'project-card-subtitle' }, projCard);
      make('p', { class: 'project-card-summary' }, projCard);
      const backdrop = make('div', { id: 'project-quicklook-backdrop', hidden: '' }, win);
      const qlCard = make('div', { id: 'project-quicklook-card', hidden: '' }, backdrop);
      make('span', { id: 'ql-project-category' }, qlCard);
      make('span', { id: 'ql-project-status' }, qlCard);
      make('button', { id: 'project-quicklook-close' }, qlCard);
      make('h3', { id: 'ql-project-title' }, qlCard);
      make('p', { id: 'ql-project-subtitle' }, qlCard);
      make('div', { id: 'ql-project-metrics' }, qlCard);
      make('p', { id: 'ql-project-summary' }, qlCard);
      make('ul', { id: 'ql-project-highlights' }, qlCard);
      make('div', { id: 'ql-project-stack' }, qlCard);
      make('a', { id: 'ql-project-live', href: '' }, qlCard);
      make('a', { id: 'ql-project-repo', href: '' }, qlCard);
      make('span', { id: 'ql-project-repo-label' }, qlCard);
    } else {
      make('span', { 'data-desktop-name': id }, titlebar);
    }
    buttons[id] = {
      close: make('button', { 'data-close': id }, titlebar),
      minimize: make('button', { 'data-minimize': id }, titlebar)
    };
  }
  for (const key of ['welcome', 'research', 'workbench']) {
    const node = make('button', { class: 'scene-app', 'data-open': key }, dock);
    launchers[key] = node;
    make('svg', {}, node);
    const label = make('span', { 'data-desktop-name': key }, node);
    label.textContent = key;
  }

  const portalWrap = make('div', { class: 'dock-portal', id: 'dock-portal' }, dock);
  const portalButton = make('button', { class: 'scene-app dock-portal-button', id: 'dock-portal-button', 'aria-expanded': 'false' }, portalWrap);
  const portalMenu = make('div', { class: 'dock-portal-menu', id: 'dock-portal-menu', role: 'menu', hidden: '' }, dock);
  const portalHome = make('a', { role: 'menuitem', href: '/' }, portalMenu);

  const menu = make('div', { id: 'desktop-context-menu', class: 'desktop-context-menu', role: 'menu', hidden: '' }, desktop);
  menu.bounds = { width: 218, height: 196 };
  const openFolderItem = make('button', { role: 'menuitem', 'data-desktop-action': 'open-folder', 'data-folder-only': '', hidden: '' }, menu);
  make('span', { 'data-world-en': 'Open Folder', 'data-world-zh': '打开文件夹' }, openFolderItem);
  const renameFolderItem = make('button', { role: 'menuitem', 'data-desktop-action': 'rename-folder', 'data-folder-only': '', hidden: '' }, menu);
  make('span', { 'data-world-en': 'Rename Folder', 'data-world-zh': '重命名' }, renameFolderItem);
  const deleteFolderItem = make('button', { role: 'menuitem', 'data-desktop-action': 'delete-folder', 'data-folder-only': '', hidden: '' }, menu);
  make('span', { 'data-world-en': 'Delete Folder', 'data-world-zh': '删除文件夹' }, deleteFolderItem);
  const newFolderItem = make('button', { role: 'menuitem', 'data-desktop-action': 'new-folder' }, menu);
  const newFileMdItem = make('button', { role: 'menuitem', 'data-desktop-action': 'new-file-md' }, menu);
  const newFileTxtItem = make('button', { role: 'menuitem', 'data-desktop-action': 'new-file-txt' }, menu);
  const cycleWallItem = make('button', { role: 'menuitem', 'data-desktop-action': 'cycle-wallpaper' }, menu);
  const item = make('button', { role: 'menuitem', 'data-open': 'workbench' }, menu);

  const window = new Node('window');
  const hostMessages = [];
  if (studioView) {
    html.dataset.hostView = studioView;
    window.location = { origin: 'https://example.test' };
    window.parent = Object.assign(new Node('window'), {
      postMessage: (message, origin) => hostMessages.push([message.type, origin]),
    });
  }
  window.getSelection = () => ({ toString: () => selection });
  window.matchMedia = query => ({ matches: query === '(max-width: 760px)' && width <= 760 });
  if (viewport) window.visualViewport = Object.assign(new Node('viewport'), viewport);

  function dispatch(type, target = wallpaper, extra = {}) {
    const event = {
      type, target, pointerId: 1, button: type === 'contextmenu' ? 2 : 0, isPrimary: true,
      clientX: 40, clientY: 90, defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; },
      stopPropagation() { this.stopped = true; },
      ...extra
    };
    const chain = []; for (let node = target; node; node = node.parent) chain.push(node);
    const invoke = (node, capture) => { event.currentTarget = node; (node.listeners.get(type) || []).filter(entry => entry.capture === capture).forEach(entry => entry.fn(event)); };
    for (const node of [...chain].reverse()) { invoke(node, true); if (event.stopped) return event; }
    for (const node of chain) { invoke(node, false); if (event.stopped) return event; }
    return event;
  }

  const localStorage = {
    getItem: key => storage.has(key) ? storage.get(key) : null,
    setItem: (key, val) => storage.set(key, String(val)),
  };
  const context = vm.createContext({ document, window, innerWidth: width, innerHeight: height, localStorage, setTimeout() {}, requestAnimationFrame() { return 1; } });
  vm.runInContext(read('assets/js/retro.js'), context, { filename: 'retro.js' });
  window.TangDesktop.getLanguage = () => language;
  vm.runInContext(read('assets/js/desktop-launchers.js'), context, { filename: 'desktop-launchers.js' });

  return {
    document, html, desktop, scenery, wallpaper, folderGrid, widgets, wins, buttons, launchers,
    portalButton, portalMenu, portalHome, taskList, menu,
    openFolderItem, renameFolderItem, deleteFolderItem, newFolderItem, newFileMdItem, newFileTxtItem, cycleWallItem, item,
    start, settings, window, storage, hostMessages,
    dispatch,
    click: node => dispatch('click', node),
    tap(target = wallpaper, extra = {}) { dispatch('pointerdown', target, extra); return dispatch('pointerup', target, extra); },
    rightClick: (target = wallpaper, extra = {}) => dispatch('contextmenu', target, extra),
    setSelection: value => { selection = value; },
    setTopSurface: value => { topSurface = value; },
    make: (tag, attrs, parent = scenery) => make(tag, attrs, parent),
    setLanguage(next) { language = next; dispatch('tang:world-language-changed', window, { detail: { language } }); }
  };
}

test('desktop markup keeps the weather and globe widgets, photography album, and fixed Dock', () => {
  const dock = index.split('<nav class="scene-dock"')[1].split('</nav>')[0];
  const ids = [...dock.matchAll(/data-open="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(ids, ['world', 'welcome', 'research', 'personal', 'workbench']);
  assert.doesNotMatch(index, /data-open="(?:games|permutations|resume|pattern-lock)"|mode='app'|retro-challenges\.mjs|puzzle-math-view\.js|penguin-playground\.js/);
  assert.match(index, /include desktop-lock\.html(?:\s|%)/);
  assert.match(index, /id="desktop-folder-grid"/);
  assert.doesNotMatch(index, /id="desktop-photo-widget"/);
  assert.match(index, /id="window-photography"/);
  assert.doesNotMatch(index, /studio-photos\/portrait\.jpg/);
  assert.match(index, /id="desktop-weather-widget"/);
  assert.match(index, /id="desktop-globe-widget"/);
  assert.match(index, /id="desktop-globe-canvas"/);
  assert.match(index, /id="window-projects"/);
  assert.match(index, /id="window-photography"/);
  assert.match(index, /id="window-ai-gallery"/);
  assert.match(index, /#icon-blog-cat/);
  assert.match(index, /data-desktop-action="new-folder"/);

  const menubar = index.split('<header class="desktop-menubar">')[1].split('</header>')[0];
  assert.doesNotMatch(menubar, /<a\b/);
});

test('primary left-click does NOT open context menu; right-click opens menu clamped within viewport edges', () => {
  for (const [width, height] of [[320, 568], [800, 600], [844, 390]]) {
    const h = desktopHarness({ width, height });
    // Left click must keep the desktop context menu closed
    h.tap(h.wallpaper, { clientX: 60, clientY: 120 });
    assert.equal(h.menu.hidden, true);

    // Right click opens the desktop context menu clamped inside viewport bounds
    for (const [x, y] of [[0, 0], [width - 1, height - 1]]) {
      const ev = h.rightClick(h.wallpaper, { clientX: x, clientY: y });
      assert.equal(ev.defaultPrevented, true);
      assert.equal(h.menu.hidden, false);
      assert.equal(h.openFolderItem.hidden, true, 'folder-only actions hidden when right-clicking blank desktop');
      const left = parseFloat(h.menu.style.left), top = parseFloat(h.menu.style.top);
      assert.ok(left >= 8 && left + 218 <= width - 8);
      assert.ok(top >= 8 && top + 196 <= height - 8);
      assert.equal(h.document.activeElement, h.newFolderItem);
    }
    h.click(h.item);
    assert.equal(h.wins.workbench.hidden, false);
    assert.equal(h.menu.hidden, true);
  }
  const h = desktopHarness({ viewport: { offsetLeft: 30, offsetTop: 120, width: 390, height: 340 } });
  h.rightClick(h.wallpaper, { clientX: 799, clientY: 599 });
  assert.equal(h.menu.style.left, '194px');
  assert.equal(h.menu.style.top, '256px');
});

test('double-click toggles full screen only on the unlocked Studio desktop background', () => {
  const h = desktopHarness({ studioView: 'screen' });
  const doubles = target => h.dispatch('dblclick', target);
  assert.equal(doubles(h.wallpaper).defaultPrevented, true);
  h.html.dataset.hostView = 'desktop';
  assert.equal(doubles(h.desktop).defaultPrevented, true);
  assert.deepEqual(h.hostMessages, Array(2).fill(['tang:toggle-desktop-fullscreen', 'https://example.test']));

  doubles(h.folderGrid.querySelector('.desktop-folder-item'));
  doubles(h.wins.blogs.querySelector('#blogs-detail-summary'));
  doubles(h.widgets);
  h.html.dataset.hostView = 'orbit';
  doubles(h.wallpaper);
  h.html.dataset.hostView = 'desktop';
  h.html.dataset.embeddedPhone = 'true';
  doubles(h.wallpaper);
  h.html.dataset.embeddedPhone = 'false';
  h.html.dataset.desktopLocked = 'true';
  doubles(h.wallpaper);
  assert.equal(h.hostMessages.length, 2);
  assert.equal(desktopHarness().dispatch('dblclick').defaultPrevented, false, 'standalone desktop has no view to toggle');
});

test('default desktop renders built-in Blogs, Projects, Photography & AI Gallery folders, evokes Project Quick-Look Card, and supports New Folder', () => {
  const h = desktopHarness();
  assert.equal(h.folderGrid.children.length, 4, '4 built-in folders rendered on fresh desktop');
  assert.deepEqual(
    h.folderGrid.children.map(btn => btn.dataset.folderId),
    ['blogs', 'projects', 'photography', 'ai-gallery']
  );
  const blogsBtn = h.folderGrid.children[0];
  const projectsBtn = h.folderGrid.children[1];
  assert.equal(blogsBtn.querySelector('.desktop-folder-label').textContent, 'Blogs');
  assert.equal(projectsBtn.querySelector('.desktop-folder-label').textContent, 'Projects');

  // Clicking Projects folder opens Projects window and clicking lock-game evokes Quick-Look Card
  h.click(projectsBtn);
  assert.equal(h.wins.projects.hidden, false);
  const lockGameCard = h.document.getElementById('projects-grid').children[0];
  const qlCard = h.document.getElementById('project-quicklook-card');
  assert.equal(qlCard.hidden, true);
  h.click(lockGameCard);
  assert.equal(qlCard.hidden, false, 'clicking project card evokes Quick-Look Card');
  assert.equal(h.document.getElementById('ql-project-live').getAttribute('href'), 'https://tang.cat/lock-game');
  assert.equal(h.document.getElementById('ql-project-repo').getAttribute('href'), 'https://github.com/tl2cents/lock-game');
  h.dispatch('keydown', h.wins.projects, { key: 'Escape' });
  assert.equal(qlCard.hidden, true, 'Escape dismisses Quick-Look Card first');
  assert.equal(h.wins.projects.hidden, false);

  // Clicking Blogs desktop folder opens the Blogs notepad window directly
  h.click(blogsBtn);
  assert.equal(h.wins.blogs.hidden, false);
  assert.equal(h.document.getElementById('blogs-detail-title').textContent, 'Fast Fourier Transform and Number Theoretic Transform');

  // Instant search filters the notepad list and updates detail view to matching note
  const searchInput = h.document.getElementById('blogs-search-input');
  searchInput.value = 'groth16';
  h.dispatch('input', searchInput);
  assert.equal(h.wins.blogs.querySelectorAll('.blogs-note-item').filter(note => !note.hidden).length, 1);
  assert.equal(h.document.getElementById('blogs-detail-title').textContent, 'ZK-SNARK: Deep Dive into Groth16');
  assert.match(h.document.getElementById('blogs-detail-open').getAttribute('href'), /Groth16/);

  // Right-clicking any built-in folder allows Open but hides Rename & Delete
  for (const builtinBtn of h.folderGrid.children.slice(0, 4)) {
    h.rightClick(builtinBtn, { clientX: 90, clientY: 120 });
    assert.equal(h.openFolderItem.hidden, false);
    assert.equal(h.renameFolderItem.hidden, true);
    assert.equal(h.deleteFolderItem.hidden, true);
  }

  h.rightClick(h.wallpaper, { clientX: 120, clientY: 160 });
  assert.equal(h.menu.hidden, false);
  h.click(h.newFolderItem);
  assert.equal(h.menu.hidden, true);
  assert.equal(h.folderGrid.children.length, 5, 'New Folder adds a user folder alongside the 4 built-in folders');

  const createdBtn = h.folderGrid.children[4];
  const renameInput = createdBtn.querySelector('.desktop-folder-rename-input');
  assert.ok(renameInput, 'new folder enters inline rename mode immediately');
  renameInput.value = 'Crypto Ideas';
  h.dispatch('keydown', renameInput, { key: 'Enter' });

  const updatedBtn = h.folderGrid.children[4];
  assert.equal(updatedBtn.querySelector('.desktop-folder-label').textContent, 'Crypto Ideas');

  // Right-clicking directly on the folder reveals folder-specific actions
  h.rightClick(updatedBtn, { clientX: 90, clientY: 120 });
  assert.equal(h.openFolderItem.hidden, false);
  assert.equal(h.renameFolderItem.hidden, false);
  assert.equal(h.deleteFolderItem.hidden, false);

  h.click(h.openFolderItem);
  assert.equal(h.wins['user-folder'].hidden, false);
  assert.equal(h.taskList.children.length, 0, 'desktop folders do not clutter the Dock task list');

  h.rightClick(updatedBtn, { clientX: 90, clientY: 120 });
  h.click(h.deleteFolderItem);
  assert.equal(h.folderGrid.children.length, 4);
  assert.equal(h.wins['user-folder'].hidden, true);
});

test('desktop context menu creates Markdown and Text files with live safe Markdown preview, format switching, rename and delete', () => {
  const h = desktopHarness();
  assert.match(index, /data-desktop-action="new-file-md"/);
  assert.match(index, /data-desktop-action="new-file-txt"/);
  assert.match(index, /id="window-user-file"/);

  // Create Markdown file
  h.rightClick(h.wallpaper, { clientX: 120, clientY: 160 });
  h.click(h.newFileMdItem);
  assert.equal(h.folderGrid.children.length, 5, 'New Markdown adds desktop file item');
  assert.equal(h.wins['user-file'].hidden, false, 'opens file editor automatically');
  assert.equal(h.document.getElementById('user-file-window-title').textContent, 'untitled.md');
  assert.equal(h.document.getElementById('user-file-panes').dataset.view, 'split', 'Markdown defaults to split view on desktop');

  const mdEditor = h.document.getElementById('user-file-editor');
  const mdPreview = h.document.getElementById('user-file-preview');
  mdEditor.value = '# Crypto Notes\n\n- **Groth16** setup\n- [Blog](https://blog.tang.cat/)';
  h.dispatch('input', mdEditor);
  assert.equal(mdPreview.hidden, false);
  assert.match(mdPreview.textContent, /Crypto Notes/);
  assert.match(mdPreview.textContent, /Groth16 setup/);
  assert.equal(mdPreview.querySelector('a')?.href, 'https://blog.tang.cat/');

  // Switch format to TXT hides preview & updates extension
  const txtBtn = h.wins['user-file'].querySelector('[data-file-format="txt"]');
  h.click(txtBtn);
  assert.equal(h.document.getElementById('user-file-window-title').textContent, 'untitled.txt');
  assert.equal(mdPreview.hidden, true);
  assert.equal(h.document.getElementById('user-file-panes').dataset.view, 'edit');

  // Create second plain text file via New Text File menu action
  h.rightClick(h.wallpaper, { clientX: 140, clientY: 180 });
  h.click(h.newFileTxtItem);
  assert.equal(h.folderGrid.children.length, 6);
  const secondFileBtn = h.folderGrid.children[5];
  assert.equal(secondFileBtn.querySelector('.desktop-folder-label').textContent, 'untitled-2.txt');

  // Context menu labels adapt to File when right-clicking a user file
  h.rightClick(secondFileBtn, { clientX: 90, clientY: 120 });
  assert.equal(h.openFolderItem.hidden, false);
  assert.equal(h.openFolderItem.textContent, 'Open File');
  assert.equal(h.deleteFolderItem.textContent, 'Delete File');
  h.click(h.deleteFolderItem);
  assert.equal(h.folderGrid.children.length, 5);
});

test('right-click menu ignores controls, windows, widgets, dock, selections and obscured scenery', () => {
  const h = desktopHarness();
  const controls = ['button', 'a', 'input', 'select', 'textarea', 'summary'].map(tag => h.make(tag));
  controls.push(h.make('div', { role: 'button' }), h.make('div', { contenteditable: 'true' }), h.make('div', { 'data-drag': '' }));
  for (const target of [...controls, h.wins.research, h.widgets, h.launchers.welcome, h.portalButton]) {
    h.rightClick(target);
    assert.equal(h.menu.hidden, true);
  }
  h.setSelection('selected text'); h.rightClick(); assert.equal(h.menu.hidden, true); h.setSelection('');
  h.setTopSurface(h.wins.research); h.rightClick(); assert.equal(h.menu.hidden, true);
  h.setTopSurface(undefined); h.rightClick(); assert.equal(h.menu.hidden, false);
});

test('Escape closes context menu or portal popover before closing open windows, and arrows navigate visible items', () => {
  const h = desktopHarness();
  h.click(h.launchers.welcome);
  h.dispatch('keydown', h.desktop, { key: 'F10', shiftKey: true });
  assert.equal(h.menu.hidden, false);
  assert.equal(h.document.activeElement, h.newFolderItem);

  assert.equal(h.dispatch('keydown', h.newFolderItem, { key: 'ArrowDown' }).defaultPrevented, true);
  assert.equal(h.document.activeElement, h.newFileMdItem);
  assert.equal(h.dispatch('keydown', h.newFileMdItem, { key: 'ArrowDown' }).defaultPrevented, true);
  assert.equal(h.document.activeElement, h.newFileTxtItem);
  assert.equal(h.dispatch('keydown', h.newFileTxtItem, { key: 'ArrowDown' }).defaultPrevented, true);
  assert.equal(h.document.activeElement, h.cycleWallItem);

  assert.equal(h.dispatch('keydown', h.cycleWallItem, { key: 'End' }).defaultPrevented, true);
  assert.equal(h.document.activeElement, h.item);

  assert.equal(h.dispatch('keydown', h.item, { key: 'Home' }).defaultPrevented, true);
  assert.equal(h.document.activeElement, h.newFolderItem);

  const escape = h.dispatch('keydown', h.newFolderItem, { key: 'Escape' });
  assert.ok(escape.defaultPrevented && escape.stopped);
  assert.equal(h.wins.welcome.hidden, false);
  assert.equal(h.menu.hidden, true);
  assert.equal(h.document.activeElement, h.desktop);

  h.portalMenu.hidden = false;
  h.portalButton.setAttribute('aria-expanded', 'true');
  const portalEscape = h.dispatch('keydown', h.portalHome, { key: 'Escape' });
  assert.equal(portalEscape.defaultPrevented, true);
  assert.equal(h.portalMenu.hidden, true);
  assert.equal(h.wins.welcome.hidden, false);

  h.dispatch('keydown', h.desktop, { key: 'ContextMenu' });
  assert.equal(h.menu.hidden, false);
  h.dispatch('keydown', h.newFolderItem, { key: 'Tab' });
  assert.equal(h.menu.hidden, true);
  assert.equal(h.document.activeElement, h.desktop);

  h.rightClick(); h.dispatch('pointerdown', h.start); assert.equal(h.menu.hidden, true);
  h.rightClick(); h.buttons.welcome.close.focus(); assert.equal(h.menu.hidden, true);
});

test('lock state blocks both launchers and right-click menu, and locale updates the menu label', () => {
  const h = desktopHarness();
  h.html.dataset.desktopLocked = 'true';
  h.rightClick();
  h.dispatch('keydown', h.desktop, { key: 'ContextMenu' });
  assert.equal(h.menu.hidden, true);
  h.click(h.launchers.welcome);
  assert.equal(h.wins.welcome.hidden, true);

  h.html.dataset.desktopLocked = 'false';
  h.rightClick();
  assert.equal(h.menu.hidden, false);

  h.html.dataset.desktopLocked = 'true';
  h.dispatch('tang:desktop-lock-changed', h.window);
  assert.equal(h.menu.hidden, true);

  h.setLanguage('zh');
  assert.equal(h.menu.getAttribute('aria-label'), '桌面');
});

test('retired game IDs cannot create tasks or revive retired windows', () => {
  const h = desktopHarness();
  for (const id of ['games', 'permutations', 'resume', 'pattern-lock']) h.window.TangDesktop.openWindow(id);
  assert.equal(h.taskList.children.length, 0);
  assert.ok(Object.values(h.wins).every(win => win.hidden));
});

test('narrow Blogs opens the localized post from the list with one activation', () => {
  const h = desktopHarness({ width: 390 });
  const row = h.wins.blogs.querySelector('.blogs-note-item');
  const opened = [];
  h.window.open = (...args) => opened.push(args);

  h.dispatch('click', row, { detail: 1 });
  h.dispatch('click', row, { detail: 2 });
  h.dispatch('dblclick', row, { detail: 2 });
  h.setLanguage('zh');
  h.dispatch('click', row, { detail: 0 });
  assert.deepEqual(opened, [
    [row.dataset.urlEn, '_blank', 'noopener,noreferrer'],
    [row.dataset.url, '_blank', 'noopener,noreferrer'],
  ]);

  const wide = desktopHarness({ width: 1100 });
  const second = wide.wins.blogs.querySelectorAll('.blogs-note-item')[1];
  wide.window.open = (...args) => opened.push(args);
  wide.click(second);
  assert.equal(opened.length, 2);
  assert.equal(wide.document.getElementById('blogs-detail-title').textContent, second.dataset.titleEn);
  wide.dispatch('dblclick', second);
  assert.equal(opened.at(-1)[0], second.dataset.urlEn);
});

test('Blogs filters the tag picker as the reader types and combines a selected tag with the article query', () => {
  assert.match(index, /id="blogs-filter-input"[^>]+role="combobox"/);
  assert.doesNotMatch(index, /blogs-filter-chip|blogs-note-tag|blogs-paper-tags/);

  const h = desktopHarness({ width: 320 });
  const search = h.document.getElementById('blogs-search-input');
  const filter = h.document.getElementById('blogs-filter-input');
  const popup = h.document.getElementById('blogs-filter-popup');
  const tags = h.document.getElementById('blogs-tag-options');
  const empty = h.document.getElementById('blogs-empty-state');
  const reader = h.document.getElementById('blogs-reader');
  const visible = () => h.wins.blogs.querySelectorAll('.blogs-note-item').filter(row => !row.hidden)
    .map(row => row.dataset.blogId);

  h.click(h.folderGrid.children[0]);
  assert.deepEqual(tags.children.map(option => option.textContent), ['FFT', 'Groth16', 'NTT', 'Post-Quantum', 'QAP', 'ZKP']);
  assert.equal(filter.value, '');
  assert.deepEqual(visible(), ['fast-fourier-transform', 'zkp-groth16']);

  filter.focus();
  assert.equal(popup.hidden, false);
  assert.equal(filter.getAttribute('aria-expanded'), 'true');
  filter.value = 'QUan';
  h.dispatch('input', filter);
  assert.deepEqual(tags.children.filter(option => !option.hidden).map(option => option.textContent), ['Post-Quantum']);
  assert.deepEqual(visible(), ['fast-fourier-transform', 'zkp-groth16']);
  assert.equal(h.dispatch('keydown', filter, { key: 'ArrowDown' }).defaultPrevented, true);
  assert.equal(filter.getAttribute('aria-activedescendant'), 'blogs-tag-option-3');
  h.dispatch('keydown', filter, { key: 'Enter', isComposing: true });
  assert.equal(popup.hidden, false);
  h.dispatch('keydown', filter, { key: 'Enter' });
  assert.equal(popup.hidden, true);
  assert.equal(filter.value, 'Post-Quantum');
  assert.deepEqual(visible(), ['fast-fourier-transform']);
  search.value = 'Groth16';
  h.dispatch('input', search);
  assert.deepEqual(visible(), []);
  assert.equal(empty.hidden, false);
  assert.equal(reader.hidden, true);

  h.click(h.document.getElementById('blogs-search-clear'));
  assert.equal(filter.value, 'Post-Quantum');
  assert.deepEqual(visible(), ['fast-fourier-transform']);
  assert.equal(reader.hidden, false);

  h.setLanguage('zh');
  assert.equal(tags.getAttribute('aria-label'), '标签');
  assert.equal(filter.getAttribute('aria-label'), '按标签或主题筛选文章');

  filter.focus();
  filter.value = '知识';
  h.dispatch('input', filter);
  const topic = h.document.getElementById('blogs-topic-zkp');
  assert.equal(topic.hidden, false);
  h.click(topic);
  assert.equal(filter.value, '零知识');
  assert.deepEqual(visible(), ['zkp-groth16']);

  filter.value = 'no such tag';
  h.dispatch('input', filter);
  assert.equal(h.document.getElementById('blogs-filter-empty').hidden, false);
  assert.equal(h.dispatch('keydown', filter, { key: 'Escape' }).defaultPrevented, true);
  assert.equal(popup.hidden, true);
  assert.equal(filter.value, '零知识');
  h.click(filter);
  h.dispatch('pointerdown', search);
  assert.equal(popup.hidden, true);

  h.click(h.document.getElementById('blogs-filter-clear'));
  assert.equal(filter.value, '');
  assert.deepEqual(visible(), ['fast-fourier-transform', 'zkp-groth16']);
});
