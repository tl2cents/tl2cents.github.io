// Procedural Canvas 2D bookbinding artwork & metadata for the Literature column.
// Pure ES module — zero DOM/Three.js globals required; compatible with browsers & Node.js.

const SERIF_STACK = '"Songti SC", "STSong", "Noto Serif CJK SC", "STKaiti", serif';
const KAITI_STACK = '"STKaiti", "Kaiti SC", "Songti SC", "STSong", "Noto Serif CJK SC", serif';
const LATIN_SERIF = '"Baskerville", "Palatino Linotype", "Georgia", ' + SERIF_STACK;

export const LITERATURE_BOOKS = [
  {
    id: 'su-lv-zhi-wang', column: 'literature',
    title: '素履之往', subtitle: '木心作品第一辑', author: '木心',
    publisher: '广西师范大学出版社 · 理想国', year: '2007', pages: 205,
    url: 'https://book.douban.com/subject/1949679/',
    dimensions: { thickness: 0.28, height: 2.18, depth: 1.56 },
    binding: { coverColor: '#eae3d2', backColor: '#e5ddca', spineColor: '#e7dfd0', pageTint: '#f7f2e7', headbandColors: ['#8c7b65', '#f5f0e6'], roughness: 0.84, metalness: 0.02, raisedBands: 0 },
    palette: { primary: '#eae3d2', secondary: '#fbf8f1', accent: '#8c7b65', ink: '#26231f' }
  },
  {
    id: 'qiong-mei-ka-sui-xiang-lu', column: 'literature',
    title: '琼美卡随想录', subtitle: '木心作品 · 散文小说系列', author: '木心',
    publisher: '上海三联书店 · 理想国', year: '2020', pages: 160,
    url: 'https://zh.wikipedia.org/wiki/%E7%90%BC%E7%BE%8E%E5%8D%A1%E9%9A%8F%E6%83%B3%E5%BD%95',
    dimensions: { thickness: 0.25, height: 2.18, depth: 1.56 },
    binding: { coverColor: '#2e4337', backColor: '#293c31', spineColor: '#2c4034', pageTint: '#f5efe2', headbandColors: ['#d6ccb8', '#2e4337'], roughness: 0.78, metalness: 0.05, raisedBands: 0 },
    palette: { primary: '#2e4337', secondary: '#223329', accent: '#e8e2d4', ink: '#e8e2d4' }
  },
  {
    id: 'man-man-zou-xin-shang-a', column: 'literature',
    title: '慢慢走，欣赏啊', subtitle: '朱光潜散文集', author: '朱光潜',
    publisher: '中国画报出版社', year: '2015', pages: 324,
    url: 'https://zh.wikipedia.org/wiki/%E8%B0%88%E7%BE%8E',
    dimensions: { thickness: 0.36, height: 2.22, depth: 1.60 },
    binding: { coverColor: '#f3efe6', backColor: '#ede8dc', spineColor: '#f1ede3', pageTint: '#f8f4ea', headbandColors: ['#5b7065', '#f3efe6'], roughness: 0.82, metalness: 0.01, raisedBands: 0 },
    palette: { primary: '#f3efe6', secondary: '#5b7065', accent: '#b63b2e', ink: '#262927' }
  },
  {
    id: 'xiao-wang-zi', column: 'literature',
    title: '小王子', subtitle: 'Le Petit Prince · 马振骋译', author: '[法] 圣埃克苏佩里',
    publisher: '人民文学出版社', year: '2003', pages: 106,
    url: 'https://book.douban.com/subject/1084336/',
    dimensions: { thickness: 0.22, height: 2.14, depth: 1.54 },
    binding: { coverColor: '#436e99', backColor: '#385f86', spineColor: '#3d668f', pageTint: '#faf6ec', headbandColors: ['#f2c94c', '#436e99'], roughness: 0.74, metalness: 0.03, raisedBands: 0 },
    palette: { primary: '#436e99', secondary: '#294a6e', accent: '#f2c94c', ink: '#faf6ec' }
  },
  {
    id: 'fa-lv-de-bei-lun', column: 'literature',
    title: '法律的悖论', subtitle: 'The Paradox of Law', author: '罗翔',
    publisher: '云南人民出版社 · 果麦文化', year: '2023', pages: 254,
    url: 'https://www.goodreads.com/book/show/203774224',
    dimensions: { thickness: 0.32, height: 2.38, depth: 1.72 },
    binding: { coverColor: '#1b3b42', backColor: '#163137', spineColor: '#19363d', pageTint: '#f4f2eb', headbandColors: ['#c8a464', '#1b3b42'], roughness: 0.68, metalness: 0.08, raisedBands: 0 },
    palette: { primary: '#1b3b42', secondary: '#132a30', accent: '#c8a464', ink: '#f0f3f2' }
  },
  {
    id: 'huo-zhe', column: 'literature',
    title: '活着', subtitle: '精装纪念版', author: '余华',
    publisher: '北京十月文艺出版社 · 新经典', year: '2017', pages: 216,
    url: 'https://book.douban.com/subject/4913064/',
    dimensions: { thickness: 0.29, height: 2.20, depth: 1.56 },
    binding: { coverColor: '#181718', backColor: '#151415', spineColor: '#171617', pageTint: '#f5efe3', headbandColors: ['#a82420', '#d4af37'], roughness: 0.76, metalness: 0.10, raisedBands: 0 },
    palette: { primary: '#181718', secondary: '#232021', accent: '#d4af37', ink: '#a82420' }
  }
];

function makeRng(seedStr) {
  let s = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) s = Math.imul(s ^ seedStr.charCodeAt(i), 16777619) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gray = (v) => { const n = Math.max(0, Math.min(255, Math.round(v))); return `rgb(${n},${n},${n})`; };

function makeFoilGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [p, c] of stops) g.addColorStop(p, c);
  return g;
}

