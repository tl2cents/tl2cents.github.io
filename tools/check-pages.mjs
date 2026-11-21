import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve, sep } from 'node:path';

const require = createRequire(import.meta.url);
const { definitions } = require('../assets/js/scene-atlas.js');
const site = resolve(process.argv[2] ?? '_site');
const origin = 'https://tang.cat';
const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/\/+$/, '');
if (basePath && !/^\/(?!\/)[^?#]+$/.test(basePath)) throw new Error('PAGES_BASE_PATH must be a site path');

// Match artifact names exactly even when the local filesystem ignores case.
const entries = new Set(readdirSync(site, { recursive: true }).map(name => name.split(sep).join('/')));
const verified = new Set();

function checkFile(name, source) {
  const entry = entries.has(name) && statSync(join(site, name));
  if (!entry || !entry.isFile() || entry.size === 0) {
    throw new Error(`${source}: missing or empty ${name} in the Pages artifact`);
  }
  verified.add(name);
}

function checkReference(value, route, isResource) {
  if (!value || value.startsWith('#')) return;
  const url = new URL(value, `${origin}${basePath}${route}`);
  if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    throw new Error(`${route}: ${value} points to a local preview`);
  }
  if (url.origin !== origin) return;
  if (!isResource && !url.pathname.includes('/assets/')) return;
  if (!url.pathname.startsWith(`${basePath}/`)) {
    throw new Error(`${route}: ${value} escapes the configured Pages base path`);
  }
  const name = decodeURIComponent(url.pathname.slice(basePath.length + 1));
  checkFile(!name || name.endsWith('/') ? `${name}index.html` : name, route);
}

function checkContent(condition, message) {
  if (!condition) throw new Error(message);
}

const pages = {};
for (const route of ['/', '/academic/', '/macos/', '/resume/', '/retro/', '/retro/desktop/']) {
  const name = `${route.slice(1)}index.html`;
  checkFile(name, route);
  const html = pages[route] = readFileSync(join(site, name), 'utf8');
  for (const [, tag, attributes] of html.matchAll(/<(a|img|script|iframe|link|video|source)\b([^>]*>)/gi)) {
    const isResource = tag.toLowerCase() !== 'a';
    for (const [, double, single] of attributes.matchAll(/\s(?:src|href|poster)=(?:"([^"]*)"|'([^']*)')/gi)) {
      checkReference(double ?? single, route, isResource);
    }
  }
}

for (const cssPath of ['assets/css/main.css', 'assets/css/macbook-air.css', 'assets/css/scene-desktop.css', 'assets/vendor/xterm/xterm.css']) {
  checkFile(cssPath, 'Stylesheets');
  const css = readFileSync(join(site, cssPath), 'utf8');
  for (const [, double, single, bare] of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s]+))\s*\)/gi)) {
    checkReference(double ?? single ?? bare, `/${cssPath}`, true);
  }
}

for (const name of [
  'assets/js/macbook-studio.bundle.mjs',
  'assets/js/pixi-study.bundle.mjs',
  'assets/js/terminal-renderer.bundle.mjs',
  'assets/images/retro-city.svg',
  'assets/images/studio-photos/window-vista.webp',
  'assets/images/studio-photos/window-vista-dusk.webp',
  'assets/images/photography/dongling-pass.webp',
  'assets/fonts/tang-name-kai.woff2',
  'assets/files/lili-tang-academic.pdf',
]) {
  checkFile(name, 'Runtime assets');
}

for (const [id, scene] of Object.entries(definitions)) {
  for (const variant of ['', '-mobile', '-thumb']) {
    checkFile(`assets/images/${scene.assetDirectory}/${id}${variant}.webp`, 'Wallpaper catalog');
  }
}

function checkConfig(route, id, hasRequiredData) {
  const match = pages[route].match(new RegExp(`<script id="${id}" type="application/json">([\\s\\S]*?)</script>`));
  checkContent(match && hasRequiredData(JSON.parse(match[1])), `${route}: invalid or empty ${id} config`);
}

checkConfig('/retro/', 'studio-config-data', data => Boolean(data && typeof data === 'object' && !Array.isArray(data)));
checkConfig('/retro/desktop/', 'desktop-app-labels', data => Boolean(data?.research && data?.workbench));
checkConfig('/retro/desktop/', 'desktop-hub-config', data => Number.isFinite(data?.lat) && Number.isFinite(data?.lon));
checkContent(pages['/'].includes(`rel="canonical" href="${origin}${basePath}/"`), 'Incorrect academic canonical URL');
for (const route of ['/', '/retro/desktop/']) {
  checkContent(/href="https:\/\/blog\.tang\.cat\/?"/.test(pages[route]), `${route}: missing blog link`);
}
checkContent(pages['/academic/'].includes(`window.location.replace("${basePath}/" + window.location.search + window.location.hash)`), 'Incorrect academic compatibility redirect');
checkContent(pages['/macos/'].includes(`location.replace("${basePath}/retro/")`), 'Incorrect desktop compatibility redirect');
checkContent(pages['/retro/'].includes(`src="${basePath}/retro/desktop/"`), 'Incorrect studio desktop iframe URL');
checkContent(pages['/retro/'].includes(`'${basePath}/assets/js/macbook-studio.bundle.mjs?`), 'Incorrect 3D studio bundle URL');

console.log(`Pages artifact verified: ${verified.size} routes and assets under ${basePath || '/'}`);
