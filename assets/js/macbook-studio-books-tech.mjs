// Procedural 2D bookbinding artwork & metadata for the Tech & Cryptography shelf column.
// Pure ES module (zero Three.js imports) — works in both browsers and headless Node.js.

export const TECH_BOOKS = [
  {
    id: 'moonmath-manual', column: 'tech',
    title: 'The MoonMath Manual', subtitle: 'to zk-SNARKs · A Pen-and-Paper Introduction',
    author: 'Mirco Richter et al.', publisher: 'Least Authority', year: '2022', pages: 229,
    url: 'https://github.com/LeastAuthority/moonmath-manual',
    dimensions: { thickness: 0.31, height: 2.50, depth: 1.92 },
    binding: { coverColor: '#111625', backColor: '#0e1320', spineColor: '#111625', pageTint: '#f4f6fa', headbandColors: ['#5ec2c6', '#111625'], roughness: 0.64, metalness: 0.10, raisedBands: 0 },
    palette: { primary: '#111625', secondary: '#8a99b8', accent: '#5ec2c6', ink: '#f4f6fa' }
  },
  {
    id: 'applied-cryptography', column: 'tech',
    title: 'Applied Cryptography', subtitle: 'Protocols, Algorithms, and Source Code in C',
    author: 'Bruce Schneier', publisher: 'Wiley', year: '1996', pages: 784,
    url: 'https://www.schneier.com/books/applied-cryptography/',
    dimensions: { thickness: 0.50, height: 2.42, depth: 1.88 },
    binding: { coverColor: '#9e1b22', backColor: '#8b171d', spineColor: '#981920', pageTint: '#f6f2e8', headbandColors: ['#f5c242', '#9e1b22'], roughness: 0.58, metalness: 0.06, raisedBands: 0 },
    palette: { primary: '#9e1b22', secondary: '#1f1416', accent: '#f5c242', ink: '#ffffff' }
  },
  {
    id: 'intro-linear-algebra', column: 'tech',
    title: 'Introduction to Linear Algebra', subtitle: 'Fifth Edition',
    author: 'Gilbert Strang', publisher: 'Wellesley-Cambridge Press', year: '2016', pages: 584,
    url: 'https://math.mit.edu/linearalgebra/',
    dimensions: { thickness: 0.42, height: 2.40, depth: 1.86 },
    binding: { coverColor: '#1d4e89', backColor: '#184275', spineColor: '#1b4980', pageTint: '#f8f7f2', headbandColors: ['#2e9e5b', '#ffffff'], roughness: 0.66, metalness: 0.04, raisedBands: 0 },
    palette: { primary: '#1d4e89', secondary: '#2e9e5b', accent: '#d64045', ink: '#ffffff' }
  },
  {
    id: 'graduate-applied-crypto', column: 'tech',
    title: 'A Graduate Course in Applied Cryptography', subtitle: 'Version 0.6',
    author: 'Dan Boneh & Victor Shoup', publisher: 'Stanford & NYU', year: '2023', pages: 1116,
    url: 'https://toc.cryptobook.us/',
    dimensions: { thickness: 0.56, height: 2.52, depth: 1.96 },
    binding: { coverColor: '#f4f1ea', backColor: '#eeeae0', spineColor: '#7a1c1c', pageTint: '#f7f4ec', headbandColors: ['#7a1c1c', '#d4af37'], roughness: 0.72, metalness: 0.08, raisedBands: 4 },
    palette: { primary: '#f4f1ea', secondary: '#7a1c1c', accent: '#d4af37', ink: '#221b18' }
  },
  {
    id: 'security-engineering', column: 'tech',
    title: 'Security Engineering', subtitle: 'A Guide to Building Dependable Distributed Systems · 3rd Ed.',
    author: 'Ross Anderson', publisher: 'Wiley', year: '2020', pages: 1232,
    url: 'https://www.cl.cam.ac.uk/archive/rja14/book.html',
    dimensions: { thickness: 0.60, height: 2.48, depth: 1.94 },
    binding: { coverColor: '#1c252c', backColor: '#182026', spineColor: '#1c252c', pageTint: '#f5f4ef', headbandColors: ['#1f6e78', '#e09f3e'], roughness: 0.62, metalness: 0.07, raisedBands: 0 },
    palette: { primary: '#1c252c', secondary: '#1f6e78', accent: '#e09f3e', ink: '#f5f7f9' }
  },
  {
    id: 'serious-cryptography', column: 'tech',
    title: 'Serious Cryptography', subtitle: 'A Practical Introduction to Modern Encryption',
    author: 'Jean-Philippe Aumasson', publisher: 'No Starch Press', year: '2017', pages: 312,
    url: 'https://nostarch.com/seriouscrypto',
    dimensions: { thickness: 0.34, height: 2.38, depth: 1.82 },
    binding: { coverColor: '#1e1f22', backColor: '#1a1b1e', spineColor: '#1e1f22', pageTint: '#f6f4ee', headbandColors: ['#f4c430', '#d93829'], roughness: 0.68, metalness: 0.05, raisedBands: 0 },
    palette: { primary: '#1e1f22', secondary: '#f4c430', accent: '#d93829', ink: '#f6f4ee' }
  }
];

const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Helvetica Neue", "Avenir Next", Arial, sans-serif';
const CONDENSED = '"Arial Narrow", "Impact", "Helvetica Neue", sans-serif';

const gray = (v) => { const n = Math.max(0, Math.min(255, Math.round(v))); return `rgb(${n},${n},${n})`; };
const setDash = (c, arr) => { if (c && typeof c.setLineDash === 'function') c.setLineDash(arr); };

function roundRectPath(c, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.arcTo(x + w, y, x + w, y + h, rr);
  c.arcTo(x + w, y + h, x, y + h, rr);
  c.arcTo(x, y + h, x, y, rr);
  c.arcTo(x, y, x + w, y, rr);
  c.closePath();
}