function drawClothWeave(ctx, bumpCtx, w, h, seed, opts = {}) {
  const { step = 4, alpha = 0.045, light = '#ffffff', dark = '#000000', bumpAmp = 7, slubs = 36 } = opts;
  const rng = makeRng(seed);
  ctx.save();
  for (let y = 0; y < h; y += step) {
    ctx.fillStyle = (y / step) % 2 === 0 ? light : dark;
    ctx.globalAlpha = alpha * (0.7 + rng() * 0.6);
    ctx.fillRect(0, y, w, 1.2);
  }
  for (let x = 0; x < w; x += step) {
    ctx.fillStyle = (x / step) % 2 === 0 ? dark : light;
    ctx.globalAlpha = alpha * (0.65 + rng() * 0.55);
    ctx.fillRect(x, 0, 1.2, h);
  }
  for (let i = 0; i < slubs; i++) {
    ctx.fillStyle = rng() > 0.45 ? light : dark;
    ctx.globalAlpha = alpha * 1.4;
    const horiz = rng() > 0.35;
    ctx.fillRect(rng() * w, rng() * h, horiz ? 14 + rng() * 34 : 1.5, horiz ? 1.5 : 14 + rng() * 34);
  }
  ctx.restore();
  if (bumpCtx) {
    bumpCtx.save();
    for (let y = 0; y < h; y += step) {
      bumpCtx.fillStyle = gray(128 + (((y / step) % 2 === 0 ? 1 : -1) * bumpAmp * (0.75 + rng() * 0.4)));
      bumpCtx.fillRect(0, y, w, 1.4);
    }
    for (let x = 0; x < w; x += step) {
      bumpCtx.fillStyle = gray(128 + (((x / step) % 2 === 0 ? -1 : 1) * bumpAmp * 0.7));
      bumpCtx.globalAlpha = 0.55;
      bumpCtx.fillRect(x, 0, 1.4, h);
    }
    bumpCtx.restore();
  }
}

function drawPaperGrain(ctx, bumpCtx, w, h, seed, fiberColor = '#cbbda4', coldPress = false) {
  const rng = makeRng(seed);
  ctx.save();
  for (let i = 0; i < (coldPress ? 220 : 160); i++) {
    const x = rng() * w, y = rng() * h;
    if (coldPress) {
      ctx.fillStyle = rng() > 0.5 ? '#ffffff' : '#0b1e33';
      ctx.globalAlpha = 0.022 + rng() * 0.025;
      ctx.beginPath(); ctx.arc(x, y, 4 + rng() * 14, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = fiberColor; ctx.globalAlpha = 0.08 + rng() * 0.12; ctx.lineWidth = 0.7 + rng() * 0.9;
      const a = rng() * Math.PI * 2, len = 8 + rng() * 24;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a + 0.4) * len * 0.5, y + Math.sin(a + 0.4) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len);
      ctx.stroke();
    }
  }
  ctx.restore();
  if (bumpCtx) {
    bumpCtx.save();
    for (let i = 0; i < 260; i++) {
      bumpCtx.fillStyle = gray(128 + (rng() - 0.5) * (coldPress ? 22 : 12));
      bumpCtx.globalAlpha = 0.35;
      bumpCtx.beginPath(); bumpCtx.arc(rng() * w, rng() * h, coldPress ? 3 + rng() * 8 : 1.5 + rng() * 4, 0, Math.PI * 2); bumpCtx.fill();
    }
    bumpCtx.restore();
  }
}

function drawDebossRect(ctx, bumpCtx, x, y, w, h, fill, bumpVal = 92) {
  ctx.save();
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
  ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.6; ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.24)'; ctx.lineWidth = 1.1; ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  ctx.restore();
  if (bumpCtx) {
    bumpCtx.fillStyle = gray(bumpVal - 14); bumpCtx.fillRect(x - 2, y - 2, w + 4, h + 4);
    bumpCtx.fillStyle = gray(bumpVal); bumpCtx.fillRect(x + 1, y + 1, w - 2, h - 2);
  }
}

function drawHorizontalDebossRule(ctx, bumpCtx, x0, x1, y, darkAlpha = 0.24, lightAlpha = 0.16, bumpVal = 84) {
  ctx.fillStyle = `rgba(0,0,0,${darkAlpha})`; ctx.fillRect(x0, y, x1 - x0, 2.2);
  ctx.fillStyle = `rgba(255,255,255,${lightAlpha})`; ctx.fillRect(x0, y + 2.2, x1 - x0, 1.4);
  if (bumpCtx) { bumpCtx.fillStyle = gray(bumpVal); bumpCtx.fillRect(x0, y - 0.5, x1 - x0, 3.5); }
}

function drawVerticalText(ctx, bumpCtx, text, cx, startY, size, opts = {}) {
  const { color = '#222222', fontFamily = SERIF_STACK, weight = '600', step = size * 1.14, bumpHeight = null } = opts;
  let y = startY;
  for (const ch of Array.from(text)) {
    const isComma = ch === '，' || ch === '、' || ch === '。';
    const isBrOpen = ch === '[' || ch === '［', isBrClose = ch === ']' || ch === '］', isBr = isBrOpen || isBrClose;
    const drawSize = isComma ? size * 0.72 : isBr ? size * 0.76 : size;
    const dx = isComma ? size * 0.30 : 0, dy = isComma ? -size * 0.22 : 0;
    const paint = (t, style) => {
      t.save(); t.fillStyle = style; t.font = `${weight} ${Math.round(drawSize)}px ${fontFamily}`;
      t.textAlign = 'center'; t.textBaseline = 'middle';
      if (isBr) { t.translate(cx, y); t.rotate(Math.PI / 2); t.fillText(isBrOpen ? '[' : ']', 0, 0); }
      else t.fillText(ch, cx + dx, y + dy);
      t.restore();
    };
    paint(ctx, color);
    if (bumpCtx && bumpHeight !== null) paint(bumpCtx, gray(bumpHeight));
    y += isComma ? step * 0.52 : isBr ? step * 0.68 : step;
  }
  return y;
}

