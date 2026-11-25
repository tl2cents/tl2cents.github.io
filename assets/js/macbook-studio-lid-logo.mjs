/**
 * Precision CNC Micro-Milled & Laser-Etched Anodized Aluminum Outer Lid Inlay
 * (`Tang` in EN / `唐` in ZH) for Tanglee's 3D Studio Laptop.
 *
 * Industrial Surface Philosophy:
 * - Zero dark opaque shields, stickers, or bulky protruding badges.
 * - Matches the surrounding silver-mist anodized lid (`#dfe3e8`, roughness 0.26, metalness 0.84)
 *   seamlessly across all boundaries (neutral lid RGB preserved even at alpha = 0 texels to prevent
 *   bilinear/mipmap dark fringing, feathered smoothly to alpha = 0 inside the plane perimeter).
 * - Synchronized 1024x1024 procedural PBR maps (`map` in sRGB, linear `bumpMap` heightfield,
 *   and linear `roughnessMap` micro-bead-blasted satin cavities vs diamond-turned specular fillets)
 *   so studio sunlight and 360° orbit reflections glide organically across the embedded metal.
 */
import {
  Group,
  Mesh,
  PlaneGeometry,
  MeshStandardMaterial,
  CanvasTexture,
  SRGBColorSpace,
  ClampToEdgeWrapping,
  LinearFilter,
  LinearMipmapLinearFilter,
} from 'three';

const DESIGN_SIZE = 1024;
const DESIGN_HALF = DESIGN_SIZE * 0.5;
const TEX_SIZE = 512;
const HALF_SIZE = TEX_SIZE * 0.5;
const TEX_SCALE = TEX_SIZE / DESIGN_SIZE;
const INV_TEX_SCALE = DESIGN_SIZE / TEX_SIZE;

// Exact sRGB components of `aluminumBodyMat` (`#cfd5de`) for zero-seam blending
const BASE_R = 0xcf; // 207
const BASE_G = 0xd5; // 213
const BASE_B = 0xde; // 222
const BASE_ROUGHNESS_BYTE = 71; // 71 / 255 ≈ 0.2784 (matches aluminumBodyMat roughness: 0.28)

