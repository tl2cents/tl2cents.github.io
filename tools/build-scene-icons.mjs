import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Selected subset of the official Tabler package plus crafted Tang OS squircle symbols.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'node_modules/@tabler/icons');
const icons = {
  sun: 'sun', moon: 'moon', sparkles: 'sparkles', leaf: 'leaf', mail: 'mail',
  lantern: 'lamp', boat: 'ship', bell: 'bell', flame: 'flame', star: 'star',
  signal: 'antenna-bars-5', close: 'x', help: 'help', play: 'player-play',
  pause: 'player-pause', folder: 'folder', 'folder-plus': 'folder-plus',
  terminal: 'terminal-2', file: 'file', 'file-plus': 'file-plus', 'file-text': 'file-text',
  markdown: 'markdown', compass: 'compass', puzzle: 'puzzle',
  shuffle: 'arrows-shuffle', user: 'user', settings: 'adjustments-horizontal',
  monitor: 'device-desktop', world: 'world', down: 'chevron-down',
  'chevron-left': 'chevron-left', 'chevron-right': 'chevron-right',
  minimize: 'minus', external: 'arrow-up-right', check: 'check',
  window: 'window', lock: 'lock', photo: 'photo', cube: 'cube',
  'grid-dots': 'grid-dots', undo: 'arrow-back-up', laptop: 'device-laptop',
  trash: 'trash', edit: 'pencil', search: 'search', notes: 'notes',
  copy: 'copy', cloud: 'cloud', 'cloud-rain': 'cloud-rain', snowflake: 'snowflake',
  wind: 'wind', 'map-pin': 'map-pin', 'brand-github': 'brand-github',
  camera: 'camera', video: 'video', code: 'code', cpu: 'cpu'
};

const symbols = await Promise.all(Object.entries(icons).map(async ([id, name]) => {
  const svg = await readFile(path.join(source, 'icons/outline', `${name}.svg`), 'utf8');
  const content = svg.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/)?.[1];
  if (!content) throw new Error(`Invalid icon: ${name}`);
  return `  <symbol id="icon-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${content.trim()}</symbol>`;
}));