function paintBuckramWeave(ctx, bumpCtx, x0, y0, w, h, step = 6, alpha = 0.024) {
  for (let y = y0; y < y0 + h; y += step) {
    ctx.fillStyle = (y / step) % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x0, y, w, 1.5);
    if (bumpCtx) { bumpCtx.fillStyle = (y / step) % 2 === 0 ? gray(134) : gray(122); bumpCtx.fillRect(x0, y, w, 1.5); }
  }
  for (let x = x0; x < x0 + w; x += step) {
    ctx.fillStyle = (x / step) % 2 === 0 ? `rgba(255,255,255,${alpha * 0.8})` : `rgba(0,0,0,${alpha * 0.8})`;
    ctx.fillRect(x, y0, 1.4, h);
    if (bumpCtx) { bumpCtx.fillStyle = (x / step) % 2 === 0 ? gray(133) : gray(123); bumpCtx.fillRect(x, y0, 1.4, h); }
  }
}

function stampText(ctx, bumpCtx, text, x, y, font, fill, align = 'center', bumpVal = 188, maxWidth = 0) {
  for (const [t, col] of [[ctx, fill], [bumpCtx, gray(bumpVal)]]) {
    if (!t) continue;
    t.save();
    t.font = font; t.textAlign = align; t.textBaseline = 'middle';
    const m = maxWidth > 0 && typeof t.measureText === 'function' ? (t.measureText(text)?.width || 0) : 0;
    t.translate(x, y);
    if (m > maxWidth) t.scale(maxWidth / m, 1);
    t.fillStyle = col;
    t.fillText(text, 0, 0);
    t.restore();
  }
}

function stampRotatedLine(ctx, bumpCtx, text, cx, cy, localY, font, fill, maxSpan, bumpVal = 194) {
  // +90deg rotation: local +X reads top-to-bottom; local -Y is upper spine line, +Y is lower spine line.
  for (const [t, col] of [[ctx, fill], [bumpCtx, gray(bumpVal)]]) {
    if (!t) continue;
    t.save();
    t.translate(cx, cy);
    t.rotate(Math.PI / 2);
    t.font = font; t.textAlign = 'center'; t.textBaseline = 'middle';
    const m = maxSpan > 0 && typeof t.measureText === 'function' ? (t.measureText(text)?.width || 0) : 0;
    t.translate(0, localY);
    if (m > maxSpan) t.scale(maxSpan / m, 1);
    t.fillStyle = col;
    t.fillText(text, 0, 0);
    t.restore();
  }
}

function hRule(ctx, bumpCtx, x, y, w, h, color, bumpVal = 190) {
  ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
  if (bumpCtx) { bumpCtx.fillStyle = gray(bumpVal); bumpCtx.fillRect(x, y, w, h); }
}

function drawMoonCrescent(ctx, bumpCtx, cx, cy, r, shift, fill, bgCut) {
  for (const [t, fg, bg] of [[ctx, fill, bgCut], [bumpCtx, gray(194), gray(128)]]) {
    if (!t) continue;
    t.beginPath(); t.arc(cx, cy, r, 0, Math.PI * 2); t.fillStyle = fg; t.fill();
    if (shift !== 0) {
      t.beginPath(); t.arc(cx + shift, cy - r * 0.08, r * 0.88, 0, Math.PI * 2); t.fillStyle = bg; t.fill();
    }
  }
}

function drawNoStarchGear(ctx, bumpCtx, cx, cy, outerR, color, innerFill, bumpVal = 195) {
  for (const [t, fg, bg] of [[ctx, color, innerFill], [bumpCtx, gray(bumpVal), gray(132)]]) {
    if (!t) continue;
    t.save(); t.translate(cx, cy); t.fillStyle = fg;
    for (let i = 0; i < 10; i++) {
      t.save(); t.rotate((i * Math.PI * 2) / 10);
      t.fillRect(-outerR * 0.14, -outerR, outerR * 0.28, outerR * 0.34);
      t.restore();
    }
    t.beginPath(); t.arc(0, 0, outerR * 0.78, 0, Math.PI * 2); t.fill();
    t.beginPath(); t.arc(0, 0, outerR * 0.42, 0, Math.PI * 2); t.fillStyle = bg; t.fill();
    t.fillStyle = fg;
    for (let i = 0; i < 3; i++) {
      t.save(); t.rotate((i * Math.PI) / 3);
      t.fillRect(-outerR * 0.06, -outerR * 0.32, outerR * 0.12, outerR * 0.64);
      t.restore();
    }
    t.restore();
  }
}

