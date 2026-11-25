/**
 * Bespoke 2-Column Craftsman Library Bookcase & 12 Curated Multi-Part 3D Hardcover Books.
 *
 * Left Bay (`literature`):
 *   1. 《素履之往》 — 木心
 *   2. 《琼美卡随想录》 — 木心
 *   3. 《慢慢走，欣赏啊》 — 朱光潜
 *   4. 《小王子》 — [法] 圣埃克苏佩里
 *   5. 《法律的悖论》 — 罗翔
 *   6. 《活着》 — 余华
 *
 * Right Bay (`tech`):
 *   7. The MoonMath Manual to zk-SNARKs — Mirco Richter et al. (Least Authority)
 *   8. Applied Cryptography — Bruce Schneier
 *   9. Introduction to Linear Algebra — Gilbert Strang
 *  10. A Graduate Course in Applied Cryptography — Dan Boneh & Victor Shoup
 *  11. Security Engineering (3rd Ed.) — Ross Anderson
 *  12. Serious Cryptography — Jean-Philippe Aumasson
 */
import {
  Group,
  Mesh,
  BoxGeometry,
  CylinderGeometry,
  PlaneGeometry,
  TubeGeometry,
  CatmullRomCurve3,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  MeshBasicMaterial,
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
  MathUtils,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  applyTimberGrainUV,
  applyWarmCraftShading,
  createTurnedVesselGeometry,
} from './macbook-studio-effects.mjs';
import {
  LITERATURE_BOOKS,
  paintLiteratureBookSpine,
  paintLiteratureBookCover,
} from './macbook-studio-books-lit.mjs';
import {
  TECH_BOOKS,
  paintTechBookSpine,
  paintTechBookCover,
} from './macbook-studio-books-tech.mjs';

export const CURATED_BOOKS = [...LITERATURE_BOOKS, ...TECH_BOOKS];

const SPINE_DESIGN_W = 384;
const SPINE_DESIGN_H = 1024;
const SPINE_CANVAS_W = 288;
const SPINE_CANVAS_H = 768;
const COVER_DESIGN_W = 720;
const COVER_DESIGN_H = 1024;
const COVER_CANVAS_W = 540;
const COVER_CANVAS_H = 768;

function normalizeBookId(idOrPrefixed) {
  if (!idOrPrefixed || typeof idOrPrefixed !== 'string') return null;
  return idOrPrefixed.startsWith('book:') ? idOrPrefixed.slice(5) : idOrPrefixed;
}

function createCurvedSpineGeometry(thickness, height, crownBulge, segsX = 14, segsY = 6) {
  const geo = new PlaneGeometry(thickness, height, segsX, segsY);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const u = x / Math.max(1e-4, thickness) + 0.5; // 0..1 left-to-right
    // French-joint pinch near edges + smooth convex bookbinder spine arch
    const edgeGroove = Math.exp(-Math.pow((u - 0.07) / 0.045, 2)) + Math.exp(-Math.pow((u - 0.93) / 0.045, 2));
    const z = Math.sin(u * Math.PI) * crownBulge - edgeGroove * (crownBulge * 0.22);
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildPageBlockTextures(track, hasBrowserDom) {
  if (!hasBrowserDom) return { map: null, bumpMap: null };
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bCtx = b.getContext('2d');

  if (ctx && bCtx) {
    ctx.fillStyle = '#fbf8f0';
    ctx.fillRect(0, 0, 256, 256);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 256, 256);

    // Fine layered paper-signature striations
    for (let x = 0; x < 256; x += 2) {
      const shade = 240 + ((x * 17) % 14);
      ctx.fillStyle = `rgb(${shade}, ${shade - 3}, ${shade - 9})`;
      ctx.fillRect(x, 0, 1, 256);

      const bumpVal = x % 4 === 0 ? 148 : 112;
      bCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
      bCtx.fillRect(x, 0, 1, 256);
    }

    // Subtle signature binding shadow bands
    ctx.fillStyle = 'rgba(155, 138, 112, 0.08)';
    for (let s = 16; s < 256; s += 32) {
      ctx.fillRect(s, 0, 2, 256);
    }
  }

  const map = track(new CanvasTexture(c));
  map.colorSpace = SRGBColorSpace;
  map.wrapS = map.wrapT = RepeatWrapping;
  map.repeat.set(3, 1);

  const bumpMap = track(new CanvasTexture(b));
  bumpMap.wrapS = bumpMap.wrapT = RepeatWrapping;
  bumpMap.repeat.set(3, 1);

  return { map, bumpMap };
}