function drawSealStamp(ctx, bumpCtx, cx, cy, size, chars, bg = '#b63b2e', fg = '#f6efe4', relief = true) {
  const half = size / 2;
  ctx.save();
  ctx.fillStyle = relief ? bg : fg; ctx.fillRect(cx - half, cy - half, size, size);
  ctx.strokeStyle = bg; ctx.lineWidth = Math.max(2, size * 0.07); ctx.strokeRect(cx - half + 1.5, cy - half + 1.5, size - 3, size - 3);
  ctx.fillStyle = relief ? fg : bg;
  ctx.font = `700 ${Math.round(size * (chars.length > 2 ? 0.34 : 0.42))}px ${SERIF_STACK}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (chars.length === 2) { ctx.fillText(chars[0], cx, cy - size * 0.21); ctx.fillText(chars[1], cx, cy + size * 0.23); }
  else if (chars.length === 3) { ctx.fillText(chars[0], cx, cy - size * 0.27); ctx.fillText(chars[1], cx - size * 0.2, cy + size * 0.18); ctx.fillText(chars[2], cx + size * 0.2, cy + size * 0.18); }
  else ctx.fillText(chars.slice(0, 2), cx, cy);
  ctx.restore();
  if (bumpCtx) { bumpCtx.fillStyle = gray(158); bumpCtx.fillRect(cx - half, cy - half, size, size); }
}

function drawFourPointStar(ctx, bumpCtx, cx, cy, r, color = '#f2c94c', bumpVal = 186) {
  const path = (t) => {
    t.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2, rad = i % 2 === 0 ? r : r * 0.26;
      const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
      if (i === 0) t.moveTo(px, py); else t.lineTo(px, py);
    }
    t.closePath();
  };
  ctx.save(); ctx.fillStyle = color; path(ctx); ctx.fill(); ctx.restore();
  if (bumpCtx && bumpVal) { bumpCtx.save(); bumpCtx.fillStyle = gray(bumpVal); path(bumpCtx); bumpCtx.fill(); bumpCtx.restore(); }
}

function drawPenroseEmblem(ctx, bumpCtx, cx, cy, R, strokeStyle, lineWidth = 2.4, bumpVal = 194) {
  const paint = (t, style) => {
    t.save(); t.translate(cx, cy); t.strokeStyle = style; t.lineWidth = lineWidth; t.lineJoin = 'round';
    for (let k = 0; k < 3; k++) {
      t.save(); t.rotate((k * Math.PI * 2) / 3); t.beginPath();
      t.moveTo(0, -R); t.lineTo(R * 0.866, R * 0.5); t.lineTo(R * 0.52, R * 0.5);
      t.lineTo(0, -R * 0.38); t.lineTo(-R * 0.26, R * 0.08); t.lineTo(-R * 0.44, -R * 0.22);
      t.closePath(); t.stroke(); t.restore();
    }
    t.beginPath();
    t.moveTo(0, -R * 0.28); t.lineTo(0, R * 0.34); t.moveTo(-R * 0.34, -R * 0.06); t.lineTo(R * 0.34, -R * 0.06);
    t.moveTo(-R * 0.34, -R * 0.06); t.lineTo(-R * 0.42, R * 0.14); t.lineTo(-R * 0.26, R * 0.14); t.closePath();
    t.moveTo(R * 0.34, -R * 0.06); t.lineTo(R * 0.26, R * 0.14); t.lineTo(R * 0.42, R * 0.14); t.closePath();
    t.stroke(); t.restore();
  };
  paint(ctx, strokeStyle);
  if (bumpCtx && bumpVal) paint(bumpCtx, gray(bumpVal));
}

function drawSpineCylinderAndJoints(ctx, bumpCtx, w, h) {
  const sx = w / 384, g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0.0, 'rgba(0,0,0,0.22)'); g.addColorStop(18 / 384, 'rgba(0,0,0,0.27)');
  g.addColorStop(30 / 384, 'rgba(255,255,255,0.04)'); g.addColorStop(0.35, 'rgba(255,255,255,0.11)');
  g.addColorStop(0.68, 'rgba(0,0,0,0.03)'); g.addColorStop((384 - 28) / 384, 'rgba(0,0,0,0.10)');
  g.addColorStop((384 - 18) / 384, 'rgba(0,0,0,0.28)'); g.addColorStop(1.0, 'rgba(0,0,0,0.22)');
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const hg = ctx.createLinearGradient(0, 0, 0, 22); hg.addColorStop(0, 'rgba(0,0,0,0.24)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hg; ctx.fillRect(0, 0, w, 22);
  const tg = ctx.createLinearGradient(0, h - 22, 0, h); tg.addColorStop(0, 'rgba(0,0,0,0)'); tg.addColorStop(1, 'rgba(0,0,0,0.26)');
  ctx.fillStyle = tg; ctx.fillRect(0, h - 22, w, 22); ctx.restore();
  if (bumpCtx) {
    bumpCtx.save(); bumpCtx.globalAlpha = 0.72;
    for (const gx of [18 * sx, w - 18 * sx]) {
      const bg = bumpCtx.createLinearGradient(gx - 8 * sx, 0, gx + 8 * sx, 0);
      bg.addColorStop(0, 'rgba(128,128,128,0)'); bg.addColorStop(0.5, gray(82)); bg.addColorStop(1, 'rgba(128,128,128,0)');
      bumpCtx.fillStyle = bg; bumpCtx.fillRect(gx - 8 * sx, 0, 16 * sx, h);
    }
    bumpCtx.restore();
  }
}

function drawCoverFrenchJointAndBevel(ctx, bumpCtx, w, h) {
  const sx = w / 720, gx0 = 34 * sx, gx1 = 43 * sx;
  ctx.save();
  const hinge = ctx.createLinearGradient(0, 0, 62 * sx, 0);
  hinge.addColorStop(0, 'rgba(0,0,0,0.16)'); hinge.addColorStop(0.32, 'rgba(255,255,255,0.05)');
  hinge.addColorStop(34 / 62, 'rgba(0,0,0,0.26)'); hinge.addColorStop(39 / 62, 'rgba(0,0,0,0.32)');
  hinge.addColorStop(44 / 62, 'rgba(255,255,255,0.12)'); hinge.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hinge; ctx.fillRect(0, 0, 62 * sx, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 2; ctx.strokeRect(2, 2, w - 4, h - 4);
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.strokeRect(w - 3, 0, 3, h);
  ctx.restore();
  if (bumpCtx) {
    bumpCtx.save();
    const bg = bumpCtx.createLinearGradient(gx0 - 5 * sx, 0, gx1 + 6 * sx, 0);
    bg.addColorStop(0, gray(128)); bg.addColorStop(0.45, gray(76)); bg.addColorStop(0.78, gray(142)); bg.addColorStop(1, gray(128));
    bumpCtx.globalAlpha = 0.85; bumpCtx.fillStyle = bg;
    bumpCtx.fillRect(gx0 - 5 * sx, 0, (gx1 - gx0) + 11 * sx, h);
    bumpCtx.restore();
  }
}

export function paintLiteratureBookSpine(ctx, bumpCtx, book, width = 384, height = 1024) {
  const w = width, h = height, cx = w * 0.5, id = book?.id || '';
  ctx.save();
  ctx.fillStyle = book?.binding?.spineColor || '#333333'; ctx.fillRect(0, 0, w, h);
  if (bumpCtx) { bumpCtx.fillStyle = '#808080'; bumpCtx.fillRect(0, 0, w, h); }

  if (id === 'su-lv-zhi-wang') {
    drawClothWeave(ctx, bumpCtx, w, h, 'su-spine', { step: 4, alpha: 0.055, light: '#fbf7ed', dark: '#9c8f78', bumpAmp: 8, slubs: 48 });
    drawHorizontalDebossRule(ctx, bumpCtx, 22, w - 22, 66, 0.16, 0.28, 86);
    drawHorizontalDebossRule(ctx, bumpCtx, 22, w - 22, 80, 0.14, 0.24, 88);
    drawHorizontalDebossRule(ctx, bumpCtx, 22, w - 22, h - 82, 0.16, 0.28, 86);
    drawDebossRect(ctx, bumpCtx, cx - 54, 134, 108, 378, '#fbf8f1', 94);
    ctx.strokeStyle = 'rgba(140,123,101,0.45)'; ctx.lineWidth = 1.2; ctx.strokeRect(cx - 46, 142, 92, 362);
    drawVerticalText(ctx, bumpCtx, '素履之往', cx, 198, 52, { color: '#24211d', weight: '600', step: 74, bumpHeight: 112 });
    drawVerticalText(ctx, bumpCtx, '木心', cx, 610, 38, { color: '#3b352e', weight: '500', step: 52, bumpHeight: 116 });
    drawSealStamp(ctx, bumpCtx, cx, h - 138, 54, '理想国', '#8c7b65', '#f7f3e9', false);
  } else if (id === 'qiong-mei-ka-sui-xiang-lu') {
    drawClothWeave(ctx, bumpCtx, w, h, 'qiong-spine', { step: 4, alpha: 0.05, light: '#577363', dark: '#15211a', bumpAmp: 7, slubs: 32 });
    drawHorizontalDebossRule(ctx, bumpCtx, 20, w - 20, 64, 0.34, 0.10, 82);
    drawHorizontalDebossRule(ctx, bumpCtx, 20, w - 20, 78, 0.30, 0.10, 84);
    drawHorizontalDebossRule(ctx, bumpCtx, 20, w - 20, h - 78, 0.34, 0.10, 82);
    const champagne = makeFoilGrad(ctx, cx - 40, 130, cx + 40, 760, [[0, '#f3eee2'], [0.45, '#dfd6c3'], [0.75, '#f7f3e8'], [1, '#c8beaa']]);
    ctx.strokeStyle = champagne; ctx.lineWidth = 1.6; ctx.strokeRect(cx - 50, 128, 100, 466);
    if (bumpCtx) { bumpCtx.strokeStyle = gray(188); bumpCtx.lineWidth = 2; bumpCtx.strokeRect(cx - 50, 128, 100, 466); }
    drawVerticalText(ctx, bumpCtx, '琼美卡随想录', cx, 178, 46, { color: champagne, weight: '600', step: 68, bumpHeight: 196 });
    drawVerticalText(ctx, bumpCtx, '木心', cx, 668, 38, { color: champagne, weight: '500', step: 52, bumpHeight: 192 });
    ctx.strokeStyle = champagne; ctx.strokeRect(cx - 34, h - 164, 68, 56);
    ctx.fillStyle = champagne; ctx.font = `600 22px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('理想国', cx, h - 136);
    if (bumpCtx) { bumpCtx.fillStyle = gray(190); bumpCtx.fillRect(cx - 34, h - 164, 68, 56); }
  } else if (id === 'man-man-zou-xin-shang-a') {
    drawPaperGrain(ctx, bumpCtx, w, h, 'man-spine', '#cfc3ad', false);
    const mGrad = ctx.createLinearGradient(0, h * 0.66, 0, h);
    mGrad.addColorStop(0, 'rgba(143,163,152,0)'); mGrad.addColorStop(0.5, 'rgba(143,163,152,0.28)'); mGrad.addColorStop(1, 'rgba(91,112,101,0.46)');
    ctx.fillStyle = mGrad; ctx.beginPath(); ctx.moveTo(0, h * 0.74); ctx.quadraticCurveTo(w * 0.42, h * 0.68, w, h * 0.73);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#33312e'; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(w * 0.46, 566); ctx.quadraticCurveTo(w * 0.76, 548, w + 4, 534); ctx.stroke();
    ctx.fillStyle = '#c9564c'; ctx.beginPath(); ctx.arc(w * 0.62, 552, 6.5, 0, Math.PI * 2); ctx.fill();
    drawVerticalText(ctx, bumpCtx, '慢慢走，欣赏啊', cx, 146, 48, { color: '#242826', weight: '600', step: 64, bumpHeight: 146 });
    drawVerticalText(ctx, bumpCtx, '朱光潜', cx, 634, 34, { color: '#46524c', weight: '500', step: 46, bumpHeight: 142 });
    drawSealStamp(ctx, bumpCtx, cx, 804, 46, '谈美', '#b63b2e', '#f5efe6', true);
    ctx.fillStyle = '#4c5852'; ctx.font = `500 21px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.fillText('中国画报', cx, h - 86);
  } else if (id === 'xiao-wang-zi') {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#294a6e'); sky.addColorStop(0.55, '#436e99'); sky.addColorStop(1, '#5382ad');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    drawPaperGrain(ctx, bumpCtx, w, h, 'prince-spine', '#ffffff', true);
    drawFourPointStar(ctx, bumpCtx, cx, 98, 22, '#f2c94c', 188);
    drawFourPointStar(ctx, bumpCtx, cx - 52, 412, 10, '#fae084', 180);
    drawFourPointStar(ctx, bumpCtx, cx + 48, 728, 12, '#f2c94c', 182);
    drawVerticalText(ctx, bumpCtx, '小王子', cx, 188, 58, { color: '#faf6ec', weight: '700', step: 80, bumpHeight: 176 });
    drawVerticalText(ctx, bumpCtx, '[法]圣埃克苏佩里', cx, 462, 29, { color: '#e8eef5', weight: '500', step: 36, bumpHeight: 164 });
    ctx.strokeStyle = '#6da37a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 836); ctx.quadraticCurveTo(cx - 5, 812, cx, 792); ctx.stroke();
    ctx.fillStyle = '#c84b4b'; ctx.beginPath(); ctx.arc(cx, 788, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#faf6ec'; ctx.font = `600 24px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.fillText('人民文学', cx, h - 82);
  } else if (id === 'fa-lv-de-bei-lun') {
    drawClothWeave(ctx, bumpCtx, w, h, 'law-spine', { step: 4, alpha: 0.04, light: '#35646e', dark: '#0b1c20', bumpAmp: 6, slubs: 24 });
    const brass = makeFoilGrad(ctx, 0, 60, w, h - 60, [[0, '#dec082'], [0.4, '#b8914e'], [0.7, '#ebd29b'], [1, '#9e7a3c']]);
    ctx.fillStyle = brass;
    ctx.fillRect(28, 62, w - 56, 3); ctx.fillRect(28, 72, w - 56, 1.5);
    ctx.fillRect(28, h - 134, w - 56, 1.5); ctx.fillRect(28, h - 62, w - 56, 3);
    if (bumpCtx) { bumpCtx.fillStyle = gray(194); bumpCtx.fillRect(28, 62, w - 56, 4); bumpCtx.fillRect(28, h - 62, w - 56, 4); }
    drawPenroseEmblem(ctx, bumpCtx, cx, 146, 46, brass, 2.8, 198);
    drawVerticalText(ctx, bumpCtx, '法律的悖论', cx, 268, 54, { color: '#f0f3f2', weight: '700', step: 74, bumpHeight: 184 });
    drawVerticalText(ctx, bumpCtx, '罗翔著', cx, 686, 35, { color: brass, weight: '600', step: 48, bumpHeight: 190 });
    ctx.strokeStyle = brass; ctx.lineWidth = 2; ctx.strokeRect(cx - 42, h - 114, 84, 36);
    ctx.fillStyle = brass; ctx.font = `700 22px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('果麦', cx, h - 96);
  } else if (id === 'huo-zhe') {
    drawClothWeave(ctx, bumpCtx, w, h, 'huo-spine', { step: 4, alpha: 0.045, light: '#3a3638', dark: '#070707', bumpAmp: 7, slubs: 30 });
    const rng = makeRng('huo-flecks-spine');
    for (let i = 0; i < 95; i++) {
      ctx.fillStyle = rng() > 0.35 ? 'rgba(212,175,55,0.28)' : 'rgba(255,255,255,0.14)';
      ctx.fillRect(rng() * w, rng() * h, 1.8, 1.8);
    }
    const gold = makeFoilGrad(ctx, cx - 50, 160, cx + 50, 520, [[0, '#f6df86'], [0.35, '#d4af37'], [0.68, '#fff0ad'], [1, '#9e7a1c']]);
    ctx.fillStyle = gold; ctx.fillRect(36, 74, w - 72, 2.4); ctx.fillRect(36, h - 142, w - 72, 2.0);
    drawVerticalText(ctx, bumpCtx, '活着', cx, 238, 92, { color: gold, fontFamily: KAITI_STACK, weight: '700', step: 132, bumpHeight: 214 });
    drawSealStamp(ctx, bumpCtx, cx, 536, 62, '余华', '#a82420', '#f6efe2', true);
    ctx.fillStyle = gold; ctx.font = `600 24px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.fillText('新经典', cx, h - 88);
    if (bumpCtx) { bumpCtx.fillStyle = gray(196); bumpCtx.fillRect(cx - 42, h - 104, 84, 28); }
  }

  drawSpineCylinderAndJoints(ctx, bumpCtx, w, h);
  ctx.restore();
}