export function paintTechBookSpine(ctx, bumpCtx, book, width = 384, height = 1024) {
  const w = width, h = height, cx = w * 0.5;
  ctx.fillStyle = book.binding?.spineColor || '#1b2230';
  ctx.fillRect(0, 0, w, h);
  if (bumpCtx) { bumpCtx.fillStyle = gray(128); bumpCtx.fillRect(0, 0, w, h); }
  paintBuckramWeave(ctx, bumpCtx, 0, 0, w, h, 6, 0.025);

  switch (book?.id) {
    case 'moonmath-manual': {
      ctx.strokeStyle = 'rgba(94,194,198,0.65)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, 84, 34, 0, Math.PI * 2); ctx.stroke();
      drawMoonCrescent(ctx, bumpCtx, cx, 84, 22, 11, '#5ec2c6', '#111625');
      hRule(ctx, bumpCtx, 48, 142, w - 96, 2.5, '#5ec2c6', 178);
      stampRotatedLine(ctx, bumpCtx, 'THE MOONMATH MANUAL', cx, 505, -24, `700 40px ${SANS}`, '#f4f6fa', 640, 200);
      stampRotatedLine(ctx, bumpCtx, 'zk-SNARKs  ·  RICHTER ET AL.', cx, 505, 28, `600 24px ${SANS}`, '#5ec2c6', 610, 182);
      hRule(ctx, bumpCtx, 48, 882, w - 96, 2, 'rgba(138,153,184,0.6)', 168);
      stampText(ctx, bumpCtx, 'Least Authority', cx, 938, `600 26px ${SANS}`, '#f4f6fa', 'center', 188, w - 76);
      break;
    }
    case 'applied-cryptography': {
      ctx.fillStyle = '#1f1416';
      ctx.fillRect(0, 0, w, 146); ctx.fillRect(0, 872, w, h - 872);
      hRule(ctx, bumpCtx, 0, 142, w, 5, '#f5c242', 202);
      hRule(ctx, bumpCtx, 0, 152, w, 2.5, '#f5c242', 190);
      hRule(ctx, bumpCtx, 0, 864, w, 2.5, '#f5c242', 190);
      hRule(ctx, bumpCtx, 0, 872, w, 5, '#f5c242', 202);
      stampText(ctx, bumpCtx, '2ND ED.', cx, 82, `700 26px ${SERIF}`, '#f5c242', 'center', 196);
      stampRotatedLine(ctx, bumpCtx, 'APPLIED CRYPTOGRAPHY', cx, 508, -26, `700 42px ${SERIF}`, '#ffffff', 640, 206);
      stampRotatedLine(ctx, bumpCtx, 'SCHNEIER', cx, 508, 30, `700 30px ${SERIF}`, '#f5c242', 520, 196);
      stampText(ctx, bumpCtx, 'W I L E Y', cx, 946, `700 32px ${SERIF}`, '#f5c242', 'center', 204, w - 70);
      break;
    }
    case 'intro-linear-algebra': {
      stampText(ctx, bumpCtx, 'STRANG', cx, 78, `700 34px ${SERIF}`, '#ffffff', 'center', 196, w - 70);
      hRule(ctx, bumpCtx, 36, 114, w - 72, 12, '#2e9e5b', 186);
      hRule(ctx, bumpCtx, 36, 132, w - 72, 4, '#d64045', 180);
      stampRotatedLine(ctx, bumpCtx, 'Introduction to Linear Algebra', cx, 512, -20, `700 39px ${SERIF}`, '#ffffff', 650, 200);
      stampRotatedLine(ctx, bumpCtx, '5th Ed.', cx, 512, 30, `italic 600 26px ${SERIF}`, '#9be3b8', 300, 184);
      hRule(ctx, bumpCtx, 42, 882, w - 84, 6, '#2e9e5b', 182);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
      roundRectPath(ctx, cx - 64, 912, 128, 56, 6); ctx.stroke();
      stampText(ctx, bumpCtx, 'WCP', cx, 940, `700 30px ${SERIF}`, '#ffffff', 'center', 198);
      break;
    }
    case 'graduate-applied-crypto': {
      for (const hy of [126, 608, 816, 908]) {
        const g = ctx.createLinearGradient(0, hy - 13, 0, hy + 13);
        g.addColorStop(0, 'rgba(255,235,200,0.22)'); g.addColorStop(0.45, '#8e2424'); g.addColorStop(1, 'rgba(15,4,4,0.48)');
        ctx.fillStyle = g; ctx.fillRect(14, hy - 12, w - 28, 24);
        hRule(ctx, bumpCtx, 18, hy - 15, w - 36, 3, '#d4af37', 208);
        hRule(ctx, bumpCtx, 18, hy + 12, w - 36, 3, '#d4af37', 208);
        if (bumpCtx) {
          const bg = bumpCtx.createLinearGradient(0, hy - 14, 0, hy + 14);
          bg.addColorStop(0, gray(92)); bg.addColorStop(0.5, gray(224)); bg.addColorStop(1, gray(90));
          bumpCtx.fillStyle = bg; bumpCtx.fillRect(14, hy - 12, w - 28, 24);
        }
      }
      ctx.fillStyle = '#581216'; ctx.fillRect(42, 158, w - 84, 420);
      ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.strokeRect(42, 158, w - 84, 420);
      if (bumpCtx) { bumpCtx.strokeStyle = gray(202); bumpCtx.lineWidth = 3; bumpCtx.strokeRect(42, 158, w - 84, 420); }
      stampText(ctx, bumpCtx, '✦', cx, 68, `700 28px ${SERIF}`, '#d4af37', 'center', 204);
      stampRotatedLine(ctx, bumpCtx, 'A Graduate Course in', cx, 368, -24, `italic 30px ${SERIF}`, '#f4f1ea', 390, 198);
      stampRotatedLine(ctx, bumpCtx, 'Applied Cryptography', cx, 368, 22, `700 34px ${SERIF}`, '#f4f1ea', 390, 206);
      stampRotatedLine(ctx, bumpCtx, 'Boneh & Shoup', cx, 712, 0, `700 25px ${SERIF}`, '#d4af37', 172, 198);
      stampText(ctx, bumpCtx, 'v0.6', cx, 862, `italic 600 24px ${SERIF}`, '#f4f1ea', 'center', 190);
      stampText(ctx, bumpCtx, 'STANFORD · NYU', cx, 962, `700 22px ${SERIF}`, '#d4af37', 'center', 198, w - 64);
      break;
    }
    case 'security-engineering': {
      ctx.fillStyle = '#1f6e78'; ctx.fillRect(0, 0, w, 456);
      hRule(ctx, bumpCtx, 0, 452, w, 9, '#e09f3e', 196);
      ctx.fillStyle = '#e09f3e'; roundRectPath(ctx, cx - 84, 52, 168, 48, 24); ctx.fill();
      if (bumpCtx) { bumpCtx.fillStyle = gray(194); roundRectPath(bumpCtx, cx - 84, 52, 168, 48, 24); bumpCtx.fill(); }
      stampText(ctx, null, '3RD ED.', cx, 76, `800 24px ${SANS}`, '#1c252c');
      stampRotatedLine(ctx, bumpCtx, 'SECURITY', cx, 505, -46, `800 46px ${SANS}`, '#f5f7f9', 620, 206);
      stampRotatedLine(ctx, bumpCtx, 'ENGINEERING', cx, 505, 6, `800 46px ${SANS}`, '#f5f7f9', 620, 206);
      stampRotatedLine(ctx, bumpCtx, 'ROSS ANDERSON', cx, 505, 56, `700 25px ${SANS}`, '#e09f3e', 560, 190);
      hRule(ctx, bumpCtx, 52, 898, w - 104, 4, '#e09f3e', 186);
      stampText(ctx, bumpCtx, 'WILEY', cx, 950, `800 34px ${SANS}`, '#f5f7f9', 'center', 200);
      break;
    }
    case 'serious-cryptography':
    default: {
      const capH = Math.round(h * 0.13);
      ctx.fillStyle = '#f4c430'; ctx.fillRect(0, 0, w, capH);
      hRule(ctx, bumpCtx, 0, capH, w, 6, '#d93829', 186);
      drawNoStarchGear(ctx, bumpCtx, cx, capH * 0.5, 36, '#1e1f22', '#f4c430', 196);
      stampRotatedLine(ctx, bumpCtx, 'SERIOUS CRYPTOGRAPHY', cx, 520, -24, `800 40px ${CONDENSED}`, '#f6f4ee', 640, 204);
      hRule(ctx, bumpCtx, cx - 4, 230, 8, 580, '#d93829', 184);
      stampRotatedLine(ctx, bumpCtx, 'AUMASSON', cx, 520, 36, `700 27px ${SANS}`, '#f4c430', 500, 192);
      hRule(ctx, bumpCtx, 44, 906, w - 88, 4, '#d93829', 184);
      stampText(ctx, bumpCtx, 'NO STARCH', cx, 952, `800 25px ${SANS}`, '#f6f4ee', 'center', 194, w - 68);
      break;
    }
  }

  // Cylindrical spine shading & French-joint edge creases
  const cyl = ctx.createLinearGradient(0, 0, w, 0);
  cyl.addColorStop(0.0, 'rgba(0,0,0,0.34)'); cyl.addColorStop(0.06, 'rgba(0,0,0,0.14)');
  cyl.addColorStop(0.36, 'rgba(255,255,255,0.09)'); cyl.addColorStop(0.62, 'rgba(255,255,255,0.03)');
  cyl.addColorStop(0.94, 'rgba(0,0,0,0.16)'); cyl.addColorStop(1.0, 'rgba(0,0,0,0.36)');
  ctx.fillStyle = cyl; ctx.fillRect(0, 0, w, h);
  for (const gx of [18, w - 22]) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(gx, 0, 5, h);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(gx + 5, 0, 3, h);
    if (bumpCtx) {
      bumpCtx.fillStyle = gray(86); bumpCtx.fillRect(gx, 0, 5, h);
      bumpCtx.fillStyle = gray(142); bumpCtx.fillRect(gx + 5, 0, 3, h);
    }
  }
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.fillRect(0, 0, w, 8); ctx.fillRect(0, h - 8, w, 8);
}