function buildHeadbandTexture(track, hasBrowserDom, colors) {
  if (!hasBrowserDom) return null;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 32;
  const ctx = c.getContext('2d');
  if (ctx) {
    const [cA, cB] = colors || ['#c8a464', '#2b303a'];
    for (let x = 0; x < 128; x += 8) {
      ctx.fillStyle = (x / 8) % 2 === 0 ? cA : cB;
      ctx.fillRect(x, 0, 8, 32);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 24, 128, 8);
  }
  const tex = track(new CanvasTexture(c));
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function normalizeBookConfigMap(bookConfig) {
  const list = bookConfig?.books;
  if (!list) return null;
  if (Array.isArray(list)) {
    const map = new Map();
    for (const item of list) {
      if (item && typeof item.id === 'string') map.set(item.id, item);
    }
    return map;
  }
  if (typeof list === 'object') {
    return new Map(Object.entries(list));
  }
  return null;
}

function resolveConfiguredBooks(bookConfig) {
  const configMap = normalizeBookConfigMap(bookConfig);
  if (!configMap) return CURATED_BOOKS;

  // A list sets which modeled books appear, in the order set in the configuration.
  // A legacy map supplies metadata overrides for the default catalog.
  const catalog = new Map(CURATED_BOOKS.map(book => [book.id, book]));
  const books = Array.isArray(bookConfig.books)
    ? Array.from(configMap.keys(), id => catalog.get(id)).filter(Boolean)
    : CURATED_BOOKS;
  return books.map(book => {
    const ov = configMap.get(book.id);
    if (!ov) return book;
    return {
      ...book,
      title: ov.title ?? book.title,
      subtitle: ov.subtitle ?? book.subtitle,
      author: ov.author ?? book.author,
      publisher: ov.publisher ?? book.publisher,
      year: ov.year ?? book.year,
      url: ov.url ?? book.url,
      badgeEn: ov.badge_en ?? ov.badgeEn ?? book.badgeEn,
      badgeZh: ov.badge_zh ?? ov.badgeZh ?? book.badgeZh,
    };
  });
}

function hydrateBrassNameplateMaterial(mat, track, hasBrowserDom, label) {
  if (!hasBrowserDom || !mat || mat.map) return;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.scale(512 / 768, 64 / 96);
    const grad = ctx.createLinearGradient(0, 0, 768, 96);
    grad.addColorStop(0, '#dfc084');
    grad.addColorStop(0.5, '#c89f58');
    grad.addColorStop(1, '#e5c88e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 96);

    ctx.strokeStyle = 'rgba(52, 36, 14, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 8, 748, 80);

    // Brass mounting rivets on left & right
    ctx.fillStyle = '#8b6830';
    for (const rx of [34, 734]) {
      ctx.beginPath();
      ctx.arc(rx, 48, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#2a1c0b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 34px "Baskerville", "Palatino Linotype", Georgia, serif';
    ctx.fillText(String(label || ''), 384, 50);
  }
  const tex = track(new CanvasTexture(c));
  tex.colorSpace = SRGBColorSpace;
  mat.color.set('#ffffff');
  mat.map = tex;
  mat.needsUpdate = true;
}

export function createStudioBookcaseCollection({
  track = x => x,
  shadow = true,
  hasBrowserDom = typeof document !== 'undefined',
  textures = null,
  bookConfig = null,
  onTextureLoad = () => {},
} = {}) {
  function roundedTimber(w, h, d, r = 0.032, segs = 3) {
    const geo = new RoundedBoxGeometry(w, h, d, segs, Math.min(r, w * 0.45, h * 0.45, d * 0.45));
    return track(applyTimberGrainUV(geo, [w, h, d]));
  }

  const walnutMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#6e4c32',
    map: textures?.wood || null,
    bumpMap: textures?.wood || null,
    bumpScale: 0.006,
    roughness: 0.52,
    metalness: 0.06,
  })), { rimColor: '#ffebc8', rimStrength: 0.14, rimPower: 2.9 });
  const warmOakMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#cfa87c',
    map: textures?.wood || null,
    bumpMap: textures?.wood || null,
    bumpScale: 0.005,
    roughness: 0.58,
    metalness: 0.04,
  })), { rimColor: '#fff1d4', rimStrength: 0.15, rimPower: 2.8 });
  const shiplapBackMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#b89066',
    map: textures?.wood || null,
    bumpMap: textures?.wood || null,
    bumpScale: 0.007,
    roughness: 0.68,
    metalness: 0.03,
  })), { rimColor: '#ffedd0', rimStrength: 0.10, rimPower: 3.0 });
  const brassMat = track(new MeshStandardMaterial({
    color: '#cfa968',
    roughness: 0.25,
    metalness: 0.88,
  }));
  const linenBoxMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#e5ddd0',
    map: textures?.linen || null,
    bumpMap: textures?.linen || null,
    bumpScale: 0.008,
    roughness: 0.90,
  })), { rimColor: '#fff4df', rimStrength: 0.16, rimPower: 2.6 });
  const leatherStrapMat = track(new MeshStandardMaterial({
    color: '#8f4f2d',
    roughness: 0.58,
    metalness: 0.06,
  }));
  const celadonMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#9db5a5',
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
  })), { rimColor: '#e8fff2', rimStrength: 0.18, rimPower: 2.5 });
  const ledStripMat = track(new MeshBasicMaterial({
    color: '#ffe6bd',
  }));

  let pageTextures = null;
  const pageMaterials = [];
  const coverPreviews = new Map();
  const deferredShelfTasks = [];
  let shelfDisposed = false;
  let shelfIdleHandle = 0;
  let shelfIdleUsesCallback = false;

  // ============================================================================
  // 1. TWO-BAY CRAFTSMAN WALNUT & WHITE-OAK LIBRARY BOOKCASE (`studio-bookshelf`)
  // ============================================================================
  const bookcaseGroup = new Group();
  bookcaseGroup.name = 'studio-bookshelf';

  const caseW = 7.64;
  const caseH = 15.25;
  const caseD = 2.76;
  const stileW = 0.26;
  const innerW = caseW - stileW * 2; // 7.12

  // Recessed lower walnut plinth + 4 turned brass leveling feet
  const plinthMesh = new Mesh(roundedTimber(caseW - 0.16, 0.52, caseD - 0.14, 0.03, 2), walnutMat);
  plinthMesh.position.set(0, 0.34, 0);
  plinthMesh.castShadow = shadow;
  plinthMesh.receiveShadow = shadow;
  bookcaseGroup.add(plinthMesh);

  const footGeo = track(new CylinderGeometry(0.10, 0.08, 0.10, 16));
  for (const [fx, fz] of [
    [-caseW / 2 + 0.38, -caseD / 2 + 0.32],
    [caseW / 2 - 0.38, -caseD / 2 + 0.32],
    [-caseW / 2 + 0.38, caseD / 2 - 0.32],
    [caseW / 2 - 0.38, caseD / 2 - 0.32],
  ]) {
    const foot = new Mesh(footGeo, brassMat);
    foot.position.set(fx, 0.05, fz);
    bookcaseGroup.add(foot);
  }

  // Fluted Solid Walnut Left & Right Outer Stiles
  const stileGeo = roundedTimber(stileW, caseH - 0.36, caseD, 0.04, 3);
  for (const sx of [-caseW / 2 + stileW / 2, caseW / 2 - stileW / 2]) {
    const stile = new Mesh(stileGeo, walnutMat);
    stile.position.set(sx, (caseH - 0.36) / 2 + 0.18, 0);
    stile.castShadow = shadow;
    stile.receiveShadow = shadow;
    bookcaseGroup.add(stile);
  }

  // Molded Architectural Crown Cornice
  const corniceLower = new Mesh(roundedTimber(caseW + 0.16, 0.22, caseD + 0.14, 0.03, 2), walnutMat);
  corniceLower.position.set(0, caseH - 0.22, 0.04);
  corniceLower.castShadow = shadow;
  bookcaseGroup.add(corniceLower);

  const corniceTop = new Mesh(roundedTimber(caseW + 0.32, 0.20, caseD + 0.26, 0.03, 2), walnutMat);
  corniceTop.position.set(0, caseH - 0.04, 0.08);
  corniceTop.castShadow = shadow;
  bookcaseGroup.add(corniceTop);

  // Warm Shiplap Oak Rear Panel + Vertical V-Groove Battens
  const backPanel = new Mesh(track(new BoxGeometry(caseW - 0.24, caseH - 0.65, 0.10)), shiplapBackMat);
  backPanel.position.set(0, caseH / 2 + 0.05, -caseD / 2 + 0.08);
  backPanel.receiveShadow = shadow;
  bookcaseGroup.add(backPanel);

  const seamStripGeo = track(new BoxGeometry(0.03, caseH - 0.72, 0.02));
  for (let bx = -3.0; bx <= 3.0; bx += 0.75) {
    const batten = new Mesh(seamStripGeo, walnutMat);
    batten.position.set(bx, caseH / 2 + 0.05, -caseD / 2 + 0.14);
    bookcaseGroup.add(batten);
  }

  // Five Horizontal Solid-Oak Shelf Tiers (`tierIndex = 2` at y = 7.42 is the Eye-Level Curated Book Tier!)
  const shelfThick = 0.22;
  const shelfGeo = roundedTimber(innerW + 0.04, shelfThick, caseD - 0.14, 0.028, 3);
  const fasciaGeo = roundedTimber(innerW + 0.04, 0.25, 0.09, 0.02, 2);
  const tierHeights = [0.68, 4.04, 7.42, 10.98, 14.18];

  for (const ty of tierHeights) {
    const shelf = new Mesh(shelfGeo, warmOakMat);
    shelf.position.set(0, ty, 0.02);
    shelf.castShadow = shadow;
    shelf.receiveShadow = shadow;
    bookcaseGroup.add(shelf);

    const fascia = new Mesh(fasciaGeo, walnutMat);
    fascia.position.set(0, ty - 0.01, caseD / 2 - 0.03);
    bookcaseGroup.add(fascia);
  }

  // Central Walnut Bay Divider splitting Tier 2 (Eye-Level Curated Shelf) & Tier 1 into Left & Right Columns
  const galleryShelfTopY = tierHeights[2] + shelfThick / 2; // 7.53
  const galleryCeilingY = tierHeights[3] - shelfThick / 2;  // 10.87
  const galleryClearH = galleryCeilingY - galleryShelfTopY; // 3.34

  const centerDivider = new Mesh(roundedTimber(0.22, galleryClearH + 0.04, caseD - 0.20, 0.028, 2), walnutMat);
  centerDivider.position.set(0, galleryShelfTopY + galleryClearH / 2, 0.01);
  centerDivider.castShadow = shadow;
  centerDivider.receiveShadow = shadow;
  bookcaseGroup.add(centerDivider);

  const lowerDividerH = (tierHeights[2] - shelfThick / 2) - (tierHeights[1] + shelfThick / 2);
  const lowerDivider = new Mesh(roundedTimber(0.20, lowerDividerH + 0.04, caseD - 0.24, 0.024, 2), walnutMat);
  lowerDivider.position.set(0, tierHeights[1] + shelfThick / 2 + lowerDividerH / 2, 0.0);
  lowerDivider.castShadow = shadow;
  bookcaseGroup.add(lowerDivider);

  // Recessed Warm Under-Shelf Gallery LED Light Bars above Both Columns
  for (const bayX of [-1.78, 1.78]) {
    const ledBar = new Mesh(track(new BoxGeometry(3.05, 0.032, 0.07)), ledStripMat);
    ledBar.position.set(bayX, galleryCeilingY - 0.018, 0.86);
    bookcaseGroup.add(ledBar);
  }

  // Engraved Brushed-Brass Column Nameplates (`Literature` & `Research`)
  const leftPlaqueLabel = bookConfig?.left_plaque ?? bookConfig?.leftPlaque ?? 'Literature';
  const rightPlaqueLabel = bookConfig?.right_plaque ?? bookConfig?.rightPlaque ?? 'Research';
  const litPlateMat = track(new MeshStandardMaterial({ color: '#cfa968', roughness: 0.30, metalness: 0.82 }));
  const techPlateMat = track(new MeshStandardMaterial({ color: '#cfa968', roughness: 0.30, metalness: 0.82 }));
  if (hasBrowserDom) {
    deferredShelfTasks.push(() => {
      hydrateBrassNameplateMaterial(litPlateMat, track, hasBrowserDom, leftPlaqueLabel);
      hydrateBrassNameplateMaterial(techPlateMat, track, hasBrowserDom, rightPlaqueLabel);
      pageTextures = buildPageBlockTextures(track, hasBrowserDom);
      for (const pm of pageMaterials) {
        pm.map = pageTextures.map;
        pm.bumpMap = pageTextures.bumpMap;
        pm.needsUpdate = true;
      }
    });
  }
  const plateGeo = track(new RoundedBoxGeometry(1.72, 0.21, 0.028, 2, 0.008));

  const litPlate = new Mesh(plateGeo, litPlateMat);
  litPlate.position.set(-1.78, tierHeights[2] - 0.01, caseD / 2 + 0.022);
  bookcaseGroup.add(litPlate);

  const techPlate = new Mesh(plateGeo, techPlateMat);
  techPlate.position.set(1.78, tierHeights[2] - 0.01, caseD / 2 + 0.022);
  bookcaseGroup.add(techPlate);

  const bookcaseHitMeshes = [
    plinthMesh,
    corniceLower,
    corniceTop,
    backPanel,
    centerDivider,
    lowerDivider,
    litPlate,
    techPlate,
  ];

  // ============================================================================
  // 2. TWELVE MULTI-PART 3D HARDCOVER BOOKS WITH BESPOKE COVERS & SPINES
  // ============================================================================
  function buildSingle3DBook(book, paintSpineFn, paintCoverFn) {
    const { thickness, height, depth } = book.dimensions;
    const bnd = book.binding;
    const boardThick = 0.022;
    const crownBulge = Math.min(0.036, thickness * 0.11);

    const group = new Group();
    group.name = `studio-book-${book.id}`;

    // Start with solid cloth/leather binding colors for zero-cost first frame;
    // spine typography hydrates in idle slices and front cover art paints lazily on hover/select!
    const spineMat = track(new MeshStandardMaterial({
      color: bnd.spineColor,
      bumpMap: textures?.linen || null,
      bumpScale: 0.003,
      roughness: bnd.roughness,
      metalness: bnd.metalness,
    }));

    const frontCoverArtMat = track(new MeshStandardMaterial({
      color: bnd.coverColor,
      bumpMap: textures?.linen || null,
      bumpScale: 0.003,
      roughness: bnd.roughness,
      metalness: bnd.metalness,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }));

    const frontBoardMat = track(new MeshStandardMaterial({
      color: bnd.coverColor,
      bumpMap: textures?.linen || null,
      bumpScale: 0.003,
      roughness: bnd.roughness,
      metalness: bnd.metalness,
    }));

    const backBoardMat = track(new MeshStandardMaterial({
      color: bnd.backColor,
      bumpMap: textures?.linen || null,
      bumpScale: 0.003,
      roughness: bnd.roughness,
      metalness: bnd.metalness,
    }));

    const pageMat = track(new MeshStandardMaterial({
      color: bnd.pageTint || '#f6f2e8',
      map: pageTextures ? pageTextures.map : null,
      bumpMap: pageTextures ? pageTextures.bumpMap : null,
      bumpScale: 0.004,
      roughness: 0.88,
      metalness: 0.0,
    }));
    pageMaterials.push(pageMat);

    const headbandMat = track(new MeshStandardMaterial({
      color: bnd.headbandColors?.[0] || '#c8a464',
      roughness: 0.82,
    }));

    let spineHydrated = false;
    let coverHydrated = false;

    function ensureSpine() {
      if (spineHydrated || shelfDisposed || !hasBrowserDom) return false;
      spineHydrated = true;
      const sCanvas = document.createElement('canvas');
      sCanvas.width = SPINE_CANVAS_W;
      sCanvas.height = SPINE_CANVAS_H;
      const sCtx = sCanvas.getContext('2d');

      const sbCanvas = document.createElement('canvas');
      sbCanvas.width = SPINE_CANVAS_W;
      sbCanvas.height = SPINE_CANVAS_H;
      const sbCtx = sbCanvas.getContext('2d');
      if (sbCtx) {
        sbCtx.fillStyle = '#808080';
        sbCtx.fillRect(0, 0, SPINE_CANVAS_W, SPINE_CANVAS_H);
        sbCtx.save();
        sbCtx.scale(SPINE_CANVAS_W / SPINE_DESIGN_W, SPINE_CANVAS_H / SPINE_DESIGN_H);
      }
      if (sCtx) {
        sCtx.save();
        sCtx.scale(SPINE_CANVAS_W / SPINE_DESIGN_W, SPINE_CANVAS_H / SPINE_DESIGN_H);
        paintSpineFn(sCtx, sbCtx, book, SPINE_DESIGN_W, SPINE_DESIGN_H);
        sCtx.restore();
      }
      if (sbCtx) sbCtx.restore();

      const spineMap = track(new CanvasTexture(sCanvas));
      spineMap.colorSpace = SRGBColorSpace;
      spineMap.anisotropy = 4;
      const spineBump = track(new CanvasTexture(sbCanvas));
      spineMat.color.set('#ffffff');
      spineMat.map = spineMap;
      spineMat.bumpMap = spineBump;
      spineMat.bumpScale = 0.0055;
      spineMat.needsUpdate = true;

      const headbandTex = buildHeadbandTexture(track, hasBrowserDom, bnd.headbandColors);
      if (headbandTex) {
        headbandMat.color.set('#ffffff');
        headbandMat.map = headbandTex;
        headbandMat.needsUpdate = true;
      }
      return true;
    }

    function ensureCover(notify = true) {
      if (coverHydrated || shelfDisposed || !hasBrowserDom) return false;
      coverHydrated = true;
      ensureSpine();

      const cCanvas = document.createElement('canvas');
      cCanvas.width = COVER_CANVAS_W;
      cCanvas.height = COVER_CANVAS_H;
      const cCtx = cCanvas.getContext('2d');

      const cbCanvas = document.createElement('canvas');
      cbCanvas.width = COVER_CANVAS_W;
      cbCanvas.height = COVER_CANVAS_H;
      const cbCtx = cbCanvas.getContext('2d');
      if (cbCtx) {
        cbCtx.fillStyle = '#808080';
        cbCtx.fillRect(0, 0, COVER_CANVAS_W, COVER_CANVAS_H);
        cbCtx.save();
        cbCtx.scale(COVER_CANVAS_W / COVER_DESIGN_W, COVER_CANVAS_H / COVER_DESIGN_H);
      }
      if (cCtx) {
        cCtx.save();
        cCtx.scale(COVER_CANVAS_W / COVER_DESIGN_W, COVER_CANVAS_H / COVER_DESIGN_H);
        paintCoverFn(cCtx, cbCtx, book, COVER_DESIGN_W, COVER_DESIGN_H);
        cCtx.restore();
      }
      if (cbCtx) cbCtx.restore();

      const coverMap = track(new CanvasTexture(cCanvas));
      coverMap.colorSpace = SRGBColorSpace;
      coverMap.anisotropy = 4;
      const coverBump = track(new CanvasTexture(cbCanvas));
      frontCoverArtMat.color.set('#ffffff');
      frontCoverArtMat.map = coverMap;
      frontCoverArtMat.bumpMap = coverBump;
      frontCoverArtMat.bumpScale = 0.0048;
      frontCoverArtMat.needsUpdate = true;

      coverPreviews.set(book.id, { image: cCanvas, dataUrl: '' });
      if (notify) onTextureLoad();
      return true;
    }

    if (hasBrowserDom) {
      deferredShelfTasks.push(ensureSpine);
    }

    const pivot = new Group();
    pivot.position.set(0, height / 2, 0);
    group.add(pivot);

    // 1. Curved Convex Spine Shell (+Z)
    const spineGeo = track(createCurvedSpineGeometry(thickness, height, crownBulge));
    const spineMesh = new Mesh(spineGeo, spineMat);
    spineMesh.position.set(0, 0, depth / 2 - 0.004);
    spineMesh.castShadow = shadow;
    spineMesh.receiveShadow = shadow;
    pivot.add(spineMesh);

    // Optional physical 3D raised hub bands along the spine (e.g., Boneh & Shoup quarter-cloth tome)
    if (bnd.raisedBands && bnd.raisedBands > 0) {
      const bandCurvePts = [];
      for (let i = 0; i <= 8; i += 1) {
        const u = i / 8;
        const bx = (u - 0.5) * (thickness * 0.96);
        const bz = Math.sin(u * Math.PI) * crownBulge + 0.009;
        bandCurvePts.push(new Vector3(bx, 0, bz));
      }
      const bandGeo = track(new TubeGeometry(new CatmullRomCurve3(bandCurvePts), 12, 0.011, 7, false));
      const bandFractions = [0.17, 0.39, 0.61, 0.83].slice(0, bnd.raisedBands);
      for (const frac of bandFractions) {
        const bandMesh = new Mesh(bandGeo, backBoardMat.color ? spineMat : brassMat);
        bandMesh.position.set(0, height * (frac - 0.5), depth / 2 - 0.004);
        pivot.add(bandMesh);
      }
    }

    // 2. Overhanging Hardcover Front Board (+X) & Back Board (-X)
    const boardGeo = track(new RoundedBoxGeometry(boardThick, height, depth, 2, 0.006));
    const frontBoard = new Mesh(boardGeo, frontBoardMat);
    frontBoard.position.set(thickness / 2 - boardThick / 2, 0, 0);
    frontBoard.castShadow = shadow;
    frontBoard.receiveShadow = shadow;
    pivot.add(frontBoard);

    const backBoard = new Mesh(boardGeo, backBoardMat);
    backBoard.position.set(-thickness / 2 + boardThick / 2, 0, 0);
    backBoard.castShadow = shadow;
    backBoard.receiveShadow = shadow;
    pivot.add(backBoard);

    // High-DPI Front Cover Artwork Plane (+X outer face: u=0 at +Z spine hinge, u=1 at -Z fore-edge)
    const frontCoverPlane = new Mesh(
      track(new PlaneGeometry(depth - 0.010, height - 0.010)),
      frontCoverArtMat
    );
    frontCoverPlane.rotation.y = Math.PI / 2;
    frontCoverPlane.position.set(thickness / 2 + 0.0008, 0, 0);
    frontCoverPlane.castShadow = false;
    frontCoverPlane.receiveShadow = shadow;
    pivot.add(frontCoverPlane);

    // 3. Recessed Striated Paper Text-Block (`书芯`)
    const blockW = Math.max(0.05, thickness - boardThick * 2 - 0.004);
    const blockH = height - 0.068;
    const blockD = depth - 0.058;
    const pageBlock = new Mesh(track(new BoxGeometry(blockW, blockH, blockD)), pageMat);
    pageBlock.position.set(0, 0, 0.016);
    pageBlock.castShadow = shadow;
    pageBlock.receiveShadow = shadow;
    pivot.add(pageBlock);

    // 4. Woven Silk Headbands (`堵头布`) at Head & Tail of Spine Arch
    const hbGeo = track(new CylinderGeometry(0.016, 0.016, blockW * 0.94, 10));
    hbGeo.rotateZ(Math.PI / 2);
    for (const hy of [0.036, height - 0.036]) {
      const hb = new Mesh(hbGeo, headbandMat);
      hb.position.set(0, hy - height / 2, depth / 2 - 0.014);
      pivot.add(hb);
    }

    const hitMeshes = [spineMesh, frontBoard, backBoard, frontCoverPlane, pageBlock];
    return { group, pivot, hitMeshes, ensureSpine, ensureCover };
  }

  // Place the books and their supporting bookend inside a bay.
  const runtimeBooks = [];
  const interactiveItems = [];

  function populateBookBay({ books, paintSpineFn, paintCoverFn, startX, shelfY }) {
    if (books.length === 0) return;
    let cursorX = startX;
    // Align all spines along a neat front gallery plane (`frontSpineZ = +1.08`),
    // computing each book's center Z from its real trim depth (`restZ = frontSpineZ - depth / 2`)!
    const frontSpineZ = 1.08;

    books.forEach((book, idx) => {
      const { thickness, depth } = book.dimensions;
      const cx = cursorX + thickness / 2;
      const restZ = frontSpineZ - depth / 2;
      const built = buildSingle3DBook(book, paintSpineFn, paintCoverFn);
      const restRotZ = ((idx % 3) - 1) * 0.004;

      built.group.position.set(cx, shelfY, restZ);
      built.group.rotation.z = restRotZ;
      bookcaseGroup.add(built.group);

      const entry = {
        ...book,
        index: runtimeBooks.length,
        group: built.group,
        pivot: built.pivot,
        hitMeshes: built.hitMeshes,
        ensureSpine: built.ensureSpine,
        ensureCover: built.ensureCover,
        restX: cx,
        restY: shelfY,
        restZ,
        restRotZ,
        curPull: 0,
        curSelect: 0,
      };
      runtimeBooks.push(entry);
      interactiveItems.push({
        id: `book:${book.id}`,
        targets: built.hitMeshes,
        recursive: false,
      });

      cursorX += thickness + 0.016;
    });

    // Sculpted L-Shaped Brushed-Brass & Walnut Bookend supporting the right end of the column
    const bookendGroup = new Group();
    bookendGroup.name = 'studio-bookend';
    bookendGroup.position.set(cursorX + 0.06, shelfY, 0.22);
    const beVertical = new Mesh(track(new RoundedBoxGeometry(0.05, 1.36, 1.18, 2, 0.014)), brassMat);
    beVertical.position.set(-0.03, 0.68, 0);
    beVertical.castShadow = shadow;
    bookendGroup.add(beVertical);

    const beBase = new Mesh(track(new RoundedBoxGeometry(0.32, 0.042, 1.18, 2, 0.012)), brassMat);
    beBase.position.set(0.11, 0.021, 0);
    bookendGroup.add(beBase);

    const beWalnutBlock = new Mesh(roundedTimber(0.20, 0.84, 0.92, 0.028, 2), walnutMat);
    beWalnutBlock.position.set(0.10, 0.44, 0);
    beWalnutBlock.castShadow = shadow;
    bookendGroup.add(beWalnutBlock);

    bookcaseGroup.add(bookendGroup);
  }

  const resolvedBooks = resolveConfiguredBooks(bookConfig);

  // Literature occupies the left bay, technical books occupy the right bay.
  populateBookBay({
    books: resolvedBooks.filter(book => book.column === 'literature'),
    paintSpineFn: paintLiteratureBookSpine,
    paintCoverFn: paintLiteratureBookCover,
    startX: -3.40,
    shelfY: galleryShelfTopY,
  });

  populateBookBay({
    books: resolvedBooks.filter(book => book.column === 'tech'),
    paintSpineFn: paintTechBookSpine,
    paintCoverFn: paintTechBookCover,
    startX: 0.24,
    shelfY: galleryShelfTopY,
  });

  // Register bookcase structural frame after individual books so distant clicks glide to Bookshelf view
  interactiveItems.push({
    id: 'bookcase',
    targets: bookcaseHitMeshes,
    recursive: false,
  });

  // ============================================================================
  // 3. MINIMALIST QUIET ACCENTS ON UPPER & BASE TIERS (Clean Uncluttered Shelves)
  // ============================================================================
  // Tier 3 (`y = 11.09`): Single understated Song Celadon Mallet Vase with open breathing room
  const tier3Y = tierHeights[3] + shelfThick / 2;
  const celadonVaseGeo = createTurnedVesselGeometry(track, [
    [0, 0],
    [0.34, 0],
    [0.38, 0.05],
    [0.52, 0.42],
    [0.54, 0.88],
    [0.44, 1.12],
    [0.19, 1.24],
    [0.16, 1.78],
    [0.24, 1.92],
    [0.27, 1.96],
    [0.22, 1.96],
    [0.13, 1.78],
    [0, 1.18],
  ], 40);
  const celadonVase = new Mesh(celadonVaseGeo, celadonMat);
  celadonVase.position.set(2.12, tier3Y, 0.16);
  celadonVase.castShadow = shadow;
  celadonVase.receiveShadow = shadow;
  bookcaseGroup.add(celadonVase);

  // Tier 0 (`y = 0.79`): Single clean low linen archival box (Tier 1 stays open and serene)
  const tier0Y = tierHeights[0] + shelfThick / 2;
  {
    const bx = -1.85;
    const bw = 2.35;
    const bh = 1.48;
    const box = new Mesh(track(new RoundedBoxGeometry(bw, bh, 1.90, 3, 0.05)), linenBoxMat);
    box.position.set(bx, tier0Y + bh / 2, 0.08);
    box.castShadow = shadow;
    box.receiveShadow = shadow;
    bookcaseGroup.add(box);

    const lid = new Mesh(track(new RoundedBoxGeometry(bw + 0.06, 0.20, 1.96, 2, 0.04)), linenBoxMat);
    lid.position.set(bx, tier0Y + bh - 0.08, 0.08);
    bookcaseGroup.add(lid);

    const pull = new Mesh(track(new RoundedBoxGeometry(0.38, 0.12, 0.05, 2, 0.02)), leatherStrapMat);
    pull.position.set(bx, tier0Y + bh * 0.52, 1.05);
    bookcaseGroup.add(pull);
  }

  // ============================================================================
  // 4. HOVER / SELECT ANIMATION, 3D TURNTABLE INSPECTION & CAMERA POSE HELPERS
  // ============================================================================
  const bookById = new Map(runtimeBooks.map(b => [b.id, b]));
  let hoveredBookId = null;
  let selectedBookId = null;
  let goalInspectYaw = 0;
  let goalInspectPitch = 0;
  let curInspectYaw = 0;
  let curInspectPitch = 0;

  function cancelShelfIdle() {
    if (!shelfIdleHandle) return;
    if (shelfIdleUsesCallback && typeof cancelIdleCallback === 'function') cancelIdleCallback(shelfIdleHandle);
    else clearTimeout(shelfIdleHandle);
    shelfIdleHandle = 0;
  }

  function scheduleNextShelfChunk(delayMs = 48) {
    if (shelfDisposed || !deferredShelfTasks.length || shelfIdleHandle) return;
    if (typeof requestIdleCallback === 'function') {
      shelfIdleUsesCallback = true;
      shelfIdleHandle = requestIdleCallback(deadline => {
        shelfIdleHandle = 0;
        if (shelfDisposed) return;
        let ran = 0;
        while (deferredShelfTasks.length && (ran === 0 || (deadline.timeRemaining?.() ?? 0) > 5) && ran < 2) {
          const fn = deferredShelfTasks.shift();
          fn?.();
          ran += 1;
        }
        if (ran > 0) onTextureLoad();
        if (deferredShelfTasks.length) scheduleNextShelfChunk(32);
      }, { timeout: 600 });
    } else {
      shelfIdleUsesCallback = false;
      shelfIdleHandle = setTimeout(() => {
        shelfIdleHandle = 0;
        if (shelfDisposed) return;
        let ran = 0;
        while (deferredShelfTasks.length && ran < 2) {
          const fn = deferredShelfTasks.shift();
          fn?.();
          ran += 1;
        }
        if (ran > 0) onTextureLoad();
        if (deferredShelfTasks.length) scheduleNextShelfChunk(24);
      }, delayMs);
    }
  }

  function flushShelfTextures() {
    if (shelfDisposed || !deferredShelfTasks.length) return;
    cancelShelfIdle();
    while (deferredShelfTasks.length) {
      const fn = deferredShelfTasks.shift();
      fn?.();
    }
    onTextureLoad();
  }

  if (hasBrowserDom && deferredShelfTasks.length) {
    scheduleNextShelfChunk(60);
  }

  track({
    dispose() {
      shelfDisposed = true;
      deferredShelfTasks.length = 0;
      cancelShelfIdle();
    },
  });

  function getBookById(idOrPrefixed) {
    const clean = normalizeBookId(idOrPrefixed);
    return clean ? bookById.get(clean) || null : null;
  }

  function getCoverPreviewDataUrl(idOrPrefixed) {
    const clean = normalizeBookId(idOrPrefixed);
    const entry = clean ? bookById.get(clean) : null;
    entry?.ensureCover?.(false);
    const preview = coverPreviews.get(clean);
    if (!preview) return '';
    if (preview.dataUrl) return preview.dataUrl;
    try {
      // Encode the inspector thumbnail only when the cover is opened.
      const thumb = document.createElement('canvas');
      thumb.width = 360;
      thumb.height = 512;
      const context = thumb.getContext('2d');
      if (context) {
        context.drawImage(preview.image, 0, 0, thumb.width, thumb.height);
        preview.dataUrl = thumb.toDataURL('image/jpeg', 0.90);
      }
    } catch (_) { /* The 3D book still has its cover texture. */ }
    return preview.dataUrl;
  }

  function setHoveredBook(idOrNull) {
    const next = normalizeBookId(idOrNull);
    if (next) {
      bookById.get(next)?.ensureCover?.(true);
    }
    hoveredBookId = next;
  }

  function resetSelectedBookInspect() {
    goalInspectYaw = 0;
    goalInspectPitch = 0;
  }

  function setSelectedBook(idOrNull) {
    const next = normalizeBookId(idOrNull);
    if (next) {
      bookById.get(next)?.ensureCover?.(true);
    }
    if (next !== selectedBookId) {
      resetSelectedBookInspect();
    }
    selectedBookId = next;
  }

  function rotateSelectedBook(deltaYaw = 0, deltaPitch = 0) {
    if (!selectedBookId) return false;
    goalInspectYaw = MathUtils.clamp(goalInspectYaw + deltaYaw, -1.45, 1.15);
    goalInspectPitch = MathUtils.clamp(goalInspectPitch + deltaPitch, -0.38, 0.38);
    return true;
  }

  function getAdjacentBook(stepDir = 1) {
    if (!runtimeBooks.length) return null;
    const curIdx = selectedBookId
      ? runtimeBooks.findIndex(b => b.id === selectedBookId)
      : -1;
    const base = curIdx >= 0 ? curIdx : (stepDir >= 0 ? -1 : 0);
    const nextIdx = (base + stepDir + runtimeBooks.length) % runtimeBooks.length;
    return runtimeBooks[nextIdx] || null;
  }

  function getBookcaseFocusPose() {
    bookcaseGroup.updateWorldMatrix(true, false);
    const localTarget = new Vector3(0, galleryShelfTopY + 1.14, 0.35);
    const localCam = new Vector3(0, galleryShelfTopY + 1.24, 7.85);
    return {
      target: localTarget.applyMatrix4(bookcaseGroup.matrixWorld).toArray(),
      position: localCam.applyMatrix4(bookcaseGroup.matrixWorld).toArray(),
    };
  }

  function getBookFocusPose(idOrPrefixed) {
    const entry = getBookById(idOrPrefixed);
    if (!entry) return getBookcaseFocusPose();
    bookcaseGroup.updateWorldMatrix(true, false);
    const midY = entry.restY + entry.dimensions.height * 0.50 + 0.08;
    const showcaseZ = entry.restZ + entry.dimensions.depth + 0.26;
    const camDist = Math.max(4.55, entry.dimensions.height * 2.12);
    // Offset target +X so the full pulled-out 3D book sits framed head-to-tail left of the reading card,
    // while keeping camera & target comfortably clear of the East wall (`x = 16.0`).
    const targetX = Math.min(entry.restX + 0.48, 3.32);
    const camX = Math.min(entry.restX + 0.68, 3.48);
    const localTarget = new Vector3(targetX, midY, showcaseZ);
    const localCam = new Vector3(camX, midY + 0.12, showcaseZ + camDist);
    return {
      target: localTarget.applyMatrix4(bookcaseGroup.matrixWorld).toArray(),
      position: localCam.applyMatrix4(bookcaseGroup.matrixWorld).toArray(),
    };
  }

  function setAtmosphere({ evening = false } = {}) {
    ledStripMat.color.set(evening ? '#ffdca3' : '#fff0d4');
  }

  function update({ dt = 1 / 60 } = {}) {
    const stepK = Math.min(1, dt * 10.5);
    curInspectYaw += (goalInspectYaw - curInspectYaw) * Math.min(1, dt * 14);
    curInspectPitch += (goalInspectPitch - curInspectPitch) * Math.min(1, dt * 14);
    let moving = false;

    for (const entry of runtimeBooks) {
      const isSel = selectedBookId === entry.id;
      const goalSelect = isSel ? 1 : 0;
      const goalHover = hoveredBookId === entry.id && goalSelect === 0 ? 1 : 0;

      entry.curSelect += (goalSelect - entry.curSelect) * stepK;
      entry.curPull += (goalHover - entry.curPull) * stepK;

      if (Math.abs(goalSelect - entry.curSelect) < 0.0005) entry.curSelect = goalSelect;
      if (Math.abs(goalHover - entry.curPull) < 0.0005) entry.curPull = goalHover;

      // Two-phase collision-free pull-out:
      // Phase 1 slides straight out along +Z by `depth + 0.14` (100% clear of adjacent spines) BEFORE Phase 2 rotates!
      const pullOutPhase = MathUtils.smoothstep(entry.curSelect, 0.0, 0.46);
      const showcasePhase = MathUtils.smoothstep(entry.curSelect, 0.48, 1.0);
      const clearPullDist = entry.dimensions.depth + 0.14;

      const zOffset = entry.curPull * (1 - pullOutPhase) * 0.22 + pullOutPhase * clearPullDist + showcasePhase * 0.14;
      const yOffset = entry.curPull * (1 - pullOutPhase) * 0.02 + showcasePhase * 0.11;
      const xOffset = showcasePhase * 0.06;

      const extraYaw = isSel ? curInspectYaw * showcasePhase : 0;
      const extraPitch = isSel ? curInspectPitch * showcasePhase : 0;
      const hoverYaw = entry.curPull * (1 - pullOutPhase) * 0.03;
      const x = entry.restX + xOffset;
      const y = entry.restY + yOffset;
      const z = entry.restZ + zOffset;
      const yaw = -(goalSelect > 0 ? 0 : hoverYaw) - showcasePhase * 0.64 + extraYaw;
      const roll = entry.restRotZ * (1 - pullOutPhase);
      const pitch = -showcasePhase * 0.045 + extraPitch;
      const { position, rotation } = entry.group;
      if (position.x === x && position.y === y && position.z === z &&
          rotation.x === 0 && rotation.y === yaw && rotation.z === roll && entry.pivot.rotation.x === pitch) continue;
      position.set(x, y, z);
      rotation.set(0, yaw, roll);
      entry.pivot.rotation.x = pitch;
      moving = true;
    }
    return moving;
  }

  return {
    bookcaseGroup,
    books: runtimeBooks,
    interactiveItems,
    flushShelfTextures,
    getBookById,
    getAdjacentBook,
    getCoverPreviewDataUrl,
    setHoveredBook,
    setSelectedBook,
    rotateSelectedBook,
    resetSelectedBookInspect,
    getSelectedBookId: () => selectedBookId,
    getBookcaseFocusPose,
    getBookFocusPose,
    setAtmosphere,
    update,
  };
}
