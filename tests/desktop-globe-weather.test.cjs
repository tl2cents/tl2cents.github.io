const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const globeSource = fs.readFileSync(path.join(root, 'assets/js/desktop-globe-weather.js'), 'utf8');

function mountGlobeHarness({ lang = 'en', theme = 'light' } = {}) {
  const els = new Map();
  const makeEl = id => {
    const el = {
      id,
      hidden: false,
      width: 244,
      height: 176,
      textContent: '',
      innerHTML: '',
      children: [],
      listeners: {},
      attrs: {},
      dataset: {},
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
      emit(type, ev = {}) { for (const fn of this.listeners[type] || []) fn({ stopPropagation() {}, button: 0, ...ev }); },
      append(...nodes) {
        this.children.push(...nodes);
        this.textContent = this.children.map(n => typeof n === 'string' ? n : n.textContent).join('');
      },
      getBoundingClientRect: () => ({ width: 244, height: 176 }),
      getContext: () => ({
        save() {}, restore() {}, scale() {}, clearRect() {}, beginPath() {}, closePath() {},
        arc() {}, arcTo() {}, moveTo() {}, lineTo() {}, fill() {}, stroke() {}, clip() {},
        fillRect() {}, setLineDash() {}, fillText() {},
        measureText: txt => ({ width: String(txt).length * 6 }),
        createLinearGradient: () => ({ addColorStop() {} }),
        createRadialGradient: () => ({ addColorStop() {} }),
      }),
    };
    if (id) els.set(id, el);
    return el;
  };

  for (const id of [
    'desktop-weather-launcher', 'wx-launcher-summary', 'desktop-weather-panel', 'wx-hide-btn',
    'desktop-weather-widget', 'desktop-globe-widget', 'desktop-globe-canvas',
    'wx-visitor-city', 'wx-visitor-icon', 'wx-visitor-temp', 'wx-visitor-desc',
    'wx-beijing-icon', 'wx-beijing-temp', 'wx-beijing-desc',
    'desktop-globe-copy', 'desktop-globe-replay', 'wx-unit-toggle',
    'wx-card-visitor', 'wx-card-beijing'
  ]) {
    makeEl(id);
  }

  const document = {
    documentElement: { lang, dataset: { theme, desktopLocked: 'false', motion: 'reduced' } },
    getElementById: id => els.get(id) || null,
    createElement: () => makeEl(null),
  };
  const window = {
    devicePixelRatio: 2,
    TangDesktop: { getLanguage: () => lang },
    addEventListener() {},
  };

  const ctx = vm.createContext({
    document,
    window,
    Intl,
    Math,
    Date,
    Number,
    String,
    JSON,
    Promise,
    performance: { now: () => 1500 },
    sessionStorage: { getItem: () => null, setItem() {} },
    setTimeout: () => 1,
    clearTimeout() {},
    requestAnimationFrame: () => 1,
  });
  vm.runInContext(globeSource, ctx, { filename: 'desktop-globe-weather.js' });
  return { api: window.TangGlobeWeather, els, document, window };
}