const customDefsAndSymbols = `  <defs>
    <!-- Shared Glass Specular Sheen & Rim Gradients -->
    <linearGradient id="tang-glass-sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42" />
      <stop offset="36%" stop-color="#ffffff" stop-opacity="0.08" />
      <stop offset="58%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="tang-rim-light" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.20" />
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0.18" />
    </linearGradient>

    <!-- Desktop Folder Gradients -->
    <linearGradient id="tang-grad-folder-back" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5ab2ff" />
      <stop offset="100%" stop-color="#1d6fd1" />
    </linearGradient>
    <linearGradient id="tang-grad-folder-front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9be0ff" />
      <stop offset="48%" stop-color="#4ba8fa" />
      <stop offset="100%" stop-color="#227ae0" />
    </linearGradient>
    <linearGradient id="tang-grad-ai-folder-back" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#5b6bf9" />
      <stop offset="100%" stop-color="#6d35d8" />
    </linearGradient>
    <linearGradient id="tang-grad-ai-folder-front" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8ec5ff" />
      <stop offset="50%" stop-color="#6e7bf9" />
      <stop offset="100%" stop-color="#8b4df2" />
    </linearGradient>

    <!-- 1. Wallpapers (Aurora Twilight Landscape) -->
    <linearGradient id="tang-grad-wallpapers" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#2f47e6" />
      <stop offset="38%" stop-color="#7c54eb" />
      <stop offset="74%" stop-color="#ef7564" />
      <stop offset="100%" stop-color="#ffca7a" />
    </linearGradient>
    <linearGradient id="tang-grad-wall-snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#dfe8f8" />
    </linearGradient>

    <!-- 2. Read me (Artisan Amber-Leather & Fountain Pen Journal) -->
    <linearGradient id="tang-grad-notes-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffefb" />
      <stop offset="100%" stop-color="#efe9dc" />
    </linearGradient>
    <linearGradient id="tang-grad-notes-top" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffcf54" />
      <stop offset="55%" stop-color="#f09e24" />
      <stop offset="100%" stop-color="#d47616" />
    </linearGradient>
    <linearGradient id="tang-grad-pen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e37948" />
      <stop offset="100%" stop-color="#a8431e" />
    </linearGradient>

    <!-- 3. Research (Sapphire Glass Folio & Cryptographic Lattice) -->
    <linearGradient id="tang-grad-research-bg" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="#172d6b" />
      <stop offset="52%" stop-color="#1e56c9" />
      <stop offset="100%" stop-color="#2da6f7" />
    </linearGradient>
    <linearGradient id="tang-grad-research-pocket" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#80d4ff" stop-opacity="0.92" />
      <stop offset="100%" stop-color="#2575e6" stop-opacity="0.96" />
    </linearGradient>

    <!-- 4. Personal (Warm Terracotta Wilderness & Tanglee Origami Cat Crest) -->
    <linearGradient id="tang-grad-personal" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="#f8be86" />
      <stop offset="48%" stop-color="#dd7442" />
      <stop offset="100%" stop-color="#8f361b" />
    </linearGradient>

    <!-- 5. Terminal (Machined Titanium Bezel & Glowing Phosphor Prompt) -->
    <linearGradient id="tang-grad-term-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#edf1f7" />
      <stop offset="48%" stop-color="#9ba4b4" />
      <stop offset="100%" stop-color="#505766" />
    </linearGradient>
    <linearGradient id="tang-grad-term-screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1f2532" />
      <stop offset="100%" stop-color="#0b0e14" />
    </linearGradient>
    <linearGradient id="tang-grad-term-glyph" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6ee7b7" />
      <stop offset="100%" stop-color="#38bdf8" />
    </linearGradient>

    <!-- 6. Navigate Portal (Celestial Sapphire Azimuth Compass) -->
    <linearGradient id="tang-grad-portal-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
    <radialGradient id="tang-grad-portal-dial" cx="50%" cy="32%" r="72%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="52%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#172554" />
    </radialGradient>

    <clipPath id="tang-squircle-clip">
      <rect x="4" y="4" width="56" height="56" rx="14" />
    </clipPath>
  </defs>

  <symbol id="icon-tangos-mark" viewBox="0 0 24 24" fill="none">
    <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" transform="rotate(45 12 12)" stroke="currentColor" stroke-width="1.8" />
    <circle cx="12" cy="12" r="2.4" fill="currentColor" />
  </symbol>

  <symbol id="icon-blog-cat" viewBox="0 0 24 24" fill="currentColor">
    <path d="M1.7 22.3c5.7-5.7 11.3-5.7 17 0 3.3-3.3 3.5-5.3.8-6 2.7.7 3.5-1.1 2.3-5.6s-3.3-5.2-6.3-2.1c3-3 2.3-5.2-2.1-6.3S7 1.8 7.7 4.6C7 1.8 5 2.1 1.7 5.3c5.6 5.7 5.6 11.4 0 17z" />
  </symbol>

  <symbol id="icon-control-center" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4.5" width="18" height="6.5" rx="3.25" stroke="currentColor" stroke-width="1.65" />
    <circle cx="16.5" cy="7.75" r="2.1" fill="currentColor" />
    <rect x="3" y="13" width="18" height="6.5" rx="3.25" stroke="currentColor" stroke-width="1.65" />
    <circle cx="7.5" cy="16.25" r="2.1" fill="currentColor" />
  </symbol>

  <symbol id="icon-window-zoom" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.5 13.2V6.5h6.7L6.5 13.2zm11-2.4v6.7h-6.7l6.7-6.7z" />
  </symbol>

  <symbol id="app-desktop-folder" viewBox="0 0 64 64" fill="none">
    <path d="M6 16c0-3.3 2.7-6 6-6h13.5c1.9 0 3.7.9 4.8 2.4l2.8 3.6H52c3.3 0 6 2.7 6 6v27c0 3.9-3.1 7-7 7H13c-3.9 0-7-3.1-7-7V16z" fill="url(#tang-grad-folder-back)" />
    <rect x="11" y="18" width="42" height="14" rx="3" fill="#ffffff" fill-opacity="0.94" />
    <path d="M4.5 26.5c0-3 2.5-5.5 5.5-5.5h44c3 0 5.5 2.5 5.5 5.5v22c0 4.1-3.4 7.5-7.5 7.5h-40c-4.1 0-7.5-3.4-7.5-7.5v-22z" fill="url(#tang-grad-folder-front)" />
    <line x1="8" y1="22.4" x2="56" y2="22.4" stroke="#ffffff" stroke-opacity="0.68" stroke-width="1.2" />
  </symbol>

  <symbol id="app-desktop-file-txt" viewBox="0 0 64 64" fill="none">
    <path d="M13 8c0-2.8 2.2-5 5-5h22l11 11v39c0 2.8-2.2 5-5 5H18c-2.8 0-5-2.2-5-5V8z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
    <path d="M40 3v8c0 1.7 1.3 3 3 3h8" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.2" stroke-linejoin="round" />
    <line x1="20" y1="22" x2="44" y2="22" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
    <line x1="20" y1="29" x2="40" y2="29" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
    <line x1="20" y1="36" x2="36" y2="36" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
    <rect x="18" y="42.5" width="28" height="10.5" rx="3.2" fill="#475569" />
    <text x="32" y="50" text-anchor="middle" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="7.5" font-weight="700" letter-spacing="0.6">TXT</text>
  </symbol>

  <symbol id="app-desktop-file-md" viewBox="0 0 64 64" fill="none">
    <path d="M13 8c0-2.8 2.2-5 5-5h22l11 11v39c0 2.8-2.2 5-5 5H18c-2.8 0-5-2.2-5-5V8z" fill="#f5f7ff" stroke="#c7d2fe" stroke-width="1.4" />
    <path d="M40 3v8c0 1.7 1.3 3 3 3h8" fill="#e0e7ff" stroke="#c7d2fe" stroke-width="1.2" stroke-linejoin="round" />
    <line x1="20" y1="22" x2="38" y2="22" stroke="#6366f1" stroke-width="2.2" stroke-linecap="round" />
    <line x1="20" y1="29" x2="44" y2="29" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
    <line x1="20" y1="35.5" x2="36" y2="35.5" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
    <rect x="18" y="42.5" width="28" height="10.5" rx="3.2" fill="#4f46e5" />
    <text x="32" y="50" text-anchor="middle" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="7.5" font-weight="700" letter-spacing="0.6">MD</text>
  </symbol>

  <symbol id="app-blogs-folder" viewBox="0 0 64 64" fill="none">
    <path d="M6 16c0-3.3 2.7-6 6-6h13.5c1.9 0 3.7.9 4.8 2.4l2.8 3.6H52c3.3 0 6 2.7 6 6v27c0 3.9-3.1 7-7 7H13c-3.9 0-7-3.1-7-7V16z" fill="url(#tang-grad-folder-back)" />
    <g transform="rotate(-3 32 22)">
      <rect x="13" y="12.5" width="38" height="22" rx="3.2" fill="#fffdf7" stroke="#d9cdb4" stroke-width="0.8" />
      <rect x="13" y="12.5" width="38" height="4.8" rx="2.4" fill="url(#tang-grad-notes-top)" />
      <line x1="17.5" y1="20.5" x2="43" y2="20.5" stroke="#9ca3af" stroke-width="1.4" stroke-linecap="round" />
      <line x1="17.5" y1="24" x2="38" y2="24" stroke="#cbd5e1" stroke-width="1.3" stroke-linecap="round" />
    </g>
    <path d="M4.5 27.5c0-3 2.5-5.5 5.5-5.5h44c3 0 5.5 2.5 5.5 5.5v21c0 4.1-3.4 7.5-7.5 7.5h-40c-4.1 0-7.5-3.4-7.5-7.5v-21z" fill="url(#tang-grad-folder-front)" />
    <line x1="8" y1="23.4" x2="56" y2="23.4" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.2" />
    <g opacity="0.92" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round">
      <rect x="23" y="31.5" width="18" height="17" rx="2.6" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.3" />
      <line x1="27" y1="36.5" x2="37" y2="36.5" />
      <line x1="27" y1="40.5" x2="35.5" y2="40.5" stroke-opacity="0.8" />
      <line x1="27" y1="44.5" x2="33" y2="44.5" stroke-opacity="0.7" />
    </g>
  </symbol>

  <symbol id="app-projects-folder" viewBox="0 0 64 64" fill="none">
    <path d="M6 16c0-3.3 2.7-6 6-6h13.5c1.9 0 3.7.9 4.8 2.4l2.8 3.6H52c3.3 0 6 2.7 6 6v27c0 3.9-3.1 7-7 7H13c-3.9 0-7-3.1-7-7V16z" fill="url(#tang-grad-folder-back)" />
    <g transform="rotate(2.5 32 22)">
      <rect x="13.5" y="12.5" width="37" height="21" rx="3.2" fill="#0f172a" stroke="#60a5fa" stroke-opacity="0.6" stroke-width="0.9" />
      <polyline points="19,24 27,16.5 35,23 44,15.5" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="19" cy="24" r="1.7" fill="#fde047" />
      <circle cx="27" cy="16.5" r="1.7" fill="#ffffff" />
      <circle cx="35" cy="23" r="1.7" fill="#38bdf8" />
      <circle cx="44" cy="15.5" r="1.7" fill="#4ade80" />
    </g>
    <path d="M4.5 27.5c0-3 2.5-5.5 5.5-5.5h44c3 0 5.5 2.5 5.5 5.5v21c0 4.1-3.4 7.5-7.5 7.5h-40c-4.1 0-7.5-3.4-7.5-7.5v-21z" fill="url(#tang-grad-folder-front)" />
    <line x1="8" y1="23.4" x2="56" y2="23.4" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.2" />
    <g stroke="#ffffff" stroke-opacity="0.92" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="24,45.5 32,33.5 40,41.5 24,37.5 40,45.5" />
      <circle cx="24" cy="37.5" r="1.8" fill="#ffffff" stroke="none" />
      <circle cx="32" cy="33.5" r="2" fill="#fef08a" stroke="none" />
      <circle cx="40" cy="41.5" r="1.8" fill="#ffffff" stroke="none" />
      <circle cx="24" cy="45.5" r="1.8" fill="#ffffff" stroke="none" />
      <circle cx="40" cy="45.5" r="1.8" fill="#ffffff" stroke="none" />
    </g>
  </symbol>

  <symbol id="app-photography-folder" viewBox="0 0 64 64" fill="none">
    <path d="M6 16c0-3.3 2.7-6 6-6h13.5c1.9 0 3.7.9 4.8 2.4l2.8 3.6H52c3.3 0 6 2.7 6 6v27c0 3.9-3.1 7-7 7H13c-3.9 0-7-3.1-7-7V16z" fill="url(#tang-grad-folder-back)" />
    <g transform="rotate(-3.5 32 22)">
      <rect x="13.5" y="11.5" width="37" height="22.5" rx="3" fill="#ffffff" />
      <rect x="16" y="13.8" width="32" height="16.5" rx="1.8" fill="url(#tang-grad-wallpapers)" />
      <circle cx="40.5" cy="18.2" r="2.3" fill="#fff7d6" />
      <path d="M16 28.2l8.5-7.4 6.8 5.6 5.5-4.3 11.2 6.1v2.1H16v-2.1z" fill="#ffffff" fill-opacity="0.92" />
    </g>
    <path d="M4.5 27.5c0-3 2.5-5.5 5.5-5.5h44c3 0 5.5 2.5 5.5 5.5v21c0 4.1-3.4 7.5-7.5 7.5h-40c-4.1 0-7.5-3.4-7.5-7.5v-21z" fill="url(#tang-grad-folder-front)" />
    <line x1="8" y1="23.4" x2="56" y2="23.4" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.2" />
    <g stroke="#ffffff" stroke-opacity="0.92" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
      <rect x="22" y="33.5" width="20" height="14" rx="3" fill="#ffffff" fill-opacity="0.16" />
      <path d="M27.5 33.5l1.4-2.3h6.2l1.4 2.3" />
      <circle cx="32" cy="40.5" r="3.8" />
    </g>
  </symbol>

  <symbol id="app-ai-gallery-folder" viewBox="0 0 64 64" fill="none">
    <path d="M6 16c0-3.3 2.7-6 6-6h13.5c1.9 0 3.7.9 4.8 2.4l2.8 3.6H52c3.3 0 6 2.7 6 6v27c0 3.9-3.1 7-7 7H13c-3.9 0-7-3.1-7-7V16z" fill="url(#tang-grad-ai-folder-back)" />
    <g transform="rotate(2 32 22)">
      <rect x="13.5" y="12" width="37" height="21.5" rx="3.2" fill="#181b34" stroke="#c4b5fd" stroke-opacity="0.65" stroke-width="0.9" />
      <circle cx="24" cy="20" r="5.5" fill="#38bdf8" fill-opacity="0.45" />
      <circle cx="36" cy="21" r="6.5" fill="#f472b6" fill-opacity="0.42" />
      <polygon points="30.5,16 36,19.5 30.5,23" fill="#ffffff" fill-opacity="0.95" />
    </g>
    <path d="M4.5 27.5c0-3 2.5-5.5 5.5-5.5h44c3 0 5.5 2.5 5.5 5.5v21c0 4.1-3.4 7.5-7.5 7.5h-40c-4.1 0-7.5-3.4-7.5-7.5v-21z" fill="url(#tang-grad-ai-folder-front)" />
    <line x1="8" y1="23.4" x2="56" y2="23.4" stroke="#ffffff" stroke-opacity="0.74" stroke-width="1.2" />
    <path d="M31 31.2l2.1 5.6 5.6 2.1-5.6 2.1-2.1 5.6-2.1-5.6-5.6-2.1 5.6-2.1 2.1-5.6z" fill="#ffffff" fill-opacity="0.94" />
    <path d="M41.2 31.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4z" fill="#fef08a" fill-opacity="0.95" />
  </symbol>

  <!-- 1. Wallpapers Dock Icon -->
  <symbol id="app-wallpapers" viewBox="0 0 64 64" fill="none">
    <g clip-path="url(#tang-squircle-clip)">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#tang-grad-wallpapers)" />
      <circle cx="43.5" cy="19.5" r="9.5" fill="#fff0be" fill-opacity="0.22" />
      <circle cx="43.5" cy="19.5" r="5.8" fill="#fff6d6" />
      <path d="M12 20.5h9.5c2 0 3.6-1.5 3.6-3.4 0-1.8-1.4-3.3-3.2-3.4-.7-2-2.6-3.4-4.8-3.4-2.8 0-5.1 2.2-5.1 5v5.2z" fill="#ffffff" fill-opacity="0.26" />
      <path d="M4 43L18.5 29.5c2-1.9 5.1-1.9 7.1 0L38 41.2l8.5-7.8c2-1.8 5-1.8 7 0L60 39.5V60H4V43z" fill="#2b2250" fill-opacity="0.34" />
      <path d="M4 47.5l14.8-12.4c2.2-1.9 5.5-1.8 7.6.2l13.2 12.2 8.8-7.2c2.1-1.7 5.1-1.6 7.1.2L60 44.6V60H4V47.5z" fill="url(#tang-grad-wall-snow)" />
      <path d="M4 52.8C15 49.5 26 51.2 37 54.4 46 57 53.5 56.5 60 53.8V60H4v-7.2z" fill="#6875c4" fill-opacity="0.28" />
      <rect x="4" y="4" width="56" height="28" fill="url(#tang-glass-sheen)" />
    </g>
    <rect x="4.6" y="4.6" width="54.8" height="54.8" rx="13.4" stroke="url(#tang-rim-light)" stroke-width="1.2" />
  </symbol>

  <!-- 2. Read me Dock Icon -->
  <symbol id="app-readme" viewBox="0 0 64 64" fill="none">
    <g clip-path="url(#tang-squircle-clip)">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#tang-grad-notes-body)" />
      <rect x="4" y="4" width="56" height="16.5" fill="url(#tang-grad-notes-top)" />
      <line x1="4" y1="20.5" x2="60" y2="20.5" stroke="#b96810" stroke-opacity="0.45" stroke-width="1.1" />
      <line x1="8" y1="17.2" x2="56" y2="17.2" stroke="#fff7df" stroke-opacity="0.55" stroke-dasharray="2.4 2.6" stroke-linecap="round" />
      <circle cx="15" cy="11.2" r="1.7" fill="#7c4308" fill-opacity="0.42" />
      <circle cx="26.3" cy="11.2" r="1.7" fill="#7c4308" fill-opacity="0.42" />
      <circle cx="37.7" cy="11.2" r="1.7" fill="#7c4308" fill-opacity="0.42" />
      <circle cx="49" cy="11.2" r="1.7" fill="#7c4308" fill-opacity="0.42" />
      <line x1="13.5" y1="29.5" x2="45" y2="29.5" stroke="#464b57" stroke-width="2.6" stroke-linecap="round" />
      <line x1="13.5" y1="38" x2="41.5" y2="38" stroke="#9499a6" stroke-width="2.3" stroke-linecap="round" />
      <line x1="13.5" y1="46.5" x2="32.5" y2="46.5" stroke="#9499a6" stroke-width="2.3" stroke-linecap="round" />
      <!-- Sculpted Fountain Pen -->
      <g transform="translate(43.5 41.5) rotate(-38)">
        <rect x="-3.1" y="-14" width="6.2" height="21" rx="2.6" fill="url(#tang-grad-pen)" />
        <rect x="-3.1" y="-2.2" width="6.2" height="2.2" fill="#f7d279" />
        <path d="M-2.6 7L0 13.8 2.6 7H-2.6z" fill="#f5ca69" />
        <circle cx="0" cy="9.6" r="0.7" fill="#6b3410" />
      </g>
      <rect x="4" y="4" width="56" height="24" fill="url(#tang-glass-sheen)" />
    </g>
    <rect x="4.6" y="4.6" width="54.8" height="54.8" rx="13.4" stroke="#0f172a" stroke-opacity="0.12" stroke-width="1.1" />
  </symbol>

  <!-- 3. Research Dock Icon -->
  <symbol id="app-research" viewBox="0 0 64 64" fill="none">
    <g clip-path="url(#tang-squircle-clip)">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#tang-grad-research-bg)" />
      <!-- Back Folio Tab -->
      <path d="M11 17.5c0-2.5 2-4.5 4.5-4.5h10.2c1.4 0 2.7.6 3.6 1.7l2.1 2.5H48.5c2.5 0 4.5 2 4.5 4.5v25.5c0 2.8-2.2 5-5 5H16c-2.8 0-5-2.2-5-5V17.5z" fill="#174299" />
      <!-- Crisp Academic Manuscript Card -->
      <rect x="14.5" y="16.5" width="35" height="20" rx="3" fill="#ffffff" />
      <line x1="19" y1="21.5" x2="36" y2="21.5" stroke="#64748b" stroke-width="1.8" stroke-linecap="round" />
      <line x1="19" y1="25.5" x2="32" y2="25.5" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round" />
      <circle cx="43.5" cy="22.5" r="2.8" fill="#f59e0b" />
      <!-- Translucent Frosted Glass Front Pocket -->
      <path d="M9.5 27.5c0-2.5 2-4.5 4.5-4.5h36c2.5 0 4.5 2 4.5 4.5v19.5c0 3.3-2.7 6-6 6H15.5c-3.3 0-6-2.7-6-6V27.5z" fill="url(#tang-grad-research-pocket)" />
      <line x1="11.5" y1="24" x2="52.5" y2="24" stroke="#ffffff" stroke-opacity="0.68" stroke-width="1.2" />
      <!-- Cryptographic Lattice / Graph Constellation -->
      <g stroke="#ffffff" stroke-opacity="0.88" stroke-width="1.5" stroke-linecap="round">
        <line x1="22" y1="42.5" x2="30" y2="33.5" />
        <line x1="30" y1="33.5" x2="41" y2="36.5" />
        <line x1="22" y1="42.5" x2="34.5" y2="45" />
        <line x1="34.5" y1="45" x2="41" y2="36.5" />
      </g>
      <circle cx="22" cy="42.5" r="2.3" fill="#ffffff" />
      <circle cx="30" cy="33.5" r="2.5" fill="#fef08a" />
      <circle cx="41" cy="36.5" r="2.3" fill="#ffffff" />
      <circle cx="34.5" cy="45" r="2.1" fill="#bae6fd" />
      <rect x="4" y="4" width="56" height="26" fill="url(#tang-glass-sheen)" />
    </g>
    <rect x="4.6" y="4.6" width="54.8" height="54.8" rx="13.4" stroke="url(#tang-rim-light)" stroke-width="1.2" />
  </symbol>

  <!-- 4. Personal Dock Icon (Tanglee Signature Cat Crest & Wilderness Horizon) -->
  <symbol id="app-personal" viewBox="0 0 64 64" fill="none">
    <g clip-path="url(#tang-squircle-clip)">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#tang-grad-personal)" />
      <circle cx="32" cy="29" r="19" fill="#fff4e0" fill-opacity="0.14" />
      <path d="M4 49.5C15 44.8 25.5 45.2 35.5 48.8 44.5 52 52.8 51.4 60 47.5V60H4V49.5z" fill="#591c0b" fill-opacity="0.28" />
      <!-- Tanglee's Signature Geometric Cat Mark -->
      <g transform="translate(17.6 16.4) scale(1.2)">
        <path d="M1.7 22.3c5.7-5.7 11.3-5.7 17 0 3.3-3.3 3.5-5.3.8-6 2.7.7 3.5-1.1 2.3-5.6s-3.3-5.2-6.3-2.1c3-3 2.3-5.2-2.1-6.3S7 1.8 7.7 4.6C7 1.8 5 2.1 1.7 5.3c5.6 5.7 5.6 11.4 0 17z" fill="#fffaf2" />
      </g>
      <circle cx="48.5" cy="16.5" r="2.1" fill="#fff5d6" fill-opacity="0.92" />
      <rect x="4" y="4" width="56" height="26" fill="url(#tang-glass-sheen)" />
    </g>
    <rect x="4.6" y="4.6" width="54.8" height="54.8" rx="13.4" stroke="url(#tang-rim-light)" stroke-width="1.2" />
  </symbol>

  <!-- 5. Terminal Dock Icon -->
  <symbol id="app-terminal" viewBox="0 0 64 64" fill="none">
    <g clip-path="url(#tang-squircle-clip)">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#tang-grad-term-rim)" />
      <rect x="7.5" y="7.5" width="49" height="49" rx="10.8" fill="url(#tang-grad-term-screen)" />
      <!-- Subtle Top Screen Reflection -->
      <path d="M7.5 18.3C7.5 12.3 12.3 7.5 18.3 7.5h27.4c6 0 10.8 4.8 10.8 10.8v4.2L7.5 33.5V18.3z" fill="#ffffff" fill-opacity="0.05" />
      <!-- Micro Window Dots -->
      <circle cx="14.2" cy="13.8" r="1.5" fill="#ff5f57" fill-opacity="0.88" />
      <circle cx="19.4" cy="13.8" r="1.5" fill="#febc2e" fill-opacity="0.88" />
      <circle cx="24.6" cy="13.8" r="1.5" fill="#28c840" fill-opacity="0.88" />
      <!-- Glowing Prompt & Block Cursor -->
      <path d="M16.8 25.5L25.8 33l-9 7.5" stroke="url(#tang-grad-term-glyph)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="29.5" y="37.2" width="12.5" height="3.6" rx="1.8" fill="url(#tang-grad-term-glyph)" />
    </g>
    <rect x="4.6" y="4.6" width="54.8" height="54.8" rx="13.4" stroke="url(#tang-rim-light)" stroke-width="1.2" />
  </symbol>

  <!-- 6. Navigate Portal Dock Icon (Precision Sapphire Compass) -->
  <symbol id="app-portal" viewBox="0 0 64 64" fill="none">
    <g clip-path="url(#tang-squircle-clip)">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#tang-grad-portal-rim)" />
      <circle cx="32" cy="32" r="23.5" fill="url(#tang-grad-portal-dial)" />
      <circle cx="32" cy="32" r="20.2" stroke="#ffffff" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="1.4 3.9" />
      <!-- Cardinal Ticks -->
      <g stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.6" stroke-linecap="round">
        <line x1="32" y1="10.5" x2="32" y2="13.5" />
        <line x1="32" y1="50.5" x2="32" y2="53.5" />
        <line x1="10.5" y1="32" x2="13.5" y2="32" />
        <line x1="50.5" y1="32" x2="53.5" y2="32" />
      </g>
      <!-- Two-Tone Faceted Needle -->
      <path d="M43.2 20.8L35.3 35.3 28.7 28.7 43.2 20.8z" fill="#ff6656" />
      <path d="M20.8 43.2L28.7 28.7 35.3 35.3 20.8 43.2z" fill="#f8fafc" />
      <circle cx="32" cy="32" r="2.8" fill="#fde68a" />
      <circle cx="32" cy="32" r="1.2" fill="#1e3a8a" />
      <rect x="4" y="4" width="56" height="26" fill="url(#tang-glass-sheen)" />
    </g>
    <rect x="4.6" y="4.6" width="54.8" height="54.8" rx="13.4" stroke="url(#tang-rim-light)" stroke-width="1.2" />
  </symbol>`;

await mkdir(path.join(root, 'assets/licenses'), { recursive: true });
await writeFile(
  path.join(root, '_includes/scene-icons.svg'),
  `<!-- Generated from @tabler/icons 3.48.0, MIT, plus original Tang OS squircle symbols. Run npm run build:icons. -->\n<svg class="icon-library" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">\n${customDefsAndSymbols}\n${symbols.join('\n')}\n</svg>\n`
);
await writeFile(path.join(root, 'assets/licenses/tabler-icons.txt'), await readFile(path.join(source, 'LICENSE')));
console.log(`Built ${symbols.length} official Tabler symbols plus original Tang OS squircle icons.`);