function clampByte(v) {
  return v <= 0 ? 0 : v >= 255 ? 255 : (v + 0.5) | 0;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Parametric rounded-squircle (superellipse) arc echoing the rounded rectangular laptop lid.
 */
function traceSuperellipseArc(ctx, cx, cy, rx, ry, exponent, startDeg, endDeg, steps = 48) {
  const p = 2 / exponent;
  const sRad = (startDeg * Math.PI) / 180;
  const eRad = (endDeg * Math.PI) / 180;
  ctx.beginPath();
  for (let i = 0; i <= steps; i += 1) {
    const t = sRad + ((eRad - sRad) * i) / steps;
    const ct = Math.cos(t);
    const st = Math.sin(t);
    const x = cx + Math.sign(ct) * Math.pow(Math.abs(ct), p) * rx;
    const y = cy + Math.sign(st) * Math.pow(Math.abs(st), p) * ry;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
}

function traceRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

/**
 * Draws the precision-machined surrounding astrolabe / horizon micro-grooves onto `gCtx`
 * (recessed CNC cavities) and diamond-turned specular fillets onto `fCtx`.
 */
function drawEmbeddedChassisArchitecture(gCtx, fCtx, cx, cy) {
  gCtx.save();
  fCtx.save();
  gCtx.lineCap = 'round';
  gCtx.lineJoin = 'round';
  fCtx.lineCap = 'round';
  fCtx.lineJoin = 'round';

  // 1. Outer interrupted superellipse micro-channel (echoing the aluminum slab silhouette)
  const sqRx = 218;
  const sqRy = 208;
  const sqExp = 4.2;
  gCtx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
  gCtx.lineWidth = 2.9;
  for (const [a0, a1] of [
    [11.5, 78.5],
    [101.5, 168.5],
    [191.5, 258.5],
    [281.5, 348.5],
  ]) {
    traceSuperellipseArc(gCtx, cx, cy, sqRx, sqRy, sqExp, a0, a1, 52);
    gCtx.stroke();
  }

  // Subtle corner fillet echo arcs at 45° / 135° / 225° / 315°
  gCtx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  gCtx.lineWidth = 1.65;
  for (const diag of [45, 135, 225, 315]) {
    traceSuperellipseArc(gCtx, cx, cy, sqRx + 11, sqRy + 11, sqExp, diag - 14, diag + 14, 24);
    gCtx.stroke();
  }

  // 2. Inner interrupted astrolabe hairline ring (8 balanced octant arcs)
  const innerR = 174;
  gCtx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  gCtx.lineWidth = 2.1;
  for (const [a0, a1] of [
    [10, 40.5],
    [49.5, 80],
    [100, 130.5],
    [139.5, 170],
    [190, 220.5],
    [229.5, 260],
    [280, 310.5],
    [319.5, 350],
  ]) {
    gCtx.beginPath();
    gCtx.arc(cx, cy, innerR, (a0 * Math.PI) / 180, (a1 * Math.PI) / 180);
    gCtx.stroke();
  }

  // Diagonal 45° micro-index pits between octant arcs
  gCtx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  for (const diag of [45, 135, 225, 315]) {
    const rad = (diag * Math.PI) / 180;
    gCtx.beginPath();
    gCtx.arc(cx + Math.cos(rad) * innerR, cy + Math.sin(rad) * innerR, 2.1, 0, Math.PI * 2);
    gCtx.fill();
  }

  // 3. Polar vernier degree micro-graduations (North & South 56° sectors)
  for (const poleDeg of [-90, 90]) {
    for (let offset = -28; offset <= 28; offset += 4) {
      const absOff = Math.abs(offset);
      if (absOff <= 6) continue;
      const isMajor = absOff === 12 || absOff === 24;
      const r0 = isMajor ? 183.5 : 186.0;
      const r1 = isMajor ? 196.0 : 193.0;
      const rad = ((poleDeg + offset) * Math.PI) / 180;
      gCtx.strokeStyle = isMajor ? 'rgba(255, 255, 255, 0.66)' : 'rgba(255, 255, 255, 0.44)';
      gCtx.lineWidth = isMajor ? 1.65 : 1.25;
      gCtx.beginPath();
      gCtx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
      gCtx.lineTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
      gCtx.stroke();
    }
  }

  // 4. Four cardinal compass micro-notches (N, S, E, W precision CNC fiducials)
  for (const vDir of [-1, 1]) {
    const ny = cy + vDir * sqRy;
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.86)';
    gCtx.lineWidth = 1.95;
    gCtx.beginPath();
    gCtx.moveTo(cx, ny - 10.5);
    gCtx.lineTo(cx + 3.9, ny);
    gCtx.lineTo(cx, ny + 10.5);
    gCtx.lineTo(cx - 3.9, ny);
    gCtx.closePath();
    gCtx.stroke();

    // Fine inward meridian index tick
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.60)';
    gCtx.lineWidth = 1.5;
    gCtx.beginPath();
    gCtx.moveTo(cx, cy + vDir * 174);
    gCtx.lineTo(cx, cy + vDir * 187);
    gCtx.stroke();

    // Diamond-turned center specular facet
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    fCtx.beginPath();
    fCtx.arc(cx, ny, 2.0, 0, Math.PI * 2);
    fCtx.fill();
  }

  // 5. Horizontal chassis datum extensions & tangential relief arcs (East & West)
  for (const hDir of [-1, 1]) {
    const wx = cx + hDir * sqRx;

    // Cardinal E/W horizontal diamond fiducial
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.84)';
    gCtx.lineWidth = 1.95;
    gCtx.beginPath();
    gCtx.moveTo(wx - 10.5, cy);
    gCtx.lineTo(wx, cy - 3.7);
    gCtx.lineTo(wx + 10.5, cy);
    gCtx.lineTo(wx, cy + 3.7);
    gCtx.closePath();
    gCtx.stroke();

    fCtx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    fCtx.beginPath();
    fCtx.arc(wx, cy, 1.95, 0, Math.PI * 2);
    fCtx.fill();

    // Inner equatorial hairline index tick
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
    gCtx.lineWidth = 1.5;
    gCtx.beginPath();
    gCtx.moveTo(cx + hDir * 174, cy);
    gCtx.lineTo(cx + hDir * 187, cy);
    gCtx.stroke();

    // Primary outboard CNC datum line (segment 1)
    const seg1Grad = gCtx.createLinearGradient(cx + hDir * 236, cy, cx + hDir * 304, cy);
    seg1Grad.addColorStop(0, 'rgba(255, 255, 255, 0.76)');
    seg1Grad.addColorStop(1, 'rgba(255, 255, 255, 0.56)');
    gCtx.strokeStyle = seg1Grad;
    gCtx.lineWidth = 2.15;
    gCtx.beginPath();
    gCtx.moveTo(cx + hDir * 236, cy);
    gCtx.lineTo(cx + hDir * 304, cy);
    gCtx.stroke();

    // Vernier micro-crosshairs along segment 1
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.46)';
    gCtx.lineWidth = 1.35;
    for (const tickX of [262, 286]) {
      gCtx.beginPath();
      gCtx.moveTo(cx + hDir * tickX, cy - 4.6);
      gCtx.lineTo(cx + hDir * tickX, cy + 4.6);
      gCtx.stroke();
    }

    // Recessed micro-alignment collar & bead-blasted pit at x = ±316
    const nodeX = cx + hDir * 316;
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.56)';
    gCtx.lineWidth = 1.5;
    gCtx.beginPath();
    gCtx.arc(nodeX, cy, 5.8, 0, Math.PI * 2);
    gCtx.stroke();

    gCtx.fillStyle = 'rgba(255, 255, 255, 0.80)';
    gCtx.beginPath();
    gCtx.arc(nodeX, cy, 2.2, 0, Math.PI * 2);
    gCtx.fill();

    // Feathered horizon whisper extension (segment 2: fades seamlessly into bare lid)
    const tailGrad = gCtx.createLinearGradient(cx + hDir * 328, cy, cx + hDir * 454, cy);
    tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0.54)');
    tailGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.24)');
    tailGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    gCtx.strokeStyle = tailGrad;
    gCtx.lineWidth = 1.65;
    gCtx.beginPath();
    gCtx.moveTo(cx + hDir * 328, cy);
    gCtx.lineTo(cx + hDir * 454, cy);
    gCtx.stroke();

    // Tangential Leica / aerospace structural relief arc cradling the outer squircle
    const arcCenterX = cx + hDir * 470;
    const arcRadius = 238;
    const baseAngle = hDir > 0 ? Math.PI : 0;
    const arcSpan = (16.0 * Math.PI) / 180;
    const arcGrad = gCtx.createLinearGradient(cx + hDir * 232, cy - 70, cx + hDir * 232, cy + 70);
    arcGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    arcGrad.addColorStop(0.28, 'rgba(255, 255, 255, 0.44)');
    arcGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.18)');
    arcGrad.addColorStop(0.72, 'rgba(255, 255, 255, 0.44)');
    arcGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    gCtx.strokeStyle = arcGrad;
    gCtx.lineWidth = 1.65;
    gCtx.beginPath();
    gCtx.arc(arcCenterX, cy, arcRadius, baseAngle - arcSpan, baseAngle + arcSpan);
    gCtx.stroke();
  }

  fCtx.restore();
  gCtx.restore();
}