test('Josh Comeau–inspired Globe & Dual Weather calculates accurate Haversine distances, spherical slerp, and toggles km/miles', () => {
  const { api, els } = mountGlobeHarness({ lang: 'en', theme: 'dark' });
  assert.ok(api, 'TangGlobeWeather API mounts cleanly');

  // Beijing (116.4074, 39.9042) to Shanghai (121.4737, 31.2304) ~ 1,068 km
  const bjToSh = api.haversineKm(121.4737, 31.2304, api.BEIJING.lon, api.BEIJING.lat);
  assert.ok(bjToSh > 1050 && bjToSh < 1090, `expected ~1068 km, got ${bjToSh}`);

  // Beijing to New York (-74.0060, 40.7128) ~ 10,990 km
  const bjToNy = api.haversineKm(-74.0060, 40.7128, api.BEIJING.lon, api.BEIJING.lat);
  assert.ok(bjToNy > 10900 && bjToNy < 11080, `expected ~10990 km, got ${bjToNy}`);

  // Hybrid sphere projection keeps BOTH New York and Beijing visible simultaneously on wide horizon
  const mid = api.slerpLonLat(-74.0060, 40.7128, api.BEIJING.lon, api.BEIJING.lat, 0.5);
  const horizonRad = 1.95;
  const pNy = api.projectSpherePoint(-74.0060, 40.7128, mid[0], mid[1], 122, 88, 76, horizonRad);
  const pBj = api.projectSpherePoint(api.BEIJING.lon, api.BEIJING.lat, mid[0], mid[1], 122, 88, 76, horizonRad);
  assert.equal(pNy.visible, true, 'visitor NY pin visible on globe');
  assert.equal(pBj.visible, true, 'Beijing GitHub pin visible on globe');

  // WMO weather mappings
  assert.equal(api.wmoWeatherInfo(0, 1).kind, 'clear');
  assert.equal(api.wmoWeatherInfo(0, 0).kind, 'night');
  assert.equal(api.wmoWeatherInfo(61, 1).kind, 'rain');
  assert.equal(api.wmoWeatherInfo(73, 1).kind, 'snow');

  // Copywriting & km <-> miles unit toggle
  assert.match(els.get('desktop-globe-copy').textContent, /Beijing.*km/);
  api.toggleUnit();
  assert.match(els.get('desktop-globe-copy').textContent, /miles/);

  // Top-left Weather card hide button & persistent top-left Weather icon launcher toggle
  assert.equal(api.isCollapsed(), false);
  assert.equal(els.get('desktop-weather-panel').hidden, false);
  assert.equal(els.get('desktop-weather-launcher').getAttribute('aria-expanded'), 'true');

  els.get('wx-hide-btn').emit('click');
  assert.equal(api.isCollapsed(), true);
  assert.equal(els.get('desktop-weather-panel').hidden, true);
  assert.equal(els.get('desktop-weather-launcher').getAttribute('aria-expanded'), 'false');
  assert.match(els.get('wx-launcher-summary').textContent, /°C/);

  els.get('desktop-weather-launcher').emit('click');
  assert.equal(api.isCollapsed(), false);
  assert.equal(els.get('desktop-weather-panel').hidden, false);
  assert.equal(els.get('desktop-weather-launcher').getAttribute('aria-expanded'), 'true');
  api.redraw();
});