export function paintTechBookCover(ctx, bumpCtx, book, width = 720, height = 1024) {
  const w = width, h = height, cx = 382;
  ctx.fillStyle = book.binding?.coverColor || '#1b2230';
  ctx.fillRect(0, 0, w, h);
  if (bumpCtx) { bumpCtx.fillStyle = gray(128); bumpCtx.fillRect(0, 0, w, h); }
  paintBuckramWeave(ctx, bumpCtx, 0, 0, w, h, 7, 0.02);

  switch (book?.id) {
    case 'moonmath-manual': {
      const glow = ctx.createRadialGradient(cx, 600, 30, cx, 600, 340);
      glow.addColorStop(0, 'rgba(94,194,198,0.16)'); glow.addColorStop(0.55, 'rgba(28,42,76,0.22)'); glow.addColorStop(1, 'rgba(17,22,37,0)');
      ctx.fillStyle = glow; ctx.fillRect(48, 0, w - 48, h);
      [14, 7, 0, -7, -14].forEach((sh, i) => drawMoonCrescent(ctx, bumpCtx, cx + (i - 2) * 72, 96, 18, sh, i === 2 ? '#f4f6fa' : '#5ec2c6', '#111625'));
      stampText(ctx, bumpCtx, 'THE MOONMATH', cx, 196, `700 54px ${SANS}`, '#f4f6fa', 'center', 206, 560);
      stampText(ctx, bumpCtx, 'MANUAL', cx, 260, `700 54px ${SANS}`, '#f4f6fa', 'center', 206, 560);
      stampText(ctx, bumpCtx, 'to zk-SNARKs', cx, 318, `600 30px ${SANS}`, '#5ec2c6', 'center', 190);
      stampText(ctx, bumpCtx, 'A Pen-and-Paper Introduction', cx, 358, `400 22px ${SANS}`, '#8a99b8', 'center', 176);

      const oy = 625;
      [190, 142, 92].forEach((r, i) => {
        for (const [t, col] of [[ctx, i === 1 ? '#5ec2c6' : 'rgba(138,153,184,0.48)'], [bumpCtx, gray(172)]]) {
          if (!t) continue;
          t.save(); if (i === 0) setDash(t, [7, 7]);
          t.strokeStyle = col; t.lineWidth = i === 1 ? 2.4 : 1.6;
          t.beginPath(); t.arc(cx, oy, r, 0, Math.PI * 2); t.stroke(); t.restore();
        }
      });
      const pts = [[cx - 134, oy - 48], [cx - 62, oy - 118], [cx + 74, oy - 108], [cx + 138, oy + 26], [cx + 42, oy + 128], [cx - 88, oy + 96]];
      ctx.strokeStyle = 'rgba(94,194,198,0.55)'; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach(([px, py], i) => { const [nx, ny] = pts[(i + 2) % pts.length]; ctx.moveTo(px, py); ctx.lineTo(nx, ny); });
      ctx.stroke();
      ctx.strokeStyle = '#f4f6fa'; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(cx + 145, oy - 125); ctx.bezierCurveTo(cx - 165, oy - 85, cx - 165, oy + 85, cx + 145, oy + 125); ctx.stroke();
      pts.forEach(([px, py], i) => {
        ctx.fillStyle = i % 2 === 0 ? '#5ec2c6' : '#f4f6fa';
        ctx.beginPath(); ctx.arc(px, py, 6.5, 0, Math.PI * 2); ctx.fill();
        if (bumpCtx) { bumpCtx.fillStyle = gray(206); bumpCtx.beginPath(); bumpCtx.arc(px, py, 6.5, 0, Math.PI * 2); bumpCtx.fill(); }
      });
      stampText(ctx, bumpCtx, 'e : G₁ × G₂ → G_T   ·   E(𝔽_p)', cx, oy, `600 21px ${SERIF}`, '#5ec2c6', 'center', 192);
      stampText(ctx, bumpCtx, 'Mirco Richter et al.', cx, 898, `500 25px ${SANS}`, '#f4f6fa', 'center', 188);
      stampText(ctx, bumpCtx, 'LEAST AUTHORITY', cx, 948, `700 22px ${SANS}`, '#5ec2c6', 'center', 192);
      break;
    }
    case 'applied-cryptography': {
      const hexRows = ['4A 9F 0C E2 71 B8 3D 56 A0 19 C4 8E 2B F7 63 D1', 'F1 28 6E B3 95 04 D7 8C 3A E9 52 1F 7B C0 46 AD', '83 D0 5B 17 C9 4E A2 6F 08 75 E3 9A 31 B6 FC 24'];
      for (let r = 0; r < 14; r++) stampText(ctx, bumpCtx, hexRows[r % 3], cx, 178 + r * 50, '600 20px monospace', 'rgba(25,6,8,0.24)', 'center', 108, 590);
      ctx.fillStyle = '#1f1416'; ctx.fillRect(0, 0, w, 134); ctx.fillRect(0, 896, w, h - 896);
      hRule(ctx, bumpCtx, 0, 130, w, 5, '#f5c242', 206); hRule(ctx, bumpCtx, 0, 140, w, 2.5, '#f5c242', 192);
      hRule(ctx, bumpCtx, 0, 888, w, 2.5, '#f5c242', 192); hRule(ctx, bumpCtx, 0, 896, w, 5, '#f5c242', 206);
      stampText(ctx, bumpCtx, 'S E C O N D   E D I T I O N', cx, 72, `700 24px ${SERIF}`, '#f5c242', 'center', 198);
      stampText(ctx, bumpCtx, 'APPLIED', cx, 238, `700 64px ${SERIF}`, '#ffffff', 'center', 212, 590);
      stampText(ctx, bumpCtx, 'CRYPTOGRAPHY', cx, 314, `700 62px ${SERIF}`, '#ffffff', 'center', 212, 590);
      hRule(ctx, bumpCtx, cx - 220, 366, 440, 4, '#f5c242', 200);
      stampText(ctx, bumpCtx, 'Protocols, Algorithms, and Source Code in C', cx, 412, `italic 26px ${SERIF}`, '#fbe6a2', 'center', 190, 580);

      ctx.fillStyle = 'rgba(31,20,22,0.82)'; roundRectPath(ctx, cx - 190, 468, 380, 290, 10); ctx.fill();
      ctx.strokeStyle = '#f5c242'; ctx.lineWidth = 3; ctx.stroke();
      if (bumpCtx) { bumpCtx.strokeStyle = gray(202); bumpCtx.lineWidth = 3; roundRectPath(bumpCtx, cx - 190, 468, 380, 290, 10); bumpCtx.stroke(); }
      ctx.strokeRect(cx - 140, 496, 108, 42); ctx.strokeRect(cx + 32, 496, 108, 42);
      ctx.strokeRect(cx - 46, 582, 92, 44);
      ctx.strokeRect(cx - 140, 690, 108, 42); ctx.strokeRect(cx + 32, 690, 108, 42);
      ctx.beginPath();
      ctx.moveTo(cx + 86, 538); ctx.lineTo(cx + 86, 604); ctx.lineTo(cx + 46, 604);
      ctx.moveTo(cx - 86, 538); ctx.lineTo(cx - 86, 650); ctx.lineTo(cx + 86, 690);
      ctx.moveTo(cx + 86, 604); ctx.lineTo(cx - 86, 690); ctx.moveTo(cx - 46, 604); ctx.lineTo(cx - 86, 604);
      ctx.stroke();
      stampText(ctx, bumpCtx, 'Lᵢ₋₁', cx - 86, 517, `700 20px ${SERIF}`, '#ffffff', 'center', 192);
      stampText(ctx, bumpCtx, 'Rᵢ₋₁', cx + 86, 517, `700 20px ${SERIF}`, '#ffffff', 'center', 192);
      stampText(ctx, bumpCtx, 'F(Kᵢ)', cx, 604, `700 20px ${SERIF}`, '#f5c242', 'center', 196);
      stampText(ctx, bumpCtx, 'Lᵢ', cx - 86, 711, `700 20px ${SERIF}`, '#ffffff', 'center', 192);
      stampText(ctx, bumpCtx, 'Rᵢ', cx + 86, 711, `700 20px ${SERIF}`, '#ffffff', 'center', 192);
      stampText(ctx, bumpCtx, 'BRUCE SCHNEIER', cx, 826, `700 38px ${SERIF}`, '#ffffff', 'center', 206, 560);
      stampText(ctx, bumpCtx, 'W I L E Y', cx, 956, `700 32px ${SERIF}`, '#f5c242', 'center', 204);
      break;
    }
    case 'intro-linear-algebra': {
      stampText(ctx, bumpCtx, 'GILBERT STRANG', cx, 82, `600 28px ${SERIF}`, '#d6e6fa', 'center', 192);
      hRule(ctx, bumpCtx, 96, 110, w - 156, 6, '#2e9e5b', 186);
      stampText(ctx, bumpCtx, 'Introduction to', cx, 168, `400 48px ${SERIF}`, '#ffffff', 'center', 204);
      stampText(ctx, bumpCtx, 'Linear Algebra', cx, 232, `700 62px ${SERIF}`, '#ffffff', 'center', 210, 580);
      stampText(ctx, bumpCtx, 'Fifth Edition', cx, 284, `italic 600 27px ${SERIF}`, '#a8ecc4', 'center', 188);

      const dx = 94, dy = 324, dw = 576, dh = 536, ox1 = dx + 150, oy1 = dy + 288, ox2 = dx + dw - 150, oy2 = dy + 288;
      ctx.fillStyle = '#fbfbf8'; roundRectPath(ctx, dx, dy, dw, dh, 8); ctx.fill();
      ctx.strokeStyle = '#2e9e5b'; ctx.lineWidth = 4; ctx.stroke();
      if (bumpCtx) { bumpCtx.fillStyle = gray(150); roundRectPath(bumpCtx, dx, dy, dw, dh, 8); bumpCtx.fill(); }
      const plane = (ox, oy, x1, y1, x2, y2, fill, stroke) => {
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + x1, oy + y1); ctx.lineTo(ox + x1 + x2, oy + y1 + y2); ctx.lineTo(ox + x2, oy + y2);
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke();
      };
      plane(ox1, oy1, -92, -66, 74, -102, 'rgba(46,158,91,0.16)', '#2e9e5b');
      plane(ox1, oy1, -74, 102, 88, 64, 'rgba(214,64,69,0.15)', '#d64045');
      plane(ox2, oy2, -74, -102, 92, -66, 'rgba(29,78,137,0.16)', '#1d4e89');
      plane(ox2, oy2, -88, 64, 74, 102, 'rgba(214,64,69,0.15)', '#d64045');
      ctx.strokeStyle = '#1d4e89'; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(ox1 + 36, oy1 - 88); ctx.quadraticCurveTo(cx, oy1 - 134, ox2 - 36, oy2 - 88); ctx.stroke();
      ctx.strokeStyle = '#d64045'; setDash(ctx, [6, 5]); ctx.beginPath();
      ctx.moveTo(ox1 + 42, oy1 + 78); ctx.lineTo(ox2 - 8, oy2 + 4); ctx.stroke(); setDash(ctx, []);

      stampText(ctx, null, 'THE FOUR FUNDAMENTAL SUBSPACES', cx, dy + 34, `700 19px ${SANS}`, '#1d4e89');
      stampText(ctx, null, 'ℝⁿ', dx + 138, dy + 74, `700 26px ${SERIF}`, '#1d4e89');
      stampText(ctx, null, 'ℝᵐ', dx + dw - 138, dy + 74, `700 26px ${SERIF}`, '#1d4e89');
      stampText(ctx, null, 'Ax = b', cx, oy1 - 128, `italic 700 22px ${SERIF}`, '#1d4e89');
      stampText(ctx, null, 'Ax = 0', cx, oy1 + 64, `italic 600 19px ${SERIF}`, '#d64045');
      stampText(ctx, null, 'C(Aᵀ)', ox1 - 10, oy1 - 90, `700 22px ${SERIF}`, '#1f7a44');
      stampText(ctx, null, 'dim r', ox1 - 10, oy1 - 62, `600 16px ${SANS}`, '#1f7a44');
      stampText(ctx, null, 'N(A)', ox1 + 6, oy1 + 82, `700 22px ${SERIF}`, '#b52b30');
      stampText(ctx, null, 'dim n−r', ox1 + 6, oy1 + 108, `600 16px ${SANS}`, '#b52b30');
      stampText(ctx, null, 'C(A)', ox2 + 10, oy2 - 90, `700 22px ${SERIF}`, '#1d4e89');
      stampText(ctx, null, 'dim r', ox2 + 10, oy2 - 62, `600 16px ${SANS}`, '#1d4e89');
      stampText(ctx, null, 'N(Aᵀ)', ox2 - 6, oy2 + 82, `700 22px ${SERIF}`, '#b52b30');
      stampText(ctx, null, 'dim m−r', ox2 - 6, oy2 + 108, `600 16px ${SANS}`, '#b52b30');
      stampText(ctx, null, 'C(Aᵀ) ⊥ N(A)     ·     C(A) ⊥ N(Aᵀ)', cx, dy + dh - 30, `600 18px ${SERIF}`, '#1d4e89');
      stampText(ctx, bumpCtx, 'WELLESLEY - CAMBRIDGE PRESS', cx, 932, `700 24px ${SERIF}`, '#ffffff', 'center', 194);
      break;
    }
    case 'graduate-applied-crypto': {
      ctx.fillStyle = '#7a1c1c'; ctx.fillRect(0, 0, 158, h);
      paintBuckramWeave(ctx, bumpCtx, 0, 0, 158, h, 5, 0.032);
      hRule(ctx, bumpCtx, 156, 0, 7, h, '#d4af37', 212);
      hRule(ctx, bumpCtx, 167, 0, 2, h, '#b89228', 186);

      const pcx = 440, gx = 216, gy = 352, gw = 448, gh = 406;
      ctx.strokeStyle = 'rgba(122,28,28,0.38)'; ctx.lineWidth = 2; ctx.strokeRect(194, 48, 486, h - 96);
      stampText(ctx, bumpCtx, 'A Graduate Course in', pcx, 146, `400 42px ${SERIF}`, '#221b18', 'center', 166, 450);
      stampText(ctx, bumpCtx, 'Applied Cryptography', pcx, 206, `700 46px ${SERIF}`, '#221b18', 'center', 170, 456);
      hRule(ctx, bumpCtx, pcx - 160, 252, 320, 3, '#7a1c1c', 176);
      stampText(ctx, bumpCtx, 'Version 0.6', pcx, 286, `italic 600 24px ${SERIF}`, '#7a1c1c', 'center', 164);

      ctx.fillStyle = '#faf8f2'; roundRectPath(ctx, gx, gy, gw, gh, 8); ctx.fill();
      ctx.strokeStyle = '#7a1c1c'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = '#f2ece0';
      roundRectPath(ctx, gx + 24, gy + 56, 116, 232, 8); ctx.fill(); ctx.stroke();
      roundRectPath(ctx, gx + gw - 140, gy + 56, 116, 232, 8); ctx.fill(); ctx.stroke();
      stampText(ctx, null, 'Ch', gx + 82, gy + 104, `700 32px ${SERIF}`, '#7a1c1c');
      stampText(ctx, null, 'b ← {0,1}', gx + 82, gy + 156, `400 17px ${SERIF}`, '#221b18');
      stampText(ctx, null, 'k ← Gen()', gx + 82, gy + 186, `400 17px ${SERIF}`, '#221b18');
      stampText(ctx, null, '𝒜', gx + gw - 82, gy + 108, `italic 700 36px ${SERIF}`, '#7a1c1c');
      stampText(ctx, null, 'PPT', gx + gw - 82, gy + 162, `600 17px ${SANS}`, '#221b18');
      for (const [ay, label, lr] of [[gy + 92, 'pk', true], [gy + 146, 'm₀, m₁ ∈ ℳ', false], [gy + 202, 'c* ← Enc(k, m_b)', true], [gy + 256, 'b̂ ∈ {0, 1}', false]]) {
        const x1 = gx + 148, x2 = gx + gw - 148, tip = lr ? x2 : x1, dir = lr ? -9 : 9;
        ctx.strokeStyle = '#221b18'; ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(x1, ay); ctx.lineTo(x2, ay); ctx.moveTo(tip + dir, ay - 5); ctx.lineTo(tip, ay); ctx.lineTo(tip + dir, ay + 5); ctx.stroke();
        stampText(ctx, null, label, pcx, ay - 14, `italic 17px ${SERIF}`, '#221b18');
      }
      stampText(ctx, null, 'Adv_CPA[𝒜, Π] = | Pr[ b̂ = b ] − 1/2 | ≤ negl(λ)', pcx, gy + gh - 38, `600 18px ${SERIF}`, '#7a1c1c');
      stampText(ctx, bumpCtx, 'Dan Boneh   &   Victor Shoup', pcx, 846, `700 28px ${SERIF}`, '#221b18', 'center', 172, 440);
      stampText(ctx, bumpCtx, 'STANFORD  ·  NYU', pcx, 908, `700 20px ${SANS}`, '#7a1c1c', 'center', 168);
      break;
    }
    case 'security-engineering': {
      ctx.fillStyle = '#1f6e78'; ctx.fillRect(0, 0, w, 560);
      hRule(ctx, bumpCtx, 0, 556, w, 10, '#e09f3e', 202);
      const ny = 290, nodes = [[cx, ny], [cx - 165, ny - 110], [cx + 165, ny - 110], [cx - 205, ny + 65], [cx + 205, ny + 65], [cx - 82, ny - 185], [cx + 82, ny - 185], [cx - 96, ny + 155], [cx + 96, ny + 155], [cx - 72, ny - 32], [cx + 72, ny - 32], [cx, ny + 88]];
      for (const r of [210, 132]) {
        ctx.save(); setDash(ctx, [8, 6]); ctx.strokeStyle = 'rgba(245,247,249,0.25)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, ny, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      ctx.strokeStyle = 'rgba(245,247,249,0.42)'; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        if (Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1]) < 195) { ctx.moveTo(nodes[i][0], nodes[i][1]); ctx.lineTo(nodes[j][0], nodes[j][1]); }
      }
      ctx.stroke();
      nodes.forEach(([nx, nny], idx) => {
        const core = idx === 0 || idx > 8;
        ctx.fillStyle = core ? '#e09f3e' : '#f5f7f9';
        ctx.beginPath(); ctx.arc(nx, nny, core ? 10 : 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1c252c'; ctx.lineWidth = 2.5; ctx.stroke();
        if (bumpCtx) { bumpCtx.fillStyle = gray(198); bumpCtx.beginPath(); ctx.arc(nx, nny, core ? 10 : 6.5, 0, Math.PI * 2); bumpCtx.arc(nx, nny, core ? 10 : 6.5, 0, Math.PI * 2); bumpCtx.fill(); }
      });
      ctx.fillStyle = '#e09f3e'; roundRectPath(ctx, cx - 118, 594, 236, 44, 22); ctx.fill();
      stampText(ctx, null, '3RD EDITION', cx, 616, `800 22px ${SANS}`, '#1c252c');
      stampText(ctx, bumpCtx, 'SECURITY', cx, 696, `800 64px ${SANS}`, '#f5f7f9', 'center', 210, 580);
      stampText(ctx, bumpCtx, 'ENGINEERING', cx, 766, `800 64px ${SANS}`, '#f5f7f9', 'center', 210, 580);
      stampText(ctx, bumpCtx, 'A Guide to Building Dependable Distributed Systems', cx, 824, `500 22px ${SANS}`, '#9ec5cb', 'center', 178, 580);
      stampText(ctx, bumpCtx, 'ROSS ANDERSON', cx, 886, `700 30px ${SANS}`, '#e09f3e', 'center', 198);
      stampText(ctx, bumpCtx, 'WILEY', cx, 954, `800 28px ${SANS}`, '#f5f7f9', 'center', 198);
      break;
    }
    case 'serious-cryptography':
    default: {
      const capH = Math.round(h * 0.13), my = 626;
      ctx.fillStyle = '#f4c430'; ctx.fillRect(0, 0, w, capH);
      for (let y = 12; y < capH - 8; y += 8) { ctx.fillStyle = 'rgba(30,31,34,0.08)'; ctx.fillRect(0, y, w, 2); }
      stampText(ctx, null, 'THE FINEST IN GEEK ENTERTAINMENT™', cx, capH * 0.52, `800 18px ${SANS}`, '#1e1f22');
      hRule(ctx, bumpCtx, 0, capH, w, 6, '#1e1f22', 150);
      stampText(ctx, bumpCtx, 'SERIOUS', cx, 206, `800 72px ${CONDENSED}`, '#f6f4ee', 'center', 210, 580);
      stampText(ctx, bumpCtx, 'CRYPTOGRAPHY', cx, 282, `800 70px ${CONDENSED}`, '#f6f4ee', 'center', 210, 580);

      for (const [t, fill] of [[ctx, '#d93829'], [bumpCtx, gray(178)]]) {
        if (!t) continue;
        t.save(); t.translate(cx, 358); t.rotate(-0.022); t.fillStyle = fill;
        roundRectPath(t, -284, -26, 568, 52, 4); t.fill();
        if (t === ctx) { t.font = `700 20px ${SANS}`; t.fillStyle = '#ffffff'; t.textAlign = 'center'; t.textBaseline = 'middle'; t.fillText('A PRACTICAL INTRODUCTION TO MODERN ENCRYPTION', 0, 1); }
        t.restore();
      }
      for (const [t, fg, bg] of [[ctx, '#f4c430', '#1e1f22'], [bumpCtx, gray(198), gray(128)]]) {
        if (!t) continue;
        t.save(); t.strokeStyle = fg; t.lineWidth = 18; t.beginPath(); t.arc(cx, my - 118, 68, Math.PI, 0); t.stroke();
        [178, 146, 108, 66].forEach((r, idx) => {
          t.strokeStyle = idx % 2 === 0 ? fg : (t === ctx ? '#f6f4ee' : gray(192));
          t.lineWidth = idx === 0 ? 5 : 3; t.beginPath(); t.arc(cx, my, r, 0, Math.PI * 2); t.stroke();
        });
        for (let i = 0; i < 52; i++) {
          const a = (i * Math.PI * 2) / 52, r1 = i % 2 === 0 ? 146 : 162;
          t.strokeStyle = t === ctx ? '#f6f4ee' : gray(188); t.lineWidth = i % 2 === 0 ? 2.2 : 1.2;
          t.beginPath(); t.moveTo(cx + Math.cos(a) * r1, my + Math.sin(a) * r1); t.lineTo(cx + Math.cos(a) * 176, my + Math.sin(a) * 176); t.stroke();
        }
        t.fillStyle = fg; t.beginPath(); t.arc(cx, my - 10, 20, 0, Math.PI * 2);
        t.moveTo(cx - 11, my - 2); t.lineTo(cx - 18, my + 34); t.lineTo(cx + 18, my + 34); t.lineTo(cx + 11, my - 2); t.closePath(); t.fill();
        t.fillStyle = bg; t.beginPath(); t.arc(cx, my - 10, 9, 0, Math.PI * 2); t.fill();
        t.restore();
      }
      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (let i = 0; i < 26; i++) {
        const a = (i * Math.PI * 2) / 26 - Math.PI / 2;
        stampText(ctx, null, alpha[i], cx + Math.cos(a) * 127, my + Math.sin(a) * 127, `700 15px ${SERIF}`, i % 2 === 0 ? '#f4c430' : '#f6f4ee');
      }
      stampText(ctx, bumpCtx, 'JEAN-PHILIPPE AUMASSON', cx, 876, `700 28px ${SANS}`, '#f4c430', 'center', 196);
      drawNoStarchGear(ctx, bumpCtx, cx - 122, 946, 20, '#f6f4ee', '#1e1f22', 194);
      stampText(ctx, bumpCtx, 'NO STARCH PRESS', cx + 18, 946, `800 22px ${SANS}`, '#f6f4ee', 'center', 192);
      break;
    }
  }

  // Spine-edge French-joint hinge groove at x = 34..42 + fore-edge bevel
  const hg = ctx.createLinearGradient(0, 0, 56, 0);
  hg.addColorStop(0.0, 'rgba(0,0,0,0.28)'); hg.addColorStop(0.58, 'rgba(0,0,0,0.06)');
  hg.addColorStop(0.66, 'rgba(0,0,0,0.34)'); hg.addColorStop(0.76, 'rgba(255,255,255,0.10)'); hg.addColorStop(1.0, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = hg; ctx.fillRect(0, 0, 56, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 3; ctx.strokeRect(2, 2, w - 4, h - 4);
  if (bumpCtx) {
    const bg = bumpCtx.createLinearGradient(30, 0, 48, 0);
    bg.addColorStop(0.0, gray(132)); bg.addColorStop(0.45, gray(80)); bg.addColorStop(0.82, gray(148)); bg.addColorStop(1.0, gray(128));
    bumpCtx.fillStyle = bg; bumpCtx.fillRect(30, 0, 18, h);
  }
}