/**
 * Draws the centerpiece flush-inlaid typography (`Tang` in EN / `唐` in ZH)
 * inside a precision-machined recessed relief moat.
 */
function drawCenterpieceMark(gCtx, iCtx, fCtx, lang, cx, cy) {
  gCtx.save();
  iCtx.save();
  fCtx.save();

  if (lang === 'zh') {
    const fontSpec = '500 158px "Songti SC", "STSong", "STKaiti", "Noto Serif CJK SC", serif';
    iCtx.font = fontSpec;
    gCtx.font = fontSpec;
    iCtx.textAlign = 'center';
    gCtx.textAlign = 'center';
    iCtx.textBaseline = 'alphabetic';
    gCtx.textBaseline = 'alphabetic';

    const m = iCtx.measureText('唐');
    const ascent = m.actualBoundingBoxAscent || 122;
    const descent = m.actualBoundingBoxDescent || 26;
    const glyphX = cx - 5;
    const glyphY = cy - 2 + (ascent - descent) * 0.5;

    // CNC relief pocket perimeter around glyph strokes
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
    gCtx.lineJoin = 'round';
    gCtx.lineCap = 'round';
    gCtx.lineWidth = 5.2;
    gCtx.strokeText('唐', glyphX, glyphY);

    // Flush-inlaid satin-anodized metal stroke core (with 0.9px optical Songti hairline reinforcement for mipmap parity)
    iCtx.fillStyle = '#ffffff';
    iCtx.strokeStyle = '#ffffff';
    iCtx.lineJoin = 'round';
    iCtx.lineWidth = 0.95;
    iCtx.fillText('唐', glyphX, glyphY);
    iCtx.strokeText('唐', glyphX, glyphY);

    // Subtle lower architectural balance hairlines inside inner ring
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.50)';
    gCtx.lineWidth = 1.5;
    for (const side of [-1, 1]) {
      gCtx.beginPath();
      gCtx.moveTo(cx + side * 11, cy + 104);
      gCtx.lineTo(cx + side * 44, cy + 104);
      gCtx.stroke();
    }
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    fCtx.beginPath();
    fCtx.moveTo(cx, cy + 100.8);
    fCtx.lineTo(cx + 3.2, cy + 104);
    fCtx.lineTo(cx, cy + 107.2);
    fCtx.lineTo(cx - 3.2, cy + 104);
    fCtx.closePath();
    fCtx.fill();

    // Tone-on-tone debossed metallic hallmark seal (NO red paint — pure etched silver!)
    const sealSize = 30;
    const sx = cx + 82;
    const sy = cy + 46;
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.74)';
    gCtx.lineWidth = 1.75;
    traceRoundedRect(gCtx, sx, sy, sealSize, sealSize, 5.2);
    gCtx.stroke();

    // Crisp geometric zhuanshu (seal-script) hairline hallmark inside the recessed square
    const scx = sx + sealSize * 0.5;
    const scy = sy + sealSize * 0.5;
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
    gCtx.lineWidth = 1.4;
    gCtx.lineCap = 'square';
    gCtx.beginPath();
    gCtx.moveTo(scx, scy - 8.5);
    gCtx.lineTo(scx, scy + 8.5);
    gCtx.moveTo(scx - 7.5, scy - 5.2);
    gCtx.lineTo(scx + 7.5, scy - 5.2);
    gCtx.moveTo(scx - 6.2, scy);
    gCtx.lineTo(scx + 6.2, scy);
    gCtx.moveTo(scx - 5.8, scy + 4.8);
    gCtx.lineTo(scx + 5.8, scy + 4.8);
    gCtx.moveTo(scx - 5.8, scy + 4.8);
    gCtx.lineTo(scx - 5.8, scy + 8.5);
    gCtx.moveTo(scx + 5.8, scy + 4.8);
    gCtx.lineTo(scx + 5.8, scy + 8.5);
    gCtx.stroke();
  } else {
    // Refined upright editorial serif `Tang` with bespoke optical kerning
    const fontSpec =
      '500 124px "Sitka Text", "Didot", "Bodoni 72", "Iowan Old Style", "Palatino", Georgia, serif';
    iCtx.font = fontSpec;
    gCtx.font = fontSpec;
    iCtx.textAlign = 'left';
    gCtx.textAlign = 'left';
    iCtx.textBaseline = 'alphabetic';
    gCtx.textBaseline = 'alphabetic';

    const chars = ['T', 'a', 'n', 'g'];
    const kern = [-3.2, 4.6, 4.2, 0];
    const widths = chars.map(ch => iCtx.measureText(ch).width);
    const totalW =
      widths.reduce((acc, w) => acc + w, 0) + kern.slice(0, 3).reduce((acc, k) => acc + k, 0);

    const tMetrics = iCtx.measureText('T');
    const gMetrics = iCtx.measureText('g');
    const capAscent = tMetrics.actualBoundingBoxAscent || 86;
    const gDescent = gMetrics.actualBoundingBoxDescent || 27;
    const baselineY = cy + capAscent * 0.34 - gDescent * 0.08;
    let cursorX = cx - totalW * 0.5;

    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    gCtx.lineJoin = 'round';
    gCtx.lineCap = 'round';
    gCtx.lineWidth = 4.4;
    iCtx.fillStyle = '#ffffff';

    for (let i = 0; i < chars.length; i += 1) {
      gCtx.strokeText(chars[i], cursorX, baselineY);
      iCtx.fillText(chars[i], cursorX, baselineY);
      cursorX += widths[i] + kern[i];
    }

    // Delicate architectural baseline rule & central diamond finial safely below `g` descender
    const ruleY = Math.max(cy + 92, baselineY + gDescent + 24);
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
    gCtx.lineWidth = 1.5;
    for (const side of [-1, 1]) {
      gCtx.beginPath();
      gCtx.moveTo(cx + side * 10, ruleY);
      gCtx.lineTo(cx + side * 46, ruleY);
      gCtx.stroke();
    }
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    fCtx.beginPath();
    fCtx.moveTo(cx, ruleY - 3.2);
    fCtx.lineTo(cx + 3.2, ruleY);
    fCtx.lineTo(cx, ruleY + 3.2);
    fCtx.lineTo(cx - 3.2, ruleY);
    fCtx.closePath();
    fCtx.fill();

    // Whisper zenith micro-chevron above capital `T`
    const zenithY = cy - 98;
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.44)';
    gCtx.lineWidth = 1.45;
    gCtx.beginPath();
    gCtx.moveTo(cx - 16, zenithY + 3.0);
    gCtx.lineTo(cx, zenithY - 1.8);
    gCtx.lineTo(cx + 16, zenithY + 3.0);
    gCtx.stroke();
  }

  fCtx.restore();
  iCtx.restore();
  gCtx.restore();
}