export function paintLiteratureBookCover(ctx, bumpCtx, book, width = 720, height = 1024) {
  const w = width, h = height, id = book?.id || '';
  ctx.save();
  ctx.fillStyle = book?.binding?.coverColor || '#333333'; ctx.fillRect(0, 0, w, h);
  if (bumpCtx) { bumpCtx.fillStyle = '#808080'; bumpCtx.fillRect(0, 0, w, h); }

  if (id === 'su-lv-zhi-wang') {
    drawClothWeave(ctx, bumpCtx, w, h, 'su-cover', { step: 4, alpha: 0.055, light: '#fcf9f0', dark: '#9e9079', bumpAmp: 8, slubs: 95 });
    drawDebossRect(ctx, bumpCtx, 468, 112, 146, 408, '#fbf8f1', 92);
    ctx.strokeStyle = 'rgba(140,123,101,0.48)'; ctx.lineWidth = 1.4; ctx.strokeRect(479, 123, 124, 386);
    drawVerticalText(ctx, bumpCtx, '素履之往', 554, 176, 54, { color: '#221f1b', weight: '600', step: 74, bumpHeight: 112 });
    drawVerticalText(ctx, bumpCtx, '木心', 504, 376, 30, { color: '#5c5246', weight: '500', step: 40, bumpHeight: 114 });
    ctx.save();
    for (let s = 0; s < 11; s++) {
      const off = (s - 5) * 2.1;
      ctx.strokeStyle = s % 3 === 0 ? 'rgba(38,35,31,0.42)' : 'rgba(38,35,31,0.78)';
      ctx.lineWidth = 3.2 - Math.abs(s - 5) * 0.36; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(118, 792 + off * 0.8);
      ctx.bezierCurveTo(188, 742 + off, 286, 814 + off * 1.2, 382 - s * 3, 736 + off * 1.4); ctx.stroke();
    }
    ctx.restore();
    drawHorizontalDebossRule(ctx, bumpCtx, 96, 624, 904, 0.14, 0.28, 88);
    ctx.fillStyle = '#6f6251'; ctx.font = `500 20px ${SERIF_STACK}`; ctx.textAlign = 'left';
    ctx.fillText('木心作品第一辑 · 理想国', 98, 944);
  } else if (id === 'qiong-mei-ka-sui-xiang-lu') {
    drawClothWeave(ctx, bumpCtx, w, h, 'qiong-cover', { step: 4, alpha: 0.05, light: '#577363', dark: '#142019', bumpAmp: 7, slubs: 72 });
    ctx.save();
    ctx.fillStyle = '#23352b'; ctx.beginPath(); ctx.moveTo(42, 792); ctx.quadraticCurveTo(280, 768, w, 786);
    ctx.lineTo(w, 868); ctx.lineTo(42, 868); ctx.closePath(); ctx.fill();
    for (const [tx, ty, sc] of [[156, 788, 1.05], [238, 782, 0.82], [312, 780, 0.66]]) {
      const treePath = (t, st, lw) => {
        t.strokeStyle = st; t.lineWidth = lw; t.beginPath();
        t.moveTo(tx, ty); t.lineTo(tx, ty - 68 * sc);
        t.moveTo(tx, ty - 38 * sc); t.lineTo(tx - 24 * sc, ty - 64 * sc);
        t.moveTo(tx, ty - 46 * sc); t.lineTo(tx + 22 * sc, ty - 72 * sc); t.stroke();
      };
      treePath(ctx, '#1d2d24', 3.2 * sc);
      if (bumpCtx) treePath(bumpCtx, gray(92), 3.5 * sc);
    }
    ctx.restore();
    drawHorizontalDebossRule(ctx, bumpCtx, 82, w - 68, 790, 0.34, 0.08, 84);
    drawHorizontalDebossRule(ctx, bumpCtx, 82, w - 68, 868, 0.34, 0.08, 84);
    drawDebossRect(ctx, bumpCtx, 452, 114, 168, 434, '#26382e', 88);
    const champagne = makeFoilGrad(ctx, 452, 114, 620, 548, [[0, '#f4efe3'], [0.45, '#ded4bf'], [0.75, '#f8f4ea'], [1, '#c5bba5']]);
    ctx.strokeStyle = champagne; ctx.lineWidth = 1.8; ctx.strokeRect(464, 126, 144, 410);
    if (bumpCtx) { bumpCtx.strokeStyle = gray(192); bumpCtx.lineWidth = 2.2; bumpCtx.strokeRect(464, 126, 144, 410); }
    drawVerticalText(ctx, bumpCtx, '琼美卡随想录', 556, 174, 48, { color: champagne, weight: '600', step: 62, bumpHeight: 198 });
    drawVerticalText(ctx, bumpCtx, '木心', 498, 392, 32, { color: champagne, weight: '500', step: 44, bumpHeight: 192 });
    ctx.fillStyle = champagne; ctx.font = `500 20px ${SERIF_STACK}`; ctx.textAlign = 'left'; ctx.fillText('木心作品 · 理想国', 92, 936);
  } else if (id === 'man-man-zou-xin-shang-a') {
    drawPaperGrain(ctx, bumpCtx, w, h, 'man-cover', '#cbbda3', false);
    const ranges = [
      { yBase: 660, c0: 'rgba(154,173,164,0.34)', c1: 'rgba(243,239,230,0)', pts: [[0, 686], [180, 610], [340, 658], [520, 586], [720, 646]] },
      { yBase: 748, c0: 'rgba(112,135,124,0.44)', c1: 'rgba(243,239,230,0.04)', pts: [[0, 742], [145, 692], [310, 738], [470, 668], [630, 718], [720, 696]] },
      { yBase: 856, c0: 'rgba(79,100,90,0.58)', c1: 'rgba(91,112,101,0.16)', pts: [[0, 838], [210, 774], [410, 826], [590, 768], [720, 812]] }
    ];
    for (const r of ranges) {
      const mg = ctx.createLinearGradient(0, r.yBase - 90, 0, h);
      mg.addColorStop(0, r.c0); mg.addColorStop(1, r.c1); ctx.fillStyle = mg;
      ctx.beginPath(); ctx.moveTo(0, h); for (const [px, py] of r.pts) ctx.lineTo(px, py); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    }
    ctx.save();
    ctx.strokeStyle = '#2b2927'; ctx.lineCap = 'round'; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(0, 534); ctx.bezierCurveTo(106, 512, 204, 456, 332, 392); ctx.stroke();
    ctx.lineWidth = 3.4; ctx.beginPath();
    ctx.moveTo(148, 492); ctx.quadraticCurveTo(212, 526, 278, 516);
    ctx.moveTo(226, 446); ctx.quadraticCurveTo(254, 384, 306, 336); ctx.stroke();
    for (const [bx, by, br] of [[132, 496, 9], [208, 452, 11], [274, 516, 8], [282, 362, 10], [334, 390, 11], [308, 334, 7.5]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p * Math.PI * 2) / 5 - 0.3;
        ctx.fillStyle = p % 2 === 0 ? '#c95349' : '#df7f76';
        ctx.beginPath(); ctx.arc(bx + Math.cos(a) * br * 0.62, by + Math.sin(a) * br * 0.62, br * 0.48, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f4e3b2'; ctx.beginPath(); ctx.arc(bx, by, br * 0.22, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    drawVerticalText(ctx, bumpCtx, '慢慢走，欣赏啊', 572, 138, 56, { color: '#222624', weight: '600', step: 72, bumpHeight: 146 });
    drawVerticalText(ctx, bumpCtx, '朱光潜散文集', 498, 198, 28, { color: '#4d5c55', weight: '500', step: 40, bumpHeight: 140 });
    drawVerticalText(ctx, bumpCtx, '朱光潜著', 498, 476, 28, { color: '#39443f', weight: '500', step: 38, bumpHeight: 140 });
    drawSealStamp(ctx, bumpCtx, 572, 654, 54, '谈美', '#b63b2e', '#f5efe6', true);
    drawSealStamp(ctx, bumpCtx, 498, 672, 42, '光潜', '#b63b2e', '#f5efe6', false);
  } else if (id === 'xiao-wang-zi') {
    const sky = ctx.createRadialGradient(w * 0.54, h * 0.42, 40, w * 0.52, h * 0.48, h * 0.72);
    sky.addColorStop(0, '#6393be'); sky.addColorStop(0.52, '#436e99'); sky.addColorStop(1, '#274669');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    drawPaperGrain(ctx, bumpCtx, w, h, 'prince-cover', '#ffffff', true);
    for (const [sx, sy, sr] of [[134, 146, 16], [242, 98, 9], [596, 132, 18], [634, 284, 11], [148, 392, 12], [588, 526, 14], [198, 594, 9]]) {
      drawFourPointStar(ctx, bumpCtx, sx, sy, sr, '#f2c94c', 186);
    }
    ctx.save();
    ctx.fillStyle = '#faf6ec'; ctx.font = `700 84px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.fillText('小王子', w * 0.53, 224);
    ctx.fillStyle = '#f5dc84'; ctx.font = `italic 34px ${LATIN_SERIF}`; ctx.fillText('Le Petit Prince', w * 0.53, 282);
    ctx.fillStyle = 'rgba(250,246,236,0.88)'; ctx.font = `500 22px ${SERIF_STACK}`; ctx.fillText('[法] 圣埃克苏佩里 著 · 马振骋 译', w * 0.53, 328);
    if (bumpCtx) { bumpCtx.fillStyle = gray(178); bumpCtx.font = `700 84px ${SERIF_STACK}`; bumpCtx.textAlign = 'center'; bumpCtx.fillText('小王子', w * 0.53, 224); }
    ctx.restore();
    const planetG = ctx.createRadialGradient(w * 0.52, 1120, 120, w * 0.52, 1160, 440);
    planetG.addColorStop(0, '#e8dec3'); planetG.addColorStop(0.65, '#c2c9b5'); planetG.addColorStop(1, '#8fa6a8');
    ctx.fillStyle = planetG; ctx.beginPath(); ctx.arc(w * 0.52, 1190, 430, Math.PI * 1.18, Math.PI * 1.82);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    const px = 342, py = 766, rx = 478, ry = 782;
    ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.moveTo(px + 6, py - 88);
    ctx.bezierCurveTo(px + 68, py - 112, px + 132, py - 82, px + 178, py - 104);
    ctx.bezierCurveTo(px + 138, py - 68, px + 76, py - 86, px + 8, py - 74); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4e8073'; ctx.beginPath(); ctx.moveTo(px - 14, py - 82); ctx.lineTo(px + 14, py - 82);
    ctx.lineTo(px + 26, py - 20); ctx.lineTo(px - 24, py - 20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#273a4d'; ctx.lineWidth = 5; ctx.beginPath();
    ctx.moveTo(px - 7, py - 20); ctx.lineTo(px - 9, py + 4); ctx.moveTo(px + 7, py - 20); ctx.lineTo(px + 10, py + 4); ctx.stroke();
    ctx.fillStyle = '#f5d9b8'; ctx.beginPath(); ctx.arc(px, py - 100, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.arc(px - 3, py - 105, 15, Math.PI * 0.9, Math.PI * 2.15);
    ctx.arc(px + 10, py - 108, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#538262'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx - 4, ry - 26, rx + 1, ry - 48); ctx.stroke();
    ctx.fillStyle = '#c84b4b'; ctx.beginPath(); ctx.arc(rx + 1, ry - 52, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(235,246,255,0.16)'; ctx.strokeStyle = 'rgba(250,252,255,0.68)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(rx - 28, ry + 2); ctx.lineTo(rx - 28, ry - 52); ctx.arc(rx, ry - 52, 28, Math.PI, 0); ctx.lineTo(rx + 28, ry + 2);
    ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(rx, ry - 82, 4.5, 0, Math.PI * 2); ctx.stroke();
  } else if (id === 'fa-lv-de-bei-lun') {
    drawClothWeave(ctx, bumpCtx, w, h, 'law-cover', { step: 4, alpha: 0.042, light: '#356670', dark: '#0b1c20', bumpAmp: 6, slubs: 56 });
    const brass = makeFoilGrad(ctx, 72, 68, w - 52, h - 68, [[0, '#e5c889'], [0.35, '#b68e4b'], [0.68, '#f0d9a3'], [1, '#9b7638']]);
    const paintFrame = (t, style) => {
      t.save(); t.strokeStyle = style; t.lineWidth = 2.6; t.strokeRect(82, 68, w - 134, h - 136);
      t.lineWidth = 1.3; t.strokeRect(94, 80, w - 158, h - 160);
      for (let r = 164; r <= 212; r += 24) {
        t.beginPath(); t.arc(w * 0.525, 558, r, -0.35, Math.PI * 0.85); t.stroke();
        t.beginPath(); t.arc(w * 0.525, 558, r, Math.PI * 1.05, Math.PI * 1.82); t.stroke();
      }
      t.restore();
    };
    paintFrame(ctx, brass);
    if (bumpCtx) paintFrame(bumpCtx, gray(194));
    ctx.save();
    ctx.fillStyle = '#f0f3f2'; ctx.font = `700 80px ${SERIF_STACK}`; ctx.textAlign = 'center'; ctx.fillText('法律的悖论', w * 0.525, 214);
    if (bumpCtx) { bumpCtx.fillStyle = gray(184); bumpCtx.font = `700 80px ${SERIF_STACK}`; bumpCtx.textAlign = 'center'; bumpCtx.fillText('法律的悖论', w * 0.525, 214); }
    ctx.fillStyle = brass; ctx.font = `600 23px ${LATIN_SERIF}`; ctx.fillText('T H E   P A R A D O X   O F   L A W', w * 0.525, 266);
    ctx.fillRect(w * 0.525 - 150, 290, 300, 2);
    drawPenroseEmblem(ctx, bumpCtx, w * 0.525, 558, 134, brass, 3.6, 200);
    ctx.fillStyle = '#f0f3f2'; ctx.font = `600 34px ${SERIF_STACK}`; ctx.fillText('罗翔  著', w * 0.525, 846);
    ctx.fillStyle = brass; ctx.font = `500 20px ${SERIF_STACK}`; ctx.fillText('果麦文化 · 云南人民出版社', w * 0.525, 912);
    ctx.restore();
  } else if (id === 'huo-zhe') {
    drawClothWeave(ctx, bumpCtx, w, h, 'huo-cover', { step: 4, alpha: 0.048, light: '#3b3739', dark: '#060606', bumpAmp: 7, slubs: 68 });
    const rng = makeRng('huo-flecks-cover');
    for (let i = 0; i < 210; i++) {
      ctx.fillStyle = rng() > 0.32 ? 'rgba(212,175,55,0.26)' : 'rgba(245,239,227,0.13)';
      const sz = 1.2 + rng() * 1.8; ctx.fillRect(46 + rng() * (w - 58), rng() * h, sz, sz);
    }
    const gold = makeFoilGrad(ctx, 210, 210, 540, 560, [[0, '#f8e38e'], [0.3, '#d4af37'], [0.62, '#fff3b8'], [0.85, '#b88f22'], [1, '#e8c55a']]);
    const paintHuoZhe = (t, style) => {
      t.save(); t.fillStyle = style; t.font = `700 176px ${KAITI_STACK}`; t.textAlign = 'center'; t.textBaseline = 'middle';
      t.fillText('活', w * 0.52, 292); t.fillText('着', w * 0.52, 482); t.restore();
    };
    paintHuoZhe(ctx, gold);
    if (bumpCtx) paintHuoZhe(bumpCtx, gray(216));
    drawSealStamp(ctx, bumpCtx, w * 0.52 + 136, 548, 68, '余华', '#a82420', '#f5efe3', true);
    ctx.fillStyle = 'rgba(212,175,55,0.82)'; ctx.font = `500 22px ${SERIF_STACK}`; ctx.textAlign = 'center';
    ctx.fillText('余华 著 · 精装纪念版', w * 0.52, 646);
    ctx.save(); ctx.strokeStyle = gold; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(84, 774); ctx.quadraticCurveTo(w * 0.52, 756, w - 54, 776); ctx.stroke();
    for (let k = 1; k <= 4; k++) {
      ctx.globalAlpha = 0.45 - k * 0.08; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(104 + k * 16, 776 + k * 18); ctx.quadraticCurveTo(w * 0.52, 760 + k * 20, w - 74 - k * 16, 778 + k * 18); ctx.stroke();
    }
    if (bumpCtx) {
      bumpCtx.strokeStyle = gray(202); bumpCtx.lineWidth = 3.6;
      bumpCtx.beginPath(); bumpCtx.moveTo(84, 774); bumpCtx.quadraticCurveTo(w * 0.52, 756, w - 54, 776); bumpCtx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = gold; ctx.font = `600 22px ${SERIF_STACK}`; ctx.textAlign = 'center';
    ctx.fillText('新经典 · 北京十月文艺出版社', w * 0.52, 926);
  }

  drawCoverFrenchJointAndBevel(ctx, bumpCtx, w, h);
  ctx.restore();
}