test('Single unified _data/config.yml centralizes all site, desktop app, photography, AI gallery (verbatim prompts), and bookcase configs', () => {
  const dataFiles = fs.readdirSync(path.join(root, '_data')).filter(f => !f.startsWith('.'));
  assert.deepEqual(dataFiles, ['config.yml'], '_data/ contains one single unified YAML config file');

  const configYaml = fs.readFileSync(path.join(root, '_data/config.yml'), 'utf8');
  const desktopHtml = fs.readFileSync(path.join(root, 'retro/desktop/index.html'), 'utf8');
  const academicLayout = fs.readFileSync(path.join(root, '_layouts/academic.html'), 'utf8');

  for (const key of [
    'site_identity',
    'apps',
    'read_me',
    'about_me',
    'research',
    'blogs',
    'projects',
    'photography',
    'ai_gallery',
    'bookcase',
    'academic',
  ]) {
    assert.match(configYaml, new RegExp(`^${key}:`, 'm'), `config.yml defines top-level section: ${key}`);
  }

  assert.match(desktopHtml, /assign cfg = site\.data\.config/);
  assert.match(academicLayout, /site\.data\.config\.academic/);

  const aiSection = configYaml.split(/^ai_gallery:/m)[1].split(/^# -+\n# 10\./m)[0];
  assert.match(aiSection, /items:\s*\[\s*\]/, 'AI Gallery is currently empty by default');
  assert.equal(fs.existsSync(path.join(root, 'assets/videos')), false, 'unused assets/videos directory removed');
  assert.match(desktopHtml, /id="ai-gallery-empty-state"/, 'AI Gallery renders clean empty state when items list is empty');

  assert.match(configYaml, /left_plaque:\s*"Literature"/);
  assert.match(configYaml, /right_plaque:\s*"Research"/);
  assert.match(configYaml, /heading:\s*"Lili Tang（唐雳雳）"/);
  assert.match(configYaml, /research_zh:\s*"研究方向"/);
  assert.match(configYaml, /title_en:\s*"Resume"/);
  assert.match(configYaml, /en:\s*"About Me"\s+zh:\s*"个人"/);
  assert.match(configYaml, /en:\s*"Read Me"\s+zh:\s*"Read Me"/);
  assert.doesNotMatch(configYaml + desktopHtml, /Curriculum Vitae|使用说明|我的文件|看看研究/, 'stale labels removed cleanly');
  assert.match(configYaml, /henryheffernan\.com/i);
  assert.match(configYaml, /blog\.maximeheckel\.com/i);
  assert.match(configYaml, /joshwcomeau\.com/i);

  const photoSection = configYaml.split(/^photography:/m)[1].split(/^# -+\n# 9\./m)[0];
  assert.doesNotMatch(photoSection, /portrait/i, 'Photography folder excludes personal portraits');
  assert.match(photoSection, /^\s*items:\s*\[\s*\]\s*$/m, 'Photography is currently empty by default');
  const photoWindow = desktopHtml.split('id="window-photography"')[1].split('</section>')[0];
  assert.match(photoWindow, /class="gallery-empty-state"/, 'Photography renders an empty state');
  const appsCss = fs.readFileSync(path.join(root, 'assets/css/macos-apps.css'), 'utf8');
  assert.match(desktopHtml, /class="photography-list"/, 'Photography window renders clean vertical photo list');
  assert.doesNotMatch(desktopHtml, /photography-caption-bar|photography-thumb-caption/, 'Photography window removes fancy captions');
  assert.doesNotMatch(appsCss, /#10141c|#0d111a/, 'Photography & AI gallery remove dark letterbox margins');

  const projectsSection = configYaml.split(/^projects:/m)[1].split(/^# -+\n# 8\./m)[0];
  assert.match(projectsSection, /https:\/\/tang\.cat\/lock-game/);
  assert.match(projectsSection, /https:\/\/github\.com\/tl2cents\/lock-game/);

  // Desktop opens locked by default, Dock return menu omits subtitle, and Academic uses crisp white minimal theme + Experience timeline
  assert.match(desktopHtml, /<html[^>]*data-desktop-locked="true"/);
  const portalMenu = desktopHtml.split('id="dock-portal-menu"')[1].split('</div>')[0];
  assert.doesNotMatch(portalMenu, /<small>/, 'Dock portal menu omits redundant subtitle under Academic Homepage');
  assert.match(configYaml, /user-file:/, 'config.yml includes desktop file editor label');

  const expGroups = configYaml.split(/^  experience_groups:/m)[1].split(/^  interests:/m)[0];
  const eduIdx = expGroups.indexOf('title: "Education"');
  const internIdx = expGroups.indexOf('title: "Intern"');
  assert.ok(eduIdx >= 0 && eduIdx < internIdx, 'Experience orders Education before Intern');
  assert.doesNotMatch(expGroups, /CTF Team/);
  for (const expected of ['University of Chinese Academy of Sciences', 'University of Science and Technology of China', 'MiniMax', 'Ant Group', 'Tencent Xuanwu Lab', '/assets/images/logos/ucas.svg']) {
    assert.ok(expGroups.includes(expected), `academic.experience_groups includes ${expected}`);
  }
  const teamGroup = configYaml.split(/^  award_blocks:/m)[1].split(/^      experience_group:/m)[1].split(/^      note:/m)[0];
  for (const expected of ['CTF Team', 'nese.team', 'nebuu.la', '/assets/images/logos/nebula.png']) {
    assert.ok(teamGroup.includes(expected), `CTF section experience group includes ${expected}`);
  }
  assert.doesNotMatch(teamGroup, /ctftime\.org|ranked among the Top 2 contributors/i, 'CTF experience shows official team links and the concise NeSE summary');
  assert.doesNotMatch(teamGroup, /Captain|LINKE/i, 'Nebula omits Captain claim and LINKE is excluded');

  assert.doesNotMatch(academicLayout, /<aside class="academic-profile"/, 'academic layout removes floating left sidebar card');
  assert.match(academicLayout, /class="academic-topbar__identity"[\s\S]*?include svg\/logo\.svg[\s\S]*?Tanglee Blog/, 'top-left renders original Tanglee icon + Tanglee Blog link');
  const navBlock = academicLayout.split('<nav class="academic-topbar__sections"')[1].split('</nav>')[0];
  assert.match(navBlock, /#about-me/, 'navbar retains About Me link');
  assert.doesNotMatch(navBlock, /#research-interests|#talks|academic-topbar__blog/, 'navbar streamlines Interests, Talks & duplicate Blog pill');
  assert.match(academicLayout, /<span>Short Bio<\/span>/, 'About Me divider renders Short Bio label');
  assert.match(academicLayout, /id="experience"/, 'academic layout renders Experience section');
  assert.match(academicLayout, /include academic-experience-group\.html group=group/, 'Experience renders Education and Intern');
  const awardsLayout = academicLayout.split('id="awards-{{ forloop.index }}"')[1];
  assert.match(awardsLayout, /include academic-experience-group\.html group=award_block\.experience_group[\s\S]*?<div class="academic-awards">/, 'CTF Team precedes the awards');
  const beijingCard = desktopHtml.split('id="wx-card-beijing"')[1].split('</button>')[0];
  assert.doesNotMatch(beijingCard, /icon-brand-github|is-github/, 'Host weather column removes GitHub icon');
  assert.match(configYaml, /badge_en:\s*"Tanglee"/, 'Host weather column badge_en is Tanglee');
  assert.match(configYaml, /badge_zh:\s*"Tanglee"/, 'Host weather column badge_zh is Tanglee');
  assert.match(academicLayout, /portrait-clip\.html/, 'academic layout uses portrait pin include');
  const academicScss = fs.readFileSync(path.join(root, '_sass/layout/_academic.scss'), 'utf8');
  for (const preset of ['blue', 'red', 'green']) {
    assert.match(academicScss, new RegExp(`\\[data-academic-theme="${preset}"\\]`), `supports ${preset} unified block gradient preset`);
  }
  assert.match(academicScss, /var\(--ac-grad-start\),\s*var\(--ac-grad-end\)/, 'unified block header gradients use theme CSS variables');
});

test('menubar drops the "Tang OS" text label, hosts the weather status item, and the clock omits the weekday', () => {
  const index = fs.readFileSync(path.join(root, 'retro/desktop/index.html'), 'utf8');
  const menubar = index.split('<header class="desktop-menubar">')[1].split('</header>')[0];
  assert.doesNotMatch(menubar, /<span>Tang OS<\/span>/, 'no Tang OS text label in the menubar');
  assert.match(menubar, /id="desktop-weather-launcher"/, 'weather status item lives in the menubar');
  assert.match(menubar, /class="menubar-weather"/);
  const surface = index.split('id="desktop-surface-layer"')[1].split('id="desktop-folder-grid"')[0];
  assert.doesNotMatch(surface, /desktop-weather-launcher/, 'no floating launcher pill on the desktop surface');
  const shell = fs.readFileSync(path.join(root, 'assets/js/scene-shell.js'), 'utf8');
  const clockFn = shell.split('function updateClock')[1].split('function applyTheme')[0];
  assert.doesNotMatch(clockFn, /weekday/, 'menubar date has no weekday');
});