/**
 * Fast separable 5-tap smoothing `[1, 2, 2, 2, 1] / 8` on a `Float32Array` channel
 * to produce browser-independent 45° diamond-chamfer bevel ramps.
 */
function blurChannel5Tap(src, tmp, dst, size) {
  for (let y = 0; y < size; y += 1) {
    const row = y * size;
    for (let x = 0; x < size; x += 1) {
      const xm2 = x > 1 ? x - 2 : 0;
      const xm1 = x > 0 ? x - 1 : 0;
      const xp1 = x < size - 1 ? x + 1 : size - 1;
      const xp2 = x < size - 2 ? x + 2 : size - 1;
      tmp[row + x] =
        (src[row + xm2] +
          2 * src[row + xm1] +
          2 * src[row + x] +
          2 * src[row + xp1] +
          src[row + xp2]) *
        0.125;
    }
  }
  for (let y = 0; y < size; y += 1) {
    const ym2 = (y > 1 ? y - 2 : 0) * size;
    const ym1 = (y > 0 ? y - 1 : 0) * size;
    const y0 = y * size;
    const yp1 = (y < size - 1 ? y + 1 : size - 1) * size;
    const yp2 = (y < size - 2 ? y + 2 : size - 1) * size;
    for (let x = 0; x < size; x += 1) {
      dst[y0 + x] =
        (tmp[ym2 + x] + 2 * tmp[ym1 + x] + 2 * tmp[y0 + x] + 2 * tmp[yp1 + x] + tmp[yp2 + x]) *
        0.125;
    }
  }
}

function configureTexture(tex, isSrgb) {
  tex.wrapS = ClampToEdgeWrapping;
  tex.wrapT = ClampToEdgeWrapping;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  tex.anisotropy = 8;
  if (isSrgb) {
    tex.colorSpace = SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Synthesizes synchronized 1024x1024 `map` (sRGB), `bumpMap` (linear), and `roughnessMap` (linear)
 * CanvasTextures for `'en'` or `'zh'`.
 */
function buildEmbeddedPbrTextureSet(lang, track) {
  const grooveCanvas = document.createElement('canvas');
  grooveCanvas.width = TEX_SIZE;
  grooveCanvas.height = TEX_SIZE;
  const gCtx = grooveCanvas.getContext('2d', { willReadFrequently: true });

  const inlayCanvas = document.createElement('canvas');
  inlayCanvas.width = TEX_SIZE;
  inlayCanvas.height = TEX_SIZE;
  const iCtx = inlayCanvas.getContext('2d', { willReadFrequently: true });

  const fiducialCanvas = document.createElement('canvas');
  fiducialCanvas.width = TEX_SIZE;
  fiducialCanvas.height = TEX_SIZE;
  const fCtx = fiducialCanvas.getContext('2d', { willReadFrequently: true });

  if (!gCtx || !iCtx || !fCtx) return null;

  gCtx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
  iCtx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
  fCtx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);

  gCtx.save();
  iCtx.save();
  fCtx.save();
  gCtx.scale(TEX_SCALE, TEX_SCALE);
  iCtx.scale(TEX_SCALE, TEX_SCALE);
  fCtx.scale(TEX_SCALE, TEX_SCALE);
  drawEmbeddedChassisArchitecture(gCtx, fCtx, DESIGN_HALF, DESIGN_HALF);
  drawCenterpieceMark(gCtx, iCtx, fCtx, lang, DESIGN_HALF, DESIGN_HALF);
  fCtx.restore();
  iCtx.restore();
  gCtx.restore();

  const gRawBytes = gCtx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;
  const iRawBytes = iCtx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;
  const fRawBytes = fCtx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;

  const pixelCount = TEX_SIZE * TEX_SIZE;
  const gRaw = new Float32Array(pixelCount);
  const iRaw = new Float32Array(pixelCount);
  const gSoft = new Float32Array(pixelCount);
  const iSoft = new Float32Array(pixelCount);
  const scratch = new Float32Array(pixelCount);
  const heightField = new Float32Array(pixelCount);

  for (let idx = 0; idx < pixelCount; idx += 1) {
    const p = idx * 4;
    const iVal = Math.min(1, (iRawBytes[p + 3] + fRawBytes[p + 3]) / 255);
    // Subtract inlaid core from groove mask so glyph interiors are flush metal while perimeters stay recessed
    const gVal = Math.max(0, gRawBytes[p + 3] / 255 - iVal * 0.90);
    gRaw[idx] = gVal;
    iRaw[idx] = iVal;
  }

  blurChannel5Tap(gRaw, scratch, gSoft, TEX_SIZE);
  blurChannel5Tap(iRaw, scratch, iSoft, TEX_SIZE);

  // Build continuous CNC heightfield:
  // - Neutral lid level = 128
  // - Debossed CNC grooves & relief moats = 55..95
  // - Chamfered flush-inlaid `Tang` / `唐` strokes = 168..214
  for (let y = 0; y < TEX_SIZE; y += 1) {
    const dy = (y - HALF_SIZE) * INV_TEX_SCALE;
    const row = y * TEX_SIZE;
    for (let x = 0; x < TEX_SIZE; x += 1) {
      const dx = (x - HALF_SIZE) * INV_TEX_SCALE;
      const idx = row + x;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Gentle concave anodized micro-dish inside astrolabe ring
      const dish = (1 - smoothstep(140, 232, dist)) * 3.8;

      const grooveProfile = gRaw[idx] * 0.62 + gSoft[idx] * 0.38;
      const inlayProfile = iRaw[idx] * 0.56 + iSoft[idx] * 0.44;
      const reliefMoat = Math.max(0, iSoft[idx] - iRaw[idx] * 0.84) * 0.65;

      const h =
        128 -
        dish -
        Math.min(1, grooveProfile + reliefMoat) * 72 +
        inlayProfile * 85;

      heightField[idx] = Math.max(55, Math.min(215, h));
    }
  }

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = TEX_SIZE;
  albedoCanvas.height = TEX_SIZE;
  const aCtx = albedoCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = TEX_SIZE;
  bumpCanvas.height = TEX_SIZE;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = TEX_SIZE;
  roughCanvas.height = TEX_SIZE;
  const rCtx = roughCanvas.getContext('2d');

  if (!aCtx || !bCtx || !rCtx) return null;

  const albedoImg = aCtx.createImageData(TEX_SIZE, TEX_SIZE);
  const bumpImg = bCtx.createImageData(TEX_SIZE, TEX_SIZE);
  const roughImg = rCtx.createImageData(TEX_SIZE, TEX_SIZE);
  const aData = albedoImg.data;
  const bData = bumpImg.data;
  const rData = roughImg.data;

  for (let y = 0; y < TEX_SIZE; y += 1) {
    const dy = (y - HALF_SIZE) * INV_TEX_SCALE;
    const ym1 = y > 0 ? y - 1 : 0;
    const yp1 = y < TEX_SIZE - 1 ? y + 1 : TEX_SIZE - 1;
    const row = y * TEX_SIZE;
    const vNorm = dy / 180;

    for (let x = 0; x < TEX_SIZE; x += 1) {
      const dx = (x - HALF_SIZE) * INV_TEX_SCALE;
      const xm1 = x > 0 ? x - 1 : 0;
      const xp1 = x < TEX_SIZE - 1 ? x + 1 : TEX_SIZE - 1;
      const idx = row + x;
      const p = idx * 4;

      const dist = Math.sqrt(dx * dx + dy * dy);
      // Zero-rectangle outer boundary feather (strictly 0 by r = 486px, inside 512px edge)
      const edgeMask = 1 - smoothstep(408, 486, dist);

      const h = heightField[idx];
      const dhLight =
        heightField[yp1 * TEX_SIZE + xp1] - heightField[ym1 * TEX_SIZE + xm1];
      const gx = heightField[row + xp1] - heightField[row + xm1];
      const gy = heightField[yp1 * TEX_SIZE + x] - heightField[ym1 * TEX_SIZE + x];
      const slopeMag = Math.min(1, ( Math.sqrt(gx * gx + gy * gy) * INV_TEX_SCALE ) / 36);

      const gCov = Math.min(1, gRaw[idx] * 0.72 + gSoft[idx] * 0.56);
      const iCov = iRaw[idx];
      const fCov = fRawBytes[p + 3] / 255;
      const featurePresence = Math.min(
        1,
        Math.max(gCov * 1.12, iSoft[idx] * 1.2, iCov, slopeMag)
      );

      // Deterministic fine anodized micro-crystal grain (±1.4 intensity in bead-blasted zones)
      const hash = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      const grain = (hash - Math.floor(hash) - 0.5) * 2.6 * Math.max(gCov, iCov * 0.5);

      // Start at exact `#cfd5de` (207, 213, 222) aluminum lid base RGB
      let r = BASE_R;
      let g = BASE_G;
      let b = BASE_B;

      // 1. Cool titanium-pewter recessed CNC micro-groove tone (~16% delta from `#cfd5de`)
      if (gCov > 0.001) {
        r -= gCov * 34.0 - grain;
        g -= gCov * 32.0 - grain;
        b -= gCov * 27.0 - grain;
      }

      // 2. Satin anodized titanium inlay face on `Tang` (~21% tone-on-tone contrast so `Tang`
      //    is clearly legible at a glance while staying 100% embedded in brushed metal)
      if (iCov > 0.001) {
        const lappedGrad = Math.sin(vNorm * 1.6) * 3.8;
        r -= iCov * (44.0 + lappedGrad) - fCov * 26.0 - grain;
        g -= iCov * (42.0 + lappedGrad) - fCov * 25.5 - grain;
        b -= iCov * (37.0 + lappedGrad) - fCov * 23.5 - grain;
      }

      // 3. Dual-bevel micro-chamfer lighting:
      //    - Crisp top-inner recessed shadow toward `rgba(102, 112, 128, 0.38)`
      //    - Crisp bottom-edge diamond-chamfer specular catchlight toward `rgba(255, 255, 255, 0.62)`
      if (dhLight < 0) {
        const sh = Math.min(0.38, (-dhLight / 42) * 0.38);
        r += (102 - r) * sh;
        g += (112 - g) * sh;
        b += (128 - b) * sh;
      } else if (dhLight > 0) {
        const hi = Math.min(0.62, (dhLight / 38) * 0.62);
        r += (255 - r) * hi;
        g += (255 - g) * hi;
        b += (255 - b) * hi;
      }

      // Keep RGB anchored cleanly around `#dfe3e8` even when alpha -> 0 (zero dark mipmap fringes!)
      aData[p] = clampByte(BASE_R + (r - BASE_R) * edgeMask);
      aData[p + 1] = clampByte(BASE_G + (g - BASE_G) * edgeMask);
      aData[p + 2] = clampByte(BASE_B + (b - BASE_B) * edgeMask);

      // Feathered alpha: full presence on etched/inlaid strokes & chamfers, whisper dish aura inside ring,
      // strictly 0 at perimeter so ZERO square boundary ever exists.
      const dishAura = (1 - smoothstep(155, 245, dist)) * 0.16;
      const rawAlpha = Math.min(1, featurePresence * 0.98 + dishAura) * edgeMask;
      aData[p + 3] = clampByte(rawAlpha * 255);

      // Bump heightfield (neutral 128 at perimeter)
      const hMasked = 128 + (h - 128) * edgeMask;
      const bVal = clampByte(hMasked);
      bData[p] = bVal;
      bData[p + 1] = bVal;
      bData[p + 2] = bVal;
      bData[p + 3] = 255;

      // Roughness micro-surface contrast:
      // - Untouched lid: 66/255 (~0.26)
      // - Micro-bead-blasted recessed cavities: ~152/255 (~0.60 matte satin frost)
      // - Satin-etched glyph interior (anti-glare metallic sheen) + mirror-diamond-turned bevel lips (~40/255)
      let roughByte =
        BASE_ROUGHNESS_BYTE +
        gCov * 86 +
        iCov * 28 -
        fCov * 34 -
        slopeMag * 42;
      roughByte = Math.max(38, Math.min(156, roughByte));
      const rVal = clampByte(BASE_ROUGHNESS_BYTE + (roughByte - BASE_ROUGHNESS_BYTE) * edgeMask);
      rData[p] = rVal;
      rData[p + 1] = rVal;
      rData[p + 2] = rVal;
      rData[p + 3] = 255;
    }
  }

  aCtx.putImageData(albedoImg, 0, 0);
  bCtx.putImageData(bumpImg, 0, 0);
  rCtx.putImageData(roughImg, 0, 0);

  return {
    map: configureTexture(track(new CanvasTexture(albedoCanvas)), true),
    bumpMap: configureTexture(track(new CanvasTexture(bumpCanvas)), false),
    roughnessMap: configureTexture(track(new CanvasTexture(roughCanvas)), false),
  };
}

/**
 * Creates the flush-embedded outer aluminum lid emblem (`Tang` / `唐`) and surrounding
 * precision-etched astrolabe/horizon chassis inlays.
 */
export function createEmbeddedLidLogo({
  track = x => x,
  hasBrowserDom = typeof document !== 'undefined',
  initialLanguage = 'en',
  initialLidOpen = true,
  lidCenterY = 1.02,
  lidThick = 0.022,
  // Note: `lidShell` in `macbook-studio-model.mjs` sits at `z = -lidThick - 0.002` with
  // `ExtrudeGeometry` `bevelThickness: 0.004`, putting its actual aluminum face at
  // `z = -lidThick - 0.006`. Using `-lidThick - 0.0063` places the plane 0.0003 units (0.3mm)
  // paper-flush outside the outer bevel face so it is never occluded inside `lidShell`.
  lidOuterOffset = 0.0063,
  onTextureLoad = () => {},
} = {}) {
  let currentLanguage = initialLanguage === 'zh' ? 'zh' : 'en';
  let hydrated = false;
  let canceled = false;
  let idleHandle = 0;
  let idleUsesCallback = false;

  const lidEmblemGroup = new Group();
  lidEmblemGroup.name = 'studio-lid-emblem';
  lidEmblemGroup.position.set(0, lidCenterY, -lidThick - lidOuterOffset);

  const lidCrestFaceMat = track(
    new MeshStandardMaterial({
      color: '#cfd5de',
      roughness: 0.28,
      metalness: 0.80,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    })
  );

  const lidCrestFace = new Mesh(track(new PlaneGeometry(1.18, 1.18)), lidCrestFaceMat);
  lidCrestFace.name = 'studio-lid-crest-face';
  // Rx(π) flips plane normal to -Z_local so closed lid (+90° Rx) faces +Y_world upright & un-mirrored,
  // and open lid with emblem Rz(π) faces rear viewer (-Z_world) upright & un-mirrored.
  lidCrestFace.rotation.x = Math.PI;
  lidCrestFace.position.z = 0;
  lidCrestFace.receiveShadow = true;
  // Hide the unhydrated decal in browsers while the lid is open so it never renders an untextured quad.
  lidCrestFace.visible = !hasBrowserDom;
  lidEmblemGroup.add(lidCrestFace);

  function cancelPendingHydrate() {
    if (!idleHandle) return;
    if (idleUsesCallback && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleHandle);
    else clearTimeout(idleHandle);
    idleHandle = 0;
  }

  function ensureMaps(notify = true) {
    if (hydrated || canceled || !hasBrowserDom) return;
    hydrated = true;
    cancelPendingHydrate();
    const maps = buildEmbeddedPbrTextureSet('en', track);
    if (!maps) return;
    lidCrestFaceMat.color.set('#ffffff');
    lidCrestFaceMat.map = maps.map;
    lidCrestFaceMat.bumpMap = maps.bumpMap;
    lidCrestFaceMat.roughnessMap = maps.roughnessMap;
    lidCrestFaceMat.roughness = 1.0;
    lidCrestFaceMat.needsUpdate = true;
    lidCrestFace.visible = true;
    if (notify) onTextureLoad();
  }

  if (hasBrowserDom) {
    if (!initialLidOpen) {
      ensureMaps(false);
    } else if (typeof requestIdleCallback === 'function') {
      idleUsesCallback = true;
      idleHandle = requestIdleCallback(() => ensureMaps(true), { timeout: 900 });
    } else {
      idleHandle = setTimeout(() => ensureMaps(true), 180);
    }
  }

  track({
    dispose() {
      canceled = true;
      cancelPendingHydrate();
    },
  });

  function setLanguage(nextLang) {
    currentLanguage = nextLang === 'zh' ? 'zh' : 'en';
  }

  function getLanguage() {
    return currentLanguage;
  }

  return {
    lidEmblemGroup,
    lidCrestFace,
    hitMeshes: [lidCrestFace],
    ensureMaps,
    setLanguage,
    getLanguage,
  };
}
