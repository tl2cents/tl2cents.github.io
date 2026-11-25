/**
 * Procedural 3D minimalist flat-slab anodized aluminum studio laptop
 * inside a complete, warm sunlit personal study room — featuring Maxime Heckel–inspired
 * volumetric sunbeams, optical crystal prism +
 * chromatic dispersion caustics, rising GLSL tea steam, procedural PBR timber/felt/linen
 * textures, organic sculpted desk companions and landscape photography, with a Three.js NoBlending alpha-0
 * depth-buffered cutout plane for hybrid WebGL + CSS3D live desktop projection.
 */
import {
  Group,
  Mesh,
  Object3D,
  Shape,
  Path,
  ShapeGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  ExtrudeGeometry,
  BoxGeometry,
  CylinderGeometry,
  PlaneGeometry,
  CircleGeometry,
  SphereGeometry,
  TubeGeometry,
  CatmullRomCurve3,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  MeshBasicMaterial,
  PointLight,
  SpotLight,
  ShaderChunk,
  ShaderMaterial,
  TextureLoader,
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
  NoBlending,
  BackSide,
  FrontSide,
  DoubleSide,
  Color,
  MathUtils,
  Matrix4,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  SCREEN_WORLD_WIDTH,
  SCREEN_WORLD_HEIGHT,
} from './macbook-studio-math.mjs';
import {
  createStudioProceduralTextures,
  applyTimberGrainUV,
  applyWarmCraftShading,
  createTurnedVesselGeometry,
  createContactShadowFactory,
  createVolumetricSunbeams,
  createSculptedBankersLamp,
  createPhotorealisticRubiksCube,
  createSoftCushionGeometry,
  createThrowPillowGeometry,
  createErgonomicChair,
  createLinenCurtainPanel,
  installStudioFilmGrain,
} from './macbook-studio-effects.mjs';
import { createEmbeddedLidLogo } from './macbook-studio-lid-logo.mjs';
import { createStudioBookcaseCollection } from './macbook-studio-books.mjs';

function resolveStudioAssetUrl(relativePath) {
  if (typeof document !== 'undefined') {
    const iconLink = document.querySelector('link[rel="icon"]')?.getAttribute('href') || '';
    const marker = '/assets/images/retro-icon.svg';
    const idx = iconLink.indexOf(marker);
    if (idx >= 0) {
      return iconLink.slice(0, idx) + relativePath;
    }
  }
  return relativePath;
}

function createRoundedSlabShape(width, height, radius) {
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  const shape = new Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createTopNotchShape(width, height, bottomRadius) {
  const hw = width / 2;
  const r = Math.min(bottomRadius, hw, height);
  const shape = new Shape();
  shape.moveTo(-hw, height / 2);
  shape.lineTo(hw, height / 2);
  shape.lineTo(hw, -height / 2 + r);
  shape.quadraticCurveTo(hw, -height / 2, hw - r, -height / 2);
  shape.lineTo(-hw + r, -height / 2);
  shape.quadraticCurveTo(-hw, -height / 2, -hw, -height / 2 + r);
  shape.closePath();
  return shape;
}

export function createMacbookStudio({
  shadow = true,
  initialLanguage = 'en',
  initialLidOpen = true,
  bookConfig = null,
  onTextureLoad = () => {},
} = {}) {
  installStudioFilmGrain(0.024);
  const disposables = new Set();
  let disposed = false;
  const track = resource => {
    if (resource && typeof resource.dispose === 'function') disposables.add(resource);
    return resource;
  };

  const root = new Group();
  root.name = 'studio-root';

  const hasBrowserDom = typeof document !== 'undefined' && typeof Image !== 'undefined';
  const textureLoader = hasBrowserDom ? new TextureLoader() : null;

  function createPhotoMaterial(relativePath, fallbackHex = '#d8d0c4', { defer = false } = {}) {
    const mat = track(new MeshStandardMaterial({
      color: !defer && hasBrowserDom ? '#ffffff' : fallbackHex,
      roughness: 0.58,
      metalness: 0.02,
    }));
    let requested = false;
    function loadPhoto() {
      if (requested || disposed || !textureLoader) return;
      requested = true;
      const tex = track(textureLoader.load(
        resolveStudioAssetUrl(relativePath),
        loaded => {
          if (disposed) return;
          loaded.colorSpace = SRGBColorSpace;
          mat.color.set('#ffffff');
          mat.map = loaded;
          mat.needsUpdate = true;
          onTextureLoad();
        }
      ));
      tex.colorSpace = SRGBColorSpace;
      if (!defer) mat.map = tex;
    }
    if (!defer) loadPhoto();
    mat.userData.loadPhoto = loadPhoto;
    return mat;
  }

  // Procedural PBR Micro-Textures & Contact AO Decal Factory
  const textures = createStudioProceduralTextures(track);
  const addContactShadow = createContactShadowFactory(track, textures.contactShadow);

  const floorWoodTex = track(textures.wood.clone());
  floorWoodTex.wrapS = floorWoodTex.wrapT = RepeatWrapping;
  floorWoodTex.repeat.set(7, 7);
  floorWoodTex.needsUpdate = true;

  function roundedTimberBox(w, h, d, r = 0.036, segs = 3) {
    const geo = new RoundedBoxGeometry(w, h, d, segs, Math.min(r, w * 0.45, h * 0.45, d * 0.45));
    return track(applyTimberGrainUV(geo, [w, h, d]));
  }

  // Shared Architectural & Cozy Studio PBR Materials (Daylight-calibrated albedos, zero highlight blowout)
  const wallMat = track(new MeshStandardMaterial({
    color: '#e7dfd2',
    map: textures.plaster,
    bumpMap: textures.plaster,
    bumpScale: 0.008,
    roughness: 0.94,
    metalness: 0.0,
    side: FrontSide,
  }));
  const accentWallMat = track(new MeshStandardMaterial({
    color: '#ded4c3',
    map: textures.plaster,
    bumpMap: textures.plaster,
    bumpScale: 0.008,
    roughness: 0.95,
    metalness: 0.0,
    side: FrontSide,
  }));
  const ceilingMat = track(new MeshStandardMaterial({
    color: '#eeeae0',
    map: textures.plaster,
    bumpMap: textures.plaster,
    bumpScale: 0.005,
    roughness: 0.96,
    metalness: 0.0,
    side: FrontSide,
  }));
  const woodFloorMat = track(new MeshStandardMaterial({
    color: '#be986e',
    map: floorWoodTex,
    bumpMap: floorWoodTex,
    bumpScale: 0.006,
    roughness: 0.70,
    metalness: 0.03,
    side: FrontSide,
  }));
  const woodSeamMat = track(new MeshStandardMaterial({
    color: '#9c7852',
    roughness: 0.86,
    metalness: 0.02,
  }));
  const oakWoodMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#c79e72',
    map: textures.wood,
    bumpMap: textures.wood,
    bumpScale: 0.006,
    roughness: 0.62,
    metalness: 0.04,
  })), { rimColor: '#f7e6c4', rimStrength: 0.12, rimPower: 3.0 });
  const darkOakMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#8f6845',
    map: textures.wood,
    bumpMap: textures.wood,
    bumpScale: 0.006,
    roughness: 0.64,
    metalness: 0.05,
  })), { rimColor: '#f5e2bc', rimStrength: 0.12, rimPower: 3.0 });
  const walnutMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#725035',
    map: textures.wood,
    bumpMap: textures.wood,
    bumpScale: 0.005,
    roughness: 0.56,
    metalness: 0.05,
  })), { rimColor: '#f5e0b8', rimStrength: 0.12, rimPower: 3.0 });
  const deskMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#cda77b',
    map: textures.wood,
    bumpMap: textures.wood,
    bumpScale: 0.005,
    roughness: 0.58,
    metalness: 0.04,
  })), { rimColor: '#f7e8ca', rimStrength: 0.12, rimPower: 3.0 });
  const deskEdgeMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#be9568',
    map: textures.wood,
    bumpMap: textures.wood,
    bumpScale: 0.006,
    roughness: 0.60,
    metalness: 0.04,
  })), { rimColor: '#f7e6c4', rimStrength: 0.12, rimPower: 3.0 });
  const deskPadMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#9c968d',
    map: textures.felt,
    bumpMap: textures.felt,
    bumpScale: 0.012,
    roughness: 0.95,
    metalness: 0.01,
  })), { rimColor: '#f5ead6', rimStrength: 0.10, rimPower: 2.9 });
  const rugMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#ddd4c4',
    map: textures.linen,
    bumpMap: textures.linen,
    bumpScale: 0.010,
    roughness: 0.96,
    metalness: 0.0,
  })), { rimColor: '#f7ecda', rimStrength: 0.08, rimPower: 3.0 });
  const rugBorderMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#c0af96',
    map: textures.linen,
    bumpMap: textures.linen,
    bumpScale: 0.010,
    roughness: 0.95,
    metalness: 0.0,
  })), { rimColor: '#f5e8d2', rimStrength: 0.08, rimPower: 3.0 });
  const pendantShadeMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#dcd3c4',
    map: textures.linen,
    bumpMap: textures.linen,
    bumpScale: 0.008,
    roughness: 0.93,
    metalness: 0.0,
    emissiveMap: textures.linen,
    emissive: '#ffe2b8',
    emissiveIntensity: 0,
  })), { rimColor: '#f7ecd8', rimStrength: 0.14, rimPower: 2.8 });
  const terracottaMat = applyWarmCraftShading(track(new MeshStandardMaterial({
    color: '#bf6840',
    bumpMap: textures.plaster,
    bumpScale: 0.005,
    roughness: 0.78,
    metalness: 0.03,
  })), { rimColor: '#f8e0bc', rimStrength: 0.14, rimPower: 2.8 });
  const brassMat = track(new MeshStandardMaterial({
    color: '#c7a160',
    roughness: 0.28,
    metalness: 0.84,
  }));
  const ceramicCreamMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#e8e1d5',
    roughness: 0.30,
    metalness: 0.02,
    clearcoat: 0.40,
    clearcoatRoughness: 0.24,
  })), { rimColor: '#faf1e2', rimStrength: 0.12, rimPower: 2.8 });
  const matBoardMat = track(new MeshStandardMaterial({
    color: '#f2efe8',
    map: textures.paper,
    bumpMap: textures.paper,
    bumpScale: 0.004,
    roughness: 0.88,
    metalness: 0.0,
  }));
  const frameGlassMat = track(new MeshPhysicalMaterial({
    color: '#ffffff',
    roughness: 0.08,
    metalness: 0.0,
    transparent: true,
    opacity: 0.11,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  }));
  function buildWindowVistaTexture(isEvening = false) {
    if (!hasBrowserDom) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.scale(512 / 768, 512 / 768);

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 768);
    if (isEvening) {
      sky.addColorStop(0, '#0e172c');
      sky.addColorStop(0.45, '#1d2d4e');
      sky.addColorStop(0.74, '#3e4568');
      sky.addColorStop(1, '#7a5952');
    } else {
      sky.addColorStop(0, '#c2dcf5');
      sky.addColorStop(0.46, '#e2effb');
      sky.addColorStop(0.75, '#fbf2df');
      sky.addColorStop(1, '#f7dfba');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 768, 768);

    if (isEvening) {
      // Crisp stars & warm crescent moon
      ctx.fillStyle = 'rgba(255, 250, 236, 0.78)';
      for (let i = 0; i < 48; i++) {
        const sx = ((i * 173 + 41) % 720) + 24;
        const sy = ((i * 97 + 19) % 360) + 24;
        const sr = (i % 3 === 0) ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.fillStyle = '#fff3d1';
      ctx.beginPath();
      ctx.arc(540, 178, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#162441';
      ctx.beginPath();
      ctx.arc(552, 170, 27, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // Golden-hour sun halo & soft painterly clouds
      const sun = ctx.createRadialGradient(512, 340, 14, 512, 340, 240);
      sun.addColorStop(0, 'rgba(255, 252, 238, 0.96)');
      sun.addColorStop(0.35, 'rgba(255, 236, 194, 0.56)');
      sun.addColorStop(1, 'rgba(255, 236, 194, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, 768, 768);

      ctx.fillStyle = 'rgba(255, 252, 246, 0.55)';
      for (const [cx, cy, rx, ry] of [
        [190, 210, 120, 26],
        [250, 204, 85, 22],
        [580, 168, 110, 22],
      ]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Layered atmospheric distant mountain ridges & botanical treeline
    const ridges = isEvening
      ? [
          { y: 505, amp: 46, freq: 0.007, phase: 0.4, color: '#27334d' },
          { y: 566, amp: 34, freq: 0.011, phase: 1.9, color: '#1d263b' },
          { y: 632, amp: 24, freq: 0.016, phase: 3.4, color: '#141a29' },
        ]
      : [
          { y: 505, amp: 46, freq: 0.007, phase: 0.4, color: '#b7c8d8' },
          { y: 566, amp: 34, freq: 0.011, phase: 1.9, color: '#94abbc' },
          { y: 632, amp: 24, freq: 0.016, phase: 3.4, color: '#6f877d' },
        ];

    for (const r of ridges) {
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.moveTo(0, 768);
      for (let x = 0; x <= 768; x += 12) {
        const h =
          Math.sin(x * r.freq + r.phase) * r.amp +
          Math.cos(x * r.freq * 2.1 - r.phase) * (r.amp * 0.42);
        ctx.lineTo(x, r.y - h);
      }
      ctx.lineTo(768, 768);
      ctx.closePath();
      ctx.fill();
    }

    const tex = track(new CanvasTexture(canvas));
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }

  let windowVistaDayFallback = null;
  let windowVistaNightFallback = null;
  let windowVistaDayPhoto = null;
  let windowVistaNightPhoto = null;
  let windowVistaDayRequested = false;
  let windowVistaNightRequested = false;
  let panoramaAssetsRequested = false;
  const vistaDayColor = new Color('#dcebfb');
  const vistaNightColor = new Color('#16223b');
  const vistaDuskTint = new Color('#7087ae');
  const vistaNeutralTint = new Color('#ffffff');

  function getWindowVistaFallback(isEvening) {
    if (!hasBrowserDom) return null;
    if (isEvening) {
      if (!windowVistaNightFallback) windowVistaNightFallback = buildWindowVistaTexture(true);
      return windowVistaNightFallback;
    }
    if (!windowVistaDayFallback) windowVistaDayFallback = buildWindowVistaTexture(false);
    return windowVistaDayFallback;
  }

  const windowGlassMat = track(new MeshBasicMaterial({
    color: '#fff5e0',
    transparent: true,
    opacity: 0.06,
  }));
  const windowSkyMat = track(new MeshBasicMaterial({
    color: '#dcebfb',
    map: null,
  }));

  function loadWindowVista(file, paneAspect, onReady) {
    if (!textureLoader) return;
    const url = new URL(`../images/studio-photos/${file}`, import.meta.url);
    track(textureLoader.load(url.href, texture => {
      if (disposed) return;
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 4;
      const imageAspect = texture.image.width / texture.image.height;
      const u = Math.min(1, paneAspect / imageAspect);
      const v = Math.min(1, imageAspect / paneAspect);
      texture.repeat.set(u, v);
      // Keep the lower treeline and crop extra sky from tall source images.
      texture.offset.set((1 - u) * 0.5, (1 - v) * 0.18);
      onReady(texture);
      applyCurtainDaylight();
      onTextureLoad();
    }));
  }
  const floorLampShadeMat = track(new MeshBasicMaterial({
    color: '#ffebc4',
  }));

  // Defer East-wall photograph until Panorama mode so initial Desk view saves 196 KB of network & decode.
  const donglingPhotoMat = createPhotoMaterial('/assets/images/photography/dongling-pass.webp', '#7b94a8', { defer: true });

  // Helper to build a sculpted beveled walnut/oak framed photo with museum mat & gallery glass
  function createFramedArtwork({
    width,
    height,
    depth = 0.14,
    border = 0.13,
    matInset = 0.22,
    artMaterial,
  }) {
    const group = new Group();
    group.name = 'studio-photo-frame';

    const frameBox = new Mesh(roundedTimberBox(width, height, depth, Math.min(0.034, depth * 0.32), 3), darkOakMat);
    frameBox.castShadow = shadow;
    frameBox.receiveShadow = shadow;
    group.add(frameBox);

    const innerW = Math.max(0.2, width - border * 2);
    const innerH = Math.max(0.2, height - border * 2);
    const matPlane = new Mesh(track(new PlaneGeometry(innerW, innerH)), matBoardMat);
    matPlane.position.z = depth / 2 + 0.004;
    group.add(matPlane);

    const artW = Math.max(0.15, innerW - matInset * 2);
    const artH = Math.max(0.15, innerH - matInset * 2);
    const artPlane = new Mesh(track(new PlaneGeometry(artW, artH)), artMaterial);
    artPlane.position.z = depth / 2 + 0.009;
    group.add(artPlane);

    const glassPane = new Mesh(track(new PlaneGeometry(innerW, innerH)), frameGlassMat);
    glassPane.position.z = depth / 2 + 0.013;
    group.add(glassPane);

    return group;
  }

  // Laptop Materials (Daylight-calibrated anodized space-silver aluminum)
  const aluminumBodyMat = track(new MeshStandardMaterial({
    color: '#cfd5de',
    roughness: 0.28,
    metalness: 0.80,
  }));
  const aluminumChamferMat = track(new MeshStandardMaterial({
    color: '#dfe4ec',
    roughness: 0.20,
    metalness: 0.86,
  }));
  const darkWellMat = track(new MeshStandardMaterial({
    color: '#1b1d22',
    roughness: 0.72,
    metalness: 0.18,
  }));
  const keycapMat = track(new MeshStandardMaterial({
    color: '#22252b',
    roughness: 0.56,
    metalness: 0.12,
  }));
  const keyBacklightMat = track(new MeshBasicMaterial({
    color: '#dcebff',
    transparent: true,
    opacity: 0.08,
  }));
  const hingeMat = track(new MeshStandardMaterial({
    color: '#202329',
    roughness: 0.45,
    metalness: 0.45,
  }));
  const bezelGlassMat = track(new MeshStandardMaterial({
    color: '#07090d',
    roughness: 0.52,
    metalness: 0.06,
    envMapIntensity: 0.10,
  }));
  const notchMat = track(new MeshBasicMaterial({
    color: '#06070a',
  }));
  const lensMat = track(new MeshStandardMaterial({
    color: '#1b2c48',
    roughness: 0.08,
    metalness: 0.65,
  }));
  const cameraLedMat = track(new MeshBasicMaterial({
    color: '#28c840',
  }));
  const powerLedMat = track(new MeshBasicMaterial({
    color: '#32d74b',
  }));
  const footMat = track(new MeshStandardMaterial({
    color: '#181a1f',
    roughness: 0.9,
    metalness: 0.05,
  }));
  const trackpadMat = track(new MeshStandardMaterial({
    color: '#d8dce2',
    roughness: 0.30,
    metalness: 0.78,
  }));
  const portSlotMat = track(new MeshStandardMaterial({
    color: '#14161b',
    roughness: 0.6,
    metalness: 0.4,
  }));

  // Dual-Renderer Cutout Shader:
  // Writes RGBA(0,0,0,0) with NoBlending and depthWrite:true so the WebGL canvas
  // becomes crystal-clear strictly inside the Z-unoccluded laptop display area.
  const screenCutoutMat = track(new ShaderMaterial({
    blending: NoBlending,
    depthTest: true,
    depthWrite: true,
    transparent: false,
    side: FrontSide,
    vertexShader: `
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `,
  }));

  // ============================================================================
  // 1. COMPLETE ENCLOSED WARM STUDY ROOM SHELL (`1 unit = 10 cm`)
  //    X ∈ [-16.2, +16.2], Z ∈ [-7.2, +22.4], Y ∈ [-7.4 (floor), +18.6 (ceiling)]
  // ============================================================================
  const roomGroup = new Group();
  roomGroup.name = 'studio-room-shell';

  const roomW = 32.4;
  const roomD = 29.6;
  const roomH = 26.0;
  const floorY = -7.4;
  const ceilY = floorY + roomH; // +18.6
  const centerZ = 7.6; // midpoint of [-7.2, +22.4]
  const northZ = -7.2;
  const southZ = 22.4;
  const westX = -16.2;
  const eastX = 16.2;
  const windowY = 3.8;
  const windowZ = 2.6;
  const winW = 11.4;
  const winH = 10.6;
  const paneW = winW - 0.4;
  const paneH = winH - 0.4;
  const openingBottom = -winH / 2 + 0.08;
  const openingTop = winH / 2 - 0.2;

  // Honey-oak wood floor + subtle plank lines
  const floorMesh = new Mesh(track(new PlaneGeometry(roomW, roomD)), woodFloorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, floorY, centerZ);
  floorMesh.receiveShadow = shadow;
  roomGroup.add(floorMesh);

  const plankStripGeo = track(new PlaneGeometry(0.045, roomD));
  plankStripGeo.rotateX(-Math.PI / 2);
  for (let px = -14.4; px <= 14.4; px += 2.4) {
    const seam = new Mesh(plankStripGeo, woodSeamMat);
    seam.position.set(px, floorY + 0.004, centerZ);
    roomGroup.add(seam);
  }

  // Ceiling + Warm Pendant Lamp
  const ceilingMesh = new Mesh(track(new PlaneGeometry(roomW, roomD)), ceilingMat);
  ceilingMesh.rotation.x = Math.PI / 2;
  ceilingMesh.position.set(0, ceilY, centerZ);
  roomGroup.add(ceilingMesh);

  const pendantGroup = new Group();
  pendantGroup.name = 'studio-ceiling-pendant';
  pendantGroup.position.set(-0.4, ceilY, 6.2);
  const pendantCanopy = new Mesh(createTurnedVesselGeometry(track, [
    [0, 0],
    [0.48, 0],
    [0.46, -0.06],
    [0.36, -0.14],
    [0.08, -0.18],
    [0, -0.18],
  ], 28), brassMat);
  pendantGroup.add(pendantCanopy);
  const pendantCord = new Mesh(track(new CylinderGeometry(0.032, 0.032, 3.1, 12)), brassMat);
  pendantCord.position.y = -1.62;
  pendantGroup.add(pendantCord);
  const pendantGallery = new Mesh(createTurnedVesselGeometry(track, [
    [0, 0],
    [0.12, 0],
    [0.34, -0.14],
    [0.42, -0.24],
    [0, -0.24],
  ], 28), brassMat);
  pendantGallery.position.y = -2.72;
  pendantGroup.add(pendantGallery);
  const pendantShade = new Mesh(createTurnedVesselGeometry(track, [
    [0.38, 0],
    [0.95, -0.18],
    [1.68, -0.58],
    [2.08, -1.06],
    [2.12, -1.24],
    [2.04, -1.28],
    [1.96, -1.16],
    [1.56, -0.64],
    [0.36, -0.06],
  ], 44), pendantShadeMat);
  pendantShade.name = 'studio-ceiling-pendant-shade';
  pendantShade.position.y = -2.86;
  pendantShade.castShadow = shadow;
  pendantGroup.add(pendantShade);
  const pendantBulbMat = track(new MeshStandardMaterial({
    color: '#f3eee6',
    roughness: 0.62,
    emissive: '#ffe2bd',
    emissiveIntensity: 0,
  }));
  const pendantBulb = new Mesh(track(new SphereGeometry(0.46, 20, 16)), pendantBulbMat);
  pendantBulb.name = 'studio-ceiling-pendant-bulb';
  pendantBulb.scale.set(1.12, 0.86, 1.12);
  pendantBulb.position.y = -3.72;
  pendantGroup.add(pendantBulb);

  // The open shade sends most of the light down; the linen diffuses a smaller
  // warm spill back onto the walls and ceiling. Both emitters share the fixture.
  const pendantDownlight = new SpotLight('#ffe9cb', 0, 0, Math.PI * 0.41, 1, 2);
  pendantDownlight.name = 'studio-ceiling-downlight';
  pendantDownlight.position.y = -4.26;
  pendantDownlight.target.position.y = -8;
  const pendantSpill = new PointLight('#ffe0b5', 0, 0, 2);
  pendantSpill.name = 'studio-ceiling-spill';
  pendantSpill.position.copy(pendantDownlight.position);
  pendantGroup.add(pendantDownlight, pendantDownlight.target, pendantSpill);
  roomGroup.add(pendantGroup);

  // Four inward-facing FrontSide walls (auto-culled if camera ever steps outside)
  const wallMidY = floorY + roomH / 2;

  const northWall = new Mesh(track(new PlaneGeometry(roomW, roomH)), wallMat);
  northWall.position.set(0, wallMidY, northZ);
  northWall.receiveShadow = shadow;
  roomGroup.add(northWall);

  const southWall = new Mesh(track(new PlaneGeometry(roomW, roomH)), accentWallMat);
  southWall.rotation.y = Math.PI;
  southWall.position.set(0, wallMidY, southZ);
  southWall.receiveShadow = shadow;
  roomGroup.add(southWall);

  // The west wall has a real opening. Its local x axis points toward world -Z.
  const westWallShape = new Shape();
  westWallShape.moveTo(-roomD / 2, -roomH / 2);
  westWallShape.lineTo(roomD / 2, -roomH / 2);
  westWallShape.lineTo(roomD / 2, roomH / 2);
  westWallShape.lineTo(-roomD / 2, roomH / 2);
  westWallShape.closePath();
  const openingX = centerZ - windowZ;
  const openingY = windowY - wallMidY;
  const opening = new Path();
  opening.moveTo(openingX - paneW / 2, openingY + openingBottom);
  opening.lineTo(openingX - paneW / 2, openingY + openingTop);
  opening.lineTo(openingX + paneW / 2, openingY + openingTop);
  opening.lineTo(openingX + paneW / 2, openingY + openingBottom);
  opening.closePath();
  westWallShape.holes.push(opening);
  const westWallGeometry = track(new ShapeGeometry(westWallShape));
  // ShapeGeometry emits unnormalized UVs. Keep the wall finish aligned with
  // the PlaneGeometry used on the other walls.
  const wallUV = westWallGeometry.getAttribute('uv');
  for (let i = 0; i < wallUV.count; i++) {
    wallUV.setXY(i, wallUV.getX(i) / roomD + 0.5, wallUV.getY(i) / roomH + 0.5);
  }
  const westWall = new Mesh(westWallGeometry, wallMat);
  westWall.name = 'studio-west-wall';
  westWall.rotation.y = Math.PI / 2;
  westWall.position.set(westX, wallMidY, centerZ);
  westWall.receiveShadow = shadow;
  roomGroup.add(westWall);

  const eastWall = new Mesh(track(new PlaneGeometry(roomD, roomH)), wallMat);
  eastWall.rotation.y = -Math.PI / 2;
  eastWall.position.set(eastX, wallMidY, centerZ);
  eastWall.receiveShadow = shadow;
  roomGroup.add(eastWall);

  // Solid oak baseboards around all 4 walls
  const baseboardH = 0.72;
  const baseboardY = floorY + baseboardH / 2;
  const nsBaseGeo = track(new BoxGeometry(roomW, baseboardH, 0.12));
  const ewBaseGeo = track(new BoxGeometry(0.12, baseboardH, roomD));

  const northBase = new Mesh(nsBaseGeo, oakWoodMat);
  northBase.position.set(0, baseboardY, northZ + 0.06);
  roomGroup.add(northBase);

  const southBase = new Mesh(nsBaseGeo, oakWoodMat);
  southBase.position.set(0, baseboardY, southZ - 0.06);
  roomGroup.add(southBase);

  const westBase = new Mesh(ewBaseGeo, oakWoodMat);
  westBase.position.set(westX + 0.06, baseboardY, centerZ);
  roomGroup.add(westBase);

  const eastBase = new Mesh(ewBaseGeo, oakWoodMat);
  eastBase.position.set(eastX - 0.06, baseboardY, centerZ);
  roomGroup.add(eastBase);

  // Subtle architectural gallery chair-rail / wainscoting trim around walls
  const chairRailY = floorY + 5.2;
  const nsRailGeo = track(new BoxGeometry(roomW, 0.14, 0.09));
  const eastRailGeo = track(new BoxGeometry(0.09, 0.14, roomD));
  for (const [rz, ry] of [[northZ + 0.045, chairRailY], [southZ - 0.045, chairRailY]]) {
    const rail = new Mesh(nsRailGeo, oakWoodMat);
    rail.position.set(0, ry, rz);
    roomGroup.add(rail);
  }
  const eastRail = new Mesh(eastRailGeo, oakWoodMat);
  eastRail.position.set(eastX - 0.045, chairRailY, centerZ);
  roomGroup.add(eastRail);

  // Cozy Woven Area Rug under Desk & Chair (`deskRugTopY` cleanly elevates chair casters & contact shadows)
  const deskRugTopY = floorY + 0.032;
  const deskRugBorderShape = createRoundedSlabShape(16.6, 11.8, 0.85);
  const deskRugBorderGeo = track(new ExtrudeGeometry(deskRugBorderShape, { depth: 0.018, bevelEnabled: false, curveSegments: 16 }));
  deskRugBorderGeo.rotateX(-Math.PI / 2);
  const deskRugBorder = new Mesh(deskRugBorderGeo, rugBorderMat);
  deskRugBorder.position.set(0.2, floorY + 0.002, 2.5);
  deskRugBorder.receiveShadow = shadow;
  roomGroup.add(deskRugBorder);

  const deskRugInnerShape = createRoundedSlabShape(15.6, 10.8, 0.65);
  const deskRugInnerGeo = track(new ExtrudeGeometry(deskRugInnerShape, { depth: 0.014, bevelEnabled: false, curveSegments: 16 }));
  deskRugInnerGeo.rotateX(-Math.PI / 2);
  const deskRugInner = new Mesh(deskRugInnerGeo, rugMat);
  deskRugInner.position.set(0.2, floorY + 0.018, 2.5);
  deskRugInner.receiveShadow = shadow;
  roomGroup.add(deskRugInner);

  // Second Soft Lounge Rug in the South Reading Area
  const loungeRugTopY = floorY + 0.032;
  const loungeRugShape = createRoundedSlabShape(18.4, 10.8, 0.95);
  const loungeRugGeo = track(new ExtrudeGeometry(loungeRugShape, { depth: 0.030, bevelEnabled: false, curveSegments: 16 }));
  loungeRugGeo.rotateX(-Math.PI / 2);
  const loungeRug = new Mesh(loungeRugGeo, rugMat);
  loungeRug.position.set(-1.0, floorY + 0.002, 15.8);
  loungeRug.receiveShadow = shadow;
  roomGroup.add(loungeRug);

  // ============================================================================
  // 2. SUNLIT ARCHED ATELIER WINDOW & SHEER CURTAINS (West Wall `x = -16.2`)
  // ============================================================================
  const windowGroup = new Group();
  windowGroup.name = 'studio-window';
  windowGroup.position.set(westX + 0.08, windowY, windowZ);
  windowGroup.rotation.y = Math.PI / 2;

  const eyeInWindow = new Vector3();
  const inverseWindowWorld = new Matrix4();

  function getEyeInWindow(camera) {
    inverseWindowWorld.copy(windowGroup.matrixWorld).invert();
    return eyeInWindow.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inverseWindowWorld);
  }

  // Project one continuous photograph at varying depths. The foliage shifts
  // a little more than the ridges as the eye moves around the window.
  const vistaEye = { value: new Vector3(0, 0, 16) };
  windowSkyMat.side = BackSide;
  windowSkyMat.customProgramCacheKey = () => 'studio-window-vista-depth';
  windowSkyMat.onBeforeCompile = shader => {
    shader.uniforms.studioVistaEye = vistaEye;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 studioLandscapePos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nstudioLandscapePos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 studioLandscapePos;
        #ifdef USE_MAP
          uniform mat3 mapTransform;
          uniform vec3 studioVistaEye;

          vec2 projectVista(vec3 sightline, float depth) {
            const float referenceDepth = 16.0;
            float travel = (studioVistaEye.z + depth) / max(0.12, -sightline.z);
            vec3 projectionRay = studioVistaEye + sightline * travel - vec3(0.0, 0.0, referenceDepth);
            float azimuth = atan(projectionRay.x, -projectionRay.z);
            float elevation = atan(projectionRay.y, length(projectionRay.xz));
            float azimuthSpan = 3.7 * atan(${paneW.toFixed(2)} * 0.5 / referenceDepth);
            return vec2(
              0.5 + azimuth / azimuthSpan,
              0.35 + elevation / 1.06
            );
          }

          // Compress the sides and corners gradually at oblique angles.
          // Hard clamping would stretch the last row of foliage into a stripe.
          vec2 softenVistaEdges(vec2 uv) {
            vec2 offset = uv - 0.5;
            const vec2 inner = vec2(0.39, 0.35);
            vec2 margin = 0.5 - inner;
            vec2 excess = max(abs(offset) - inner, 0.0);
            return 0.5 + sign(offset) * (min(abs(offset), inner) + margin * excess / (margin + excess));
          }
        #endif
      `)
      .replace('#include <map_fragment>', ShaderChunk.map_fragment.replace(
        'vec4 sampledDiffuseColor = texture2D( map, vMapUv );',
        `
          vec3 sightline = studioLandscapePos - studioVistaEye;
          vec2 farUv = projectVista(sightline, 62.0);
          float depth = mix(30.0, 62.0, smoothstep(0.08, 0.43, farUv.y));
          vec2 vistaUv = softenVistaEdges(projectVista(sightline, depth));
          vec2 photoUv = (mapTransform * vec3(vistaUv, 1.0)).xy;
          vec4 sampledDiffuseColor = texture2D( map, photoUv );
        `,
      ));
  };

  // The opaque room shell hides the panorama outside the opening.
  const skyBackdrop = new Mesh(track(new SphereGeometry(52, 48, 32)), windowSkyMat);
  skyBackdrop.name = 'studio-window-vista';
  skyBackdrop.raycast = () => false;
  skyBackdrop.onBeforeRender = (_renderer, _scene, camera) => {
    vistaEye.value.copy(getEyeInWindow(camera));
  };
  windowGroup.add(skyBackdrop);

  const windowPaneAspect = paneW / paneH;
  function ensureWindowVistaForTheme(isEvening) {
    if (disposed || !hasBrowserDom) return;
    if (isEvening) {
      if (!windowVistaNightRequested) {
        windowVistaNightRequested = true;
        getWindowVistaFallback(true);
        loadWindowVista('window-vista-dusk.webp', windowPaneAspect, texture => {
          windowVistaNightPhoto = texture;
        });
      }
    } else if (!windowVistaDayRequested) {
      windowVistaDayRequested = true;
      getWindowVistaFallback(false);
      loadWindowVista('window-vista.webp', windowPaneAspect, texture => {
        windowVistaDayPhoto = texture;
      });
    }
  }

  const openingHeight = openingTop - openingBottom;
  const openingCenter = (openingBottom + openingTop) / 2;
  const windowGlassPane = new Mesh(track(new PlaneGeometry(paneW, openingHeight)), windowGlassMat);
  windowGlassPane.name = 'studio-window-glass';
  windowGlassPane.position.set(0, openingCenter, 0.035);
  windowGlassPane.onBeforeRender = (_renderer, _scene, camera) => {
    const eye = getEyeInWindow(camera);
    const incidence = MathUtils.clamp(eye.z / Math.max(eye.length(), 1), 0, 1);
    const grazing = 1 - incidence;
    windowGlassMat.opacity = (atmosphereEvening ? 0.08 : 0.06) + 0.09 * grazing * grazing;
  };
  windowGroup.add(windowGlassPane);

  // The shallow reveal behind the oak trim exposes real thickness when
  // seen from the side, instead of a paper-thin outline along the opening.
  const revealDepth = 0.58;
  const revealSide = track(new PlaneGeometry(revealDepth, openingHeight));
  const revealHorizontal = track(new PlaneGeometry(paneW, revealDepth));
  for (const side of [-1, 1]) {
    const jambReveal = new Mesh(revealSide, wallMat);
    jambReveal.name = 'studio-window-jamb-reveal';
    jambReveal.rotation.y = -side * Math.PI / 2;
    jambReveal.position.set(side * paneW / 2, openingCenter, -0.08 - revealDepth / 2);
    jambReveal.receiveShadow = shadow;
    windowGroup.add(jambReveal);

    const horizontalReveal = new Mesh(revealHorizontal, wallMat);
    horizontalReveal.name = 'studio-window-sill-reveal';
    horizontalReveal.rotation.x = side * Math.PI / 2;
    horizontalReveal.position.set(0, side > 0 ? openingTop : openingBottom, -0.08 - revealDepth / 2);
    horizontalReveal.receiveShadow = shadow;
    windowGroup.add(horizontalReveal);
  }

  // Segmental-Arched Solid-Oak Window Spandrel Header + Molded Cornice + Sill
  const archSpanShape = new Shape();
  const halfWinW = (winW + 0.44) / 2;
  const innerArchW = (winW - 0.36) / 2;
  archSpanShape.moveTo(-halfWinW, 0.88);
  archSpanShape.lineTo(halfWinW, 0.88);
  archSpanShape.lineTo(halfWinW, -0.62);
  archSpanShape.lineTo(innerArchW, -0.62);
  archSpanShape.quadraticCurveTo(0, 0.44, -innerArchW, -0.62);
  archSpanShape.lineTo(-halfWinW, -0.62);
  archSpanShape.closePath();
  const archHeaderGeo = track(new ExtrudeGeometry(archSpanShape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 24,
  }));
  const winFrameTop = new Mesh(archHeaderGeo, oakWoodMat);
  winFrameTop.position.set(0, winH / 2 - 0.42, 0.02);
  winFrameTop.castShadow = shadow;
  windowGroup.add(winFrameTop);

  const winCornice = new Mesh(roundedTimberBox(winW + 0.92, 0.24, 0.42, 0.04, 3), oakWoodMat);
  winCornice.position.set(0, winH / 2 + 0.46, 0.18);
  winCornice.castShadow = shadow;
  windowGroup.add(winCornice);

  const winSill = new Mesh(roundedTimberBox(winW + 1.16, 0.32, 0.88, 0.05, 3), oakWoodMat);
  winSill.position.set(0, -winH / 2 - 0.05, 0.38);
  winSill.castShadow = shadow;
  winSill.receiveShadow = shadow;
  windowGroup.add(winSill);

  for (const sx of [-winW / 2, winW / 2]) {
    const jamb = new Mesh(roundedTimberBox(0.36, winH, 0.28, 0.03, 2), oakWoodMat);
    jamb.position.set(sx, 0, 0.12);
    jamb.castShadow = shadow;
    windowGroup.add(jamb);
  }
  const mullionV = new Mesh(roundedTimberBox(0.18, winH - 0.3, 0.22, 0.025, 2), oakWoodMat);
  mullionV.position.set(0, 0, 0.12);
  mullionV.castShadow = shadow;
  windowGroup.add(mullionV);

  const mullionH = new Mesh(roundedTimberBox(winW - 0.3, 0.16, 0.20, 0.025, 2), oakWoodMat);
  mullionH.position.set(0, 0.85, 0.12);
  mullionH.castShadow = shadow;
  windowGroup.add(mullionH);

  // Brass casement window cremone latch handle at center mullion
  const latchPlate = new Mesh(track(new RoundedBoxGeometry(0.08, 0.34, 0.04, 2, 0.015)), brassMat);
  latchPlate.position.set(0, -0.35, 0.24);
  windowGroup.add(latchPlate);
  const latchLever = new Mesh(track(new CylinderGeometry(0.018, 0.014, 0.24, 10)), brassMat);
  latchLever.rotation.z = 0.35;
  latchLever.position.set(0.05, -0.42, 0.28);
  windowGroup.add(latchLever);

  // Brushed-brass curtain rod on wall brackets + airy slub-linen voile panels on rings
  // (double-click the curtains to draw them across the glass for a soft dim-out)
  const curtainRodY = winH / 2 + 0.85;
  const curtainBaseZ = 1.06;
  const curtainRod = new Mesh(track(new CylinderGeometry(0.075, 0.075, winW + 4.6, 18)), brassMat);
  curtainRod.name = 'studio-curtain-rod';
  curtainRod.rotation.z = Math.PI / 2;
  curtainRod.position.set(0, curtainRodY, curtainBaseZ);
  windowGroup.add(curtainRod);
  for (const sx of [-1, 1]) {
    const finial = new Mesh(track(new SphereGeometry(0.17, 18, 14)), brassMat);
    finial.position.set(sx * ((winW + 4.6) / 2 + 0.12), curtainRodY, curtainBaseZ);
    windowGroup.add(finial);
    const bracket = new Mesh(track(new CylinderGeometry(0.045, 0.045, curtainBaseZ, 10)), brassMat);
    bracket.rotation.x = Math.PI / 2;
    bracket.position.set(sx * (winW / 2 + 1.55), curtainRodY, curtainBaseZ / 2);
    windowGroup.add(bracket);
  }

  const curtainVoileMat = track(new MeshPhysicalMaterial({
    color: '#f5f0e6',
    map: textures.voile,
    bumpMap: textures.linen,
    bumpScale: 0.004,
    transparent: true,
    opacity: 0.88,
    side: DoubleSide,
    depthWrite: false,
    roughness: 0.9,
    metalness: 0.0,
    sheen: 1.0,
    sheenColor: new Color('#fff6e6'),
    sheenRoughness: 0.42,
    emissive: new Color('#ffeccb'),
    emissiveIntensity: 0.14,
  }));
  const curtainRingMat = brassMat;
  const curtainH = (floorY - windowGroup.position.y + 0.18) * -1 + (curtainRodY - 0.16);
  const curtainPanels = [-1, 1].map(side => {
    const panel = createLinenCurtainPanel(track, {
      side,
      height: curtainH,
      topY: curtainRodY - 0.16,
      baseZ: curtainBaseZ,
      outerX: winW / 2 + 2.05,
      openInnerX: winW / 2 + 0.22,
      closedInnerX: 0.05,
      pleats: 11,
      material: curtainVoileMat,
      ringMaterial: curtainRingMat,
      rodY: curtainRodY,
    });
    windowGroup.add(panel.group);
    return panel;
  });
  const curtainHitMeshes = curtainPanels.map(p => p.mesh);
  let curtainClosure = 0;
  let curtainGoal = 0;
  roomGroup.add(windowGroup);

  // ============================================================================
  // 3. NORTH WALL CRAFTSMAN BOOKCASE
  // ============================================================================
  const bookCollection = createStudioBookcaseCollection({
    track,
    shadow,
    hasBrowserDom,
    textures,
    bookConfig,
    onTextureLoad,
  });
  const bookshelfGroup = bookCollection.bookcaseGroup;
  bookshelfGroup.position.set(11.45, floorY, -5.58);
  bookshelfGroup.rotation.y = 0;
  roomGroup.add(bookshelfGroup);
  addContactShadow(roomGroup, 11.45, floorY + 0.004, -5.58, 8.1, 3.2, 0.42, 0);

  // ============================================================================
  // 4. EAST WALL SINGLE LANDSCAPE PHOTOGRAPH & CONSOLE
  // ============================================================================
  const eastGallery = createFramedArtwork({
    width: 4.32,
    height: 2.76,
    artMaterial: donglingPhotoMat,
  });
  eastGallery.rotation.y = -Math.PI / 2;
  eastGallery.position.set(eastX - 0.08, 4.2, 8.3);
  roomGroup.add(eastGallery);

  // Mid-Century Slatted Walnut Hi-Fi & Vinyl Credenza under East Wall Gallery
  const eastConsole = new Group();
  eastConsole.name = 'studio-east-credenza';
  eastConsole.position.set(eastX - 1.55, floorY, 8.3);
  const consoleBody = new Mesh(roundedTimberBox(2.55, 3.45, 9.8, 0.08, 3), walnutMat);
  consoleBody.position.y = 2.92;
  consoleBody.castShadow = shadow;
  consoleBody.receiveShadow = shadow;
  eastConsole.add(consoleBody);

  // Recessed louvered timber slats across credenza front (-X facing room)
  const slatFrontPanel = new Mesh(track(new PlaneGeometry(9.2, 2.95)), darkWellMat);
  slatFrontPanel.rotation.y = -Math.PI / 2;
  slatFrontPanel.position.set(-1.28, 2.92, 0);
  eastConsole.add(slatFrontPanel);

  const slatGeo = roundedTimberBox(0.07, 2.88, 0.16, 0.02, 2);
  for (let sz = -4.45; sz <= 4.45; sz += 0.31) {
    const slat = new Mesh(slatGeo, oakWoodMat);
    slat.position.set(-1.29, 2.92, sz);
    slat.castShadow = shadow;
    eastConsole.add(slat);
  }
  for (const hz of [-0.28, 0.28]) {
    const pull = new Mesh(track(new CylinderGeometry(0.028, 0.028, 0.62, 12)), brassMat);
    pull.position.set(-1.35, 2.92, hz);
    eastConsole.add(pull);
  }

  for (const [lx, lz] of [[-0.95, -4.2], [0.95, -4.2], [-0.95, 4.2], [0.95, 4.2]]) {
    const leg = new Mesh(track(new CylinderGeometry(0.13, 0.08, 1.22, 14)), darkOakMat);
    leg.position.set(lx, 0.61, lz);
    leg.castShadow = shadow;
    eastConsole.add(leg);
  }

  // Vinyl Turntable (`studio-turntable`) + Spinning Grooved LP + Brass S-Tonearm
  const turntableTopY = 4.65;
  const turntableGroup = new Group();
  turntableGroup.name = 'studio-turntable';
  turntableGroup.position.set(-0.06, turntableTopY, -1.75);

  const ttPlinth = new Mesh(roundedTimberBox(1.78, 0.24, 2.24, 0.04, 3), oakWoodMat);
  ttPlinth.position.y = 0.12;
  ttPlinth.castShadow = shadow;
  ttPlinth.receiveShadow = shadow;
  turntableGroup.add(ttPlinth);

  const ttPlatter = new Mesh(track(new CylinderGeometry(0.72, 0.74, 0.06, 36)), aluminumChamferMat);
  ttPlatter.position.set(0.04, 0.27, 0.14);
  turntableGroup.add(ttPlatter);

  const vinylRecordPivot = new Group();
  vinylRecordPivot.position.set(0.04, 0.305, 0.14);
  const vinylMat = track(new MeshStandardMaterial({ color: '#111317', roughness: 0.22, metalness: 0.35 }));
  const vinylDisc = new Mesh(track(new CylinderGeometry(0.69, 0.69, 0.016, 40)), vinylMat);
  vinylRecordPivot.add(vinylDisc);
  const vinylLabel = new Mesh(track(new CylinderGeometry(0.23, 0.23, 0.020, 28)), terracottaMat);
  vinylRecordPivot.add(vinylLabel);
  const vinylSpindle = new Mesh(track(new CylinderGeometry(0.018, 0.018, 0.06, 12)), brassMat);
  vinylRecordPivot.add(vinylSpindle);
  turntableGroup.add(vinylRecordPivot);

  const tonearmBase = new Mesh(track(new CylinderGeometry(0.11, 0.13, 0.10, 18)), brassMat);
  tonearmBase.position.set(-0.56, 0.29, -0.68);
  turntableGroup.add(tonearmBase);
  const tonearmRod = new Mesh(track(new CylinderGeometry(0.016, 0.016, 1.05, 10)), brassMat);
  tonearmRod.rotation.x = Math.PI / 2;
  tonearmRod.rotation.z = -0.32;
  tonearmRod.position.set(-0.38, 0.35, -0.22);
  turntableGroup.add(tonearmRod);

  const ttDustCover = new Mesh(track(new RoundedBoxGeometry(1.74, 0.34, 2.18, 2, 0.03)), frameGlassMat);
  ttDustCover.position.set(0.28, 0.56, 0);
  ttDustCover.rotation.z = -0.34;
  turntableGroup.add(ttDustCover);
  eastConsole.add(turntableGroup);

  // Warm Vacuum-Tube Stereo Amplifier beside Turntable
  const ampGroup = new Group();
  ampGroup.position.set(-0.04, turntableTopY, 1.15);
  const ampChassis = new Mesh(track(new RoundedBoxGeometry(1.42, 0.32, 1.76, 3, 0.04)), darkWellMat);
  ampChassis.position.y = 0.16;
  ampChassis.castShadow = shadow;
  ampGroup.add(ampChassis);
  const ampFaceplate = new Mesh(track(new RoundedBoxGeometry(0.06, 0.28, 1.68, 2, 0.02)), aluminumBodyMat);
  ampFaceplate.position.set(-0.70, 0.16, 0);
  ampGroup.add(ampFaceplate);
  for (const kz of [-0.48, -0.14, 0.28]) {
    const knob = new Mesh(track(new CylinderGeometry(0.07, 0.07, 0.08, 16)), brassMat);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(-0.75, 0.16, kz);
    ampGroup.add(knob);
  }
  const tubeGlowMat = track(new MeshBasicMaterial({ color: '#ffad54' }));
  for (const [tx, tz] of [[0.10, -0.42], [0.10, -0.10], [0.10, 0.22], [0.10, 0.54]]) {
    const tubeGlass = new Mesh(track(new CylinderGeometry(0.065, 0.065, 0.26, 14)), frameGlassMat);
    tubeGlass.position.set(tx, 0.44, tz);
    ampGroup.add(tubeGlass);
    const filament = new Mesh(track(new CylinderGeometry(0.024, 0.024, 0.15, 10)), tubeGlowMat);
    filament.position.set(tx, 0.41, tz);
    ampGroup.add(filament);
  }
  eastConsole.add(ampGroup);

  // Leaning 12" Vinyl Album Sleeves + Sculptural Celadon Ikebana Vessel
  const sleeveColors = ['#243447', '#c8643b', '#dfd5c3', '#364d3e'];
  sleeveColors.forEach((hex, idx) => {
    const sMat = track(new MeshStandardMaterial({ color: hex, roughness: 0.72 }));
    const sleeve = new Mesh(track(new RoundedBoxGeometry(1.48, 1.48, 0.045, 2, 0.01)), sMat);
    sleeve.position.set(0.08, turntableTopY + 0.73, 2.75 + idx * 0.09);
    sleeve.rotation.x = -0.16;
    sleeve.castShadow = shadow;
    eastConsole.add(sleeve);
  });

  const consoleVase = new Mesh(createTurnedVesselGeometry(track, [
    [0, 0],
    [0.36, 0],
    [0.54, 0.34],
    [0.52, 0.72],
    [0.24, 1.02],
    [0.28, 1.20],
    [0.23, 1.22],
    [0.18, 1.02],
    [0, 0.24],
  ], 36), ceramicCreamMat);
  consoleVase.position.set(0, turntableTopY, 3.85);
  consoleVase.castShadow = shadow;
  eastConsole.add(consoleVase);
  roomGroup.add(eastConsole);
  addContactShadow(roomGroup, eastX - 1.55, floorY + 0.005, 8.3, 3.2, 10.4, 0.38);

  // ============================================================================
  // 5. PREMIUM ERGONOMIC MESH TASK CHAIR (Behind Desk)
  // ============================================================================
  const ergoChair = createErgonomicChair(track, shadow, textures);
  const chairGroup = ergoChair.group;
  chairGroup.position.set(0, deskRugTopY, 6.95);
  chairGroup.rotation.y = Math.PI;
  roomGroup.add(chairGroup);
  addContactShadow(roomGroup, chairGroup.position.x, deskRugTopY + 0.003, chairGroup.position.z, 6.2, 6.2, 0.30);

  // ============================================================================
  // 6. COZY SOUTH LOUNGE — Low Modular Bouclé Sofa, Sewn Throw Pillows, Knit Throw, Floor Lamp
  //    (coffee table removed so the lounge reads open & airy behind the desk chair)
  // ============================================================================
  const loungeGroup = new Group();
  loungeGroup.name = 'studio-sofa-lounge';

  const sofaGroup = new Group();
  sofaGroup.name = 'studio-sofa';
  sofaGroup.position.set(-1.0, loungeRugTopY, 19.2);
  sofaGroup.rotation.y = Math.PI;

  const boucleMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#ddd3c3',
    map: textures.boucle,
    bumpMap: textures.boucle,
    bumpScale: 0.022,
    roughness: 0.96,
    metalness: 0.0,
    sheen: 0.8,
    sheenColor: new Color('#fff3e0'),
    sheenRoughness: 0.82,
  })), { rimColor: '#fff4e2', rimStrength: 0.16, rimPower: 2.6 });
  const pipingMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#cfc3b0',
    map: textures.linen,
    roughness: 0.9,
    sheen: 0.5,
    sheenColor: new Color('#fff0d8'),
  })), { rimColor: '#fff4e2', rimStrength: 0.12, rimPower: 2.8 });

  // Recessed dark-walnut plinth so the upholstered body appears to float
  const sofaPlinth = new Mesh(roundedTimberBox(14.2, 0.52, 4.7, 0.06, 2), walnutMat);
  sofaPlinth.position.y = 0.30;
  sofaPlinth.castShadow = shadow;
  sofaPlinth.receiveShadow = shadow;
  sofaGroup.add(sofaPlinth);

  // Upholstered deck, back frame and rounded track arms
  const sofaDeck = new Mesh(createSoftCushionGeometry(track, 15.2, 1.30, 5.4, {
    radius: 0.42, puff: 0.02, bulge: 0.03, wrinkle: 0.008, segs: 8, seed: 11,
  }), boucleMat);
  sofaDeck.position.y = 1.20;
  sofaDeck.castShadow = shadow;
  sofaDeck.receiveShadow = shadow;
  sofaGroup.add(sofaDeck);

  const sofaBackFrame = new Mesh(createSoftCushionGeometry(track, 12.9, 2.9, 1.15, {
    radius: 0.48, puff: 0.05, bulge: 0.06, wrinkle: 0.01, segs: 8, seed: 12,
  }), boucleMat);
  sofaBackFrame.position.set(0, 3.15, -2.12);
  sofaBackFrame.castShadow = shadow;
  sofaGroup.add(sofaBackFrame);

  const sofaArmGeo = createSoftCushionGeometry(track, 1.25, 3.05, 5.4, {
    radius: 0.58, puff: 0.08, bulge: 0.05, wrinkle: 0.012, segs: 8, seed: 13,
  });
  for (const ax of [-6.98, 6.98]) {
    const arm = new Mesh(sofaArmGeo, boucleMat);
    arm.position.set(ax, 2.38, 0);
    arm.castShadow = shadow;
    arm.receiveShadow = shadow;
    sofaGroup.add(arm);
  }

  // Three deep seat cushions (soft sit-in sag + waterfall nose) with piped welt seams
  const seatW = 4.16;
  const seatH = 1.16;
  const seatD = 4.25;
  function addWeltPiping(parent, w, d, y, z, x = 0) {
    const r = 0.36;
    const pts = [];
    const hw = w / 2 - 0.02;
    const hd = d / 2 - 0.02;
    const corners = [[hw, hd], [-hw, hd], [-hw, -hd], [hw, -hd]];
    corners.forEach(([cx, cz], k) => {
      const a0 = (k * Math.PI) / 2;
      for (let s = 0; s <= 4; s += 1) {
        const a = a0 + (s / 4) * (Math.PI / 2);
        pts.push(new Vector3(cx - Math.sign(cx) * r + Math.cos(a) * r, 0, cz - Math.sign(cz) * r + Math.sin(a) * r));
      }
    });
    const tube = new Mesh(track(new TubeGeometry(new CatmullRomCurve3(pts, true, 'centripetal'), 96, 0.035, 6, true)), pipingMat);
    tube.position.set(x, y, z);
    parent.add(tube);
    return tube;
  }
  [-4.30, 0, 4.30].forEach((cx, idx) => {
    const cushion = new Mesh(createSoftCushionGeometry(track, seatW, seatH, seatD, {
      radius: 0.34,
      puff: 0.10,
      bulge: 0.05,
      sag: 0.09,
      sagCenterX: idx === 1 ? 0 : (idx === 0 ? 0.3 : -0.3),
      waterfall: 0.16,
      wrinkle: 0.016,
      segs: 10,
      seed: 20 + idx,
    }), boucleMat);
    cushion.position.set(cx, 2.42, 0.42);
    cushion.castShadow = shadow;
    cushion.receiveShadow = shadow;
    sofaGroup.add(cushion);
    addWeltPiping(sofaGroup, seatW - 0.06, seatD - 0.06, 2.42 + seatH / 2 + 0.02, 0.42, cx);

    const backCushion = new Mesh(createSoftCushionGeometry(track, 4.12, 2.62, 1.30, {
      radius: 0.42,
      puff: 0.12,
      bulge: 0.14,
      wrinkle: 0.02,
      segs: 10,
      seed: 30 + idx,
    }), boucleMat);
    backCushion.position.set(cx, 4.30, -1.30);
    backCushion.rotation.x = -0.16;
    backCushion.castShadow = shadow;
    sofaGroup.add(backCushion);
  });

  // Sewn throw pillows (linen, velvet, bouclé & striped lumbar) leaning against the back
  const terracottaLinenMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#c06c45',
    map: textures.linen,
    bumpMap: textures.linen,
    bumpScale: 0.012,
    roughness: 0.9,
    sheen: 0.4,
    sheenColor: new Color('#ffd8be'),
    sheenRoughness: 0.7,
  })), { rimColor: '#ffe3c8', rimStrength: 0.14, rimPower: 2.6 });
  const sageVelvetMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#61756a',
    roughness: 0.62,
    sheen: 1.0,
    sheenColor: new Color('#d8eadc'),
    sheenRoughness: 0.32,
  })), { rimColor: '#e6f2e8', rimStrength: 0.18, rimPower: 2.2 });
  const oatBoucleMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#efe7da',
    map: textures.boucle,
    bumpMap: textures.boucle,
    bumpScale: 0.03,
    roughness: 0.97,
    sheen: 0.7,
    sheenColor: new Color('#ffffff'),
    sheenRoughness: 0.85,
  })), { rimColor: '#fffaf0', rimStrength: 0.14, rimPower: 2.6 });
  const stripeCottonMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#ffffff',
    map: textures.stripe,
    bumpMap: textures.linen,
    bumpScale: 0.01,
    roughness: 0.88,
    sheen: 0.3,
    sheenColor: new Color('#fff2e0'),
  })), { rimColor: '#fff2e0', rimStrength: 0.12, rimPower: 2.6 });

  const pillowSpecs = [
    { w: 2.25, h: 2.25, t: 0.82, mat: terracottaLinenMat, pos: [-5.12, 4.12, 0.04], rot: [-0.30, 0.30, -0.10], seed: 1 },
    { w: 2.05, h: 2.05, t: 0.78, mat: sageVelvetMat, pos: [-3.55, 3.98, 0.24], rot: [-0.34, 0.08, 0.14], seed: 2 },
    { w: 2.15, h: 2.15, t: 0.86, mat: oatBoucleMat, pos: [5.02, 4.10, 0.04], rot: [-0.30, -0.30, 0.09], seed: 3 },
    { w: 2.90, h: 1.40, t: 0.62, mat: stripeCottonMat, pos: [3.05, 3.80, 0.42], rot: [-0.26, -0.10, -0.04], seed: 4 },
  ];
  for (const spec of pillowSpecs) {
    const { geometry, pipingGeometry } = createThrowPillowGeometry(track, spec.w, spec.h, spec.t, {
      seg: 30,
      pinch: 0.085,
      crease: 0.07,
      seed: spec.seed,
    });
    const pillow = new Group();
    pillow.name = 'studio-throw-pillow';
    const body = new Mesh(geometry, spec.mat);
    body.castShadow = shadow;
    body.receiveShadow = shadow;
    pillow.add(body);
    if (pipingGeometry) {
      const welt = new Mesh(pipingGeometry, spec.mat);
      pillow.add(welt);
    }
    pillow.position.set(...spec.pos);
    pillow.rotation.set(...spec.rot);
    sofaGroup.add(pillow);
  }

  // Chunky hand-knit throw draped over the left arm (tessellated cloth with soft folds)
  const throwKnitMat = applyWarmCraftShading(track(new MeshPhysicalMaterial({
    color: '#8a9a8e',
    map: textures.knit,
    bumpMap: textures.knit,
    bumpScale: 0.035,
    roughness: 0.95,
    side: DoubleSide,
    sheen: 0.6,
    sheenColor: new Color('#e8f2ea'),
    sheenRoughness: 0.8,
  })), { rimColor: '#eef6ee', rimStrength: 0.16, rimPower: 2.4 });
  {
    const segA = 40;
    const segB = 18;
    const drapeW = 3.6;
    const tPos = [];
    const tUv = [];
    const tIdx = [];
    // Profile: seat side (inner, s=0) → over the rounded arm top → hanging down outside (s=1)
    const armX = -6.98;
    const armTop = 2.38 + 3.05 / 2 + 0.28;
    const drapeCurve = new CatmullRomCurve3([
      new Vector3(armX + 1.30, 3.20, 0),
      new Vector3(armX + 0.78, 3.32, 0),
      new Vector3(armX + 0.50, 3.86, 0),
      new Vector3(armX + 0.12, armTop + 0.04, 0),
      new Vector3(armX - 0.42, armTop - 0.06, 0),
      new Vector3(armX - 0.72, armTop - 0.55, 0),
      new Vector3(armX - 0.78, armTop - 1.60, 0),
      new Vector3(armX - 0.75, armTop - 2.75, 0),
    ], false, 'centripetal');
    const tmpP = new Vector3();
    for (let j = 0; j <= segB; j++) {
      const v = j / segB;
      const zz = (v - 0.5) * drapeW + 0.25;
      for (let i = 0; i <= segA; i++) {
        const s = i / segA;
        drapeCurve.getPointAt(s, tmpP);
        const x = tmpP.x;
        const y = tmpP.y;
        const fold = Math.sin(v * Math.PI * 4.0 + s * 1.5) * 0.08 * Math.min(1, s * 2.2);
        const hang = s > 0.5 ? Math.sin(v * Math.PI * 3.0) * 0.12 * ((s - 0.5) / 0.5) : 0;
        tPos.push(x - fold - hang, y + Math.abs(fold) * 0.25, zz + Math.sin(s * 9.0 + v * 2.0) * 0.03);
        tUv.push(s * 2.2, v * 2.2);
      }
    }
    for (let j = 0; j < segB; j++) {
      for (let i = 0; i < segA; i++) {
        const a = j * (segA + 1) + i;
        const b = a + 1;
        const c = a + segA + 1;
        const d = c + 1;
        tIdx.push(a, d, b, a, c, d);
      }
    }
    const throwGeo = new BufferGeometry();
    throwGeo.setAttribute('position', new Float32BufferAttribute(tPos, 3));
    throwGeo.setAttribute('uv', new Float32BufferAttribute(tUv, 2));
    throwGeo.setIndex(tIdx);
    throwGeo.computeVertexNormals();
    const throwBlanket = new Mesh(track(throwGeo), throwKnitMat);
    throwBlanket.name = 'studio-knit-throw';
    throwBlanket.castShadow = shadow;
    throwBlanket.receiveShadow = shadow;
    sofaGroup.add(throwBlanket);
  }

  loungeGroup.add(sofaGroup);
  addContactShadow(loungeGroup, -1.0, loungeRugTopY + 0.003, 19.2, 16.0, 6.0, 0.38);

  const floorLamp = new Group();
  floorLamp.name = 'studio-floor-lamp';
  floorLamp.position.set(8.85, floorY, 18.8);

  const flBase = new Mesh(createTurnedVesselGeometry(track, [
    [0, 0],
    [1.18, 0],
    [1.22, 0.08],
    [1.06, 0.18],
    [0.26, 0.24],
    [0, 0.24],
  ], 36), brassMat);
  floorLamp.add(flBase);

  const flStem = new Mesh(track(new CylinderGeometry(0.085, 0.11, 13.4, 16)), brassMat);
  flStem.position.y = 6.85;
  flStem.castShadow = shadow;
  floorLamp.add(flStem);

  const flShade = new Mesh(createTurnedVesselGeometry(track, [
    [1.96, 0],
    [1.76, 0.95],
    [1.52, 1.95],
    [1.34, 2.72],
    [1.28, 2.72],
    [1.48, 1.90],
    [1.90, 0],
  ], 36), floorLampShadeMat);
  flShade.position.y = 12.05;
  floorLamp.add(flShade);

  const flFinial = new Mesh(track(new SphereGeometry(0.16, 16, 12)), brassMat);
  flFinial.position.y = 14.96;
  floorLamp.add(flFinial);

  loungeGroup.add(floorLamp);
  addContactShadow(loungeGroup, 8.85, floorY + 0.005, 18.8, 2.8, 2.8, 0.36);

  roomGroup.add(loungeGroup);
  root.add(roomGroup);

  // ============================================================================
  // 7. JOINED SOLID-OAK ARCHITECTURAL DESK + ORGANIC COMPANION ENSEMBLE (`y = 0`)
  // ============================================================================
  const deskGroup = new Group();
  deskGroup.name = 'studio-desk';

  const deskW = 14.2;
  const deskD = 6.5;
  const deskThick = 0.28;
  const deskZ = -0.24;

  // Joined 4-Plank Solid White-Oak Butcher-Block Tabletop (`RoundedBoxGeometry` + UV grain)
  const plankCount = 4;
  const plankGap = 0.008;
  const plankDepth = (deskD - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = roundedTimberBox(deskW, deskThick, plankDepth, 0.036, 3);
  for (let i = 0; i < plankCount; i++) {
    const pz = deskZ - deskD / 2 + plankDepth / 2 + i * (plankDepth + plankGap);
    const plankMat = i % 2 === 0 ? deskMat : deskEdgeMat;
    const plank = new Mesh(plankGeo, plankMat);
    plank.position.set(0, -deskThick / 2, pz);
    plank.castShadow = shadow;
    plank.receiveShadow = shadow;
    deskGroup.add(plank);
  }

  // Brushed-Brass Recessed Rear Cable Grommet
  const grommetRing = new Mesh(track(new CylinderGeometry(0.16, 0.16, 0.008, 28)), brassMat);
  grommetRing.position.set(-1.02, 0.003, -2.88);
  deskGroup.add(grommetRing);
  const grommetCore = new Mesh(track(new CylinderGeometry(0.125, 0.125, 0.010, 24)), darkWellMat);
  grommetCore.position.set(-1.02, 0.004, -2.88);
  deskGroup.add(grommetCore);

  // Left Turned Solid-Oak Tapered Trestle Legs + Beveled Stretcher (`floorY = -7.4`)
  const legLen = Math.abs(floorY) - deskThick;
  const deskLegGeo = track(new CylinderGeometry(0.22, 0.14, legLen, 20));
  for (const lz of [deskZ - 2.55, deskZ + 2.55]) {
    const leg = new Mesh(deskLegGeo, oakWoodMat);
    leg.position.set(-deskW / 2 + 0.78, -deskThick - legLen / 2, lz);
    leg.castShadow = shadow;
    leg.receiveShadow = shadow;
    deskGroup.add(leg);
  }
  const legStretcher = new Mesh(roundedTimberBox(0.22, 0.26, 5.1, 0.04, 2), oakWoodMat);
  legStretcher.position.set(-deskW / 2 + 0.78, floorY + 1.65, deskZ);
  deskGroup.add(legStretcher);

  // Right 3-Drawer Solid-Oak Pedestal Cabinet with Turned Brass Bar Pulls
  const cabW = 3.65;
  const cabH = legLen;
  const cabD = 5.7;
  const cabX = deskW / 2 - cabW / 2 - 0.48;
  const cabBody = new Mesh(roundedTimberBox(cabW, cabH, cabD, 0.05, 3), oakWoodMat);
  cabBody.position.set(cabX, -deskThick - cabH / 2, deskZ);
  cabBody.castShadow = shadow;
  cabBody.receiveShadow = shadow;
  deskGroup.add(cabBody);

  const drawerH = (cabH - 0.48) / 3;
  const drawerFrontGeo = roundedTimberBox(cabW - 0.22, drawerH - 0.08, 0.09, 0.025, 2);
  const handleBarGeo = track(new CylinderGeometry(0.026, 0.026, 0.96, 14));
  handleBarGeo.rotateZ(Math.PI / 2);
  for (let d = 0; d < 3; d++) {
    const dy = -deskThick - 0.18 - drawerH / 2 - d * (drawerH + 0.08);
    const drawerFront = new Mesh(drawerFrontGeo, deskMat);
    drawerFront.position.set(cabX, dy, deskZ + cabD / 2 + 0.045);
    deskGroup.add(drawerFront);

    const handle = new Mesh(handleBarGeo, brassMat);
    handle.position.set(cabX, dy + 0.12, deskZ + cabD / 2 + 0.13);
    deskGroup.add(handle);
  }

  // Stitched Merino Wool-Felt Desk Pad + Cognac Saddle-Leather Corner Tag (`padTopY = 0.0175`)
  const padW = 3.96;
  const padD = 2.56;
  const padTopY = 0.0175;
  const padShape = createRoundedSlabShape(padW, padD, 0.15);
  const padGeo = track(new ExtrudeGeometry(padShape, {
    depth: 0.011,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 16,
  }));
  padGeo.rotateX(-Math.PI / 2);
  const deskPad = new Mesh(padGeo, deskPadMat);
  deskPad.name = 'studio-desk-pad';
  deskPad.position.set(0, 0.003, 0.14);
  deskPad.receiveShadow = shadow;
  deskGroup.add(deskPad);

  const leatherTagMat = track(new MeshStandardMaterial({
    color: '#94502e',
    bumpMap: textures.linen,
    bumpScale: 0.004,
    roughness: 0.60,
    metalness: 0.05,
  }));
  const leatherTag = new Mesh(track(new RoundedBoxGeometry(0.26, 0.012, 0.13, 2, 0.004)), leatherTagMat);
  leatherTag.position.set(padW / 2 - 0.28, padTopY + 0.004, 0.14 + padD / 2 - 0.16);
  deskGroup.add(leatherTag);

  // Soft Radial Contact AO Shadow beneath Studio Laptop (above wool-felt pad)
  addContactShadow(deskGroup, 0, padTopY + 0.001, 0.08, 3.22, 2.26, 0.34);

  // ----------------------------------------------------------------------------
  // 7a. Left Wing — Minimalist Architectural Task Lamp in Warm Muted Pewter & Alabaster
  // ----------------------------------------------------------------------------
  const sculptedLamp = createSculptedBankersLamp(track, shadow);
  const lampGroup = sculptedLamp.group;
  lampGroup.position.set(-2.46, 0, -0.82);
  lampGroup.rotation.y = 0.30;
  deskGroup.add(lampGroup);
  addContactShadow(deskGroup, -2.46, 0.001, -0.82, 0.78, 0.78, 0.34);

  // ----------------------------------------------------------------------------
  // 7b. Upper-Right Desk — Interactive Mechanical 3×3×3 Rubik's Cube (`魔方`)
  // ----------------------------------------------------------------------------
  const rubiksCube = createPhotorealisticRubiksCube(track, shadow, textures.plaster);
  const rubiksCubeGroup = rubiksCube.group;
  rubiksCubeGroup.position.set(2.78, 0, -1.52);
  rubiksCubeGroup.rotation.y = -0.52;
  deskGroup.add(rubiksCubeGroup);
  addContactShadow(deskGroup, 2.78, 0.001, -1.52, 0.72, 0.72, 0.36, -0.52);

  root.add(deskGroup);

  // ----------------------------------------------------------------------------
  // 7e. Maxime Heckel–Inspired Volumetric Sunbeams
  // ----------------------------------------------------------------------------
  const volumetricBeams = createVolumetricSunbeams(track);
  root.add(volumetricBeams.group);

  // ============================================================================
  // 8. MINIMALIST ANODIZED ALUMINUM STUDIO LAPTOP (Zero Brand Emblems)
  // ============================================================================
  const macbookGroup = new Group();
  macbookGroup.name = 'studio-laptop';
  macbookGroup.position.set(0, padTopY, 0.08);

  const baseW = 3.04;
  const baseD = 2.12;
  const baseH = 0.054;
  const cornerR = 0.11;

  // Four low-profile elastomer feet
  const footGeo = track(new CylinderGeometry(0.085, 0.085, 0.010, 20));
  for (const [fx, fz] of [
    [-1.24, -0.82],
    [1.24, -0.82],
    [-1.24, 0.82],
    [1.24, 0.82],
  ]) {
    const foot = new Mesh(footGeo, footMat);
    foot.position.set(fx, 0.005, fz);
    macbookGroup.add(foot);
  }

  // Unibody Aluminum Base Slab
  const baseShape = createRoundedSlabShape(baseW, baseD, cornerR);
  const baseGeo = track(new ExtrudeGeometry(baseShape, {
    depth: baseH - 0.012,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 3,
    curveSegments: 16,
  }));
  baseGeo.rotateX(-Math.PI / 2);
  const baseMesh = new Mesh(baseGeo, aluminumBodyMat);
  baseMesh.position.y = 0.014;
  baseMesh.castShadow = shadow;
  baseMesh.receiveShadow = shadow;
  macbookGroup.add(baseMesh);

  // Front thumb-scoop lip indent
  const scoopGeo = track(new BoxGeometry(0.46, 0.018, 0.028));
  const scoopMesh = new Mesh(scoopGeo, aluminumChamferMat);
  scoopMesh.position.set(0, baseH + 0.004, baseD / 2 - 0.004);
  macbookGroup.add(scoopMesh);

  // Side I/O Ports: Left power + LED + 2x USB-C; Right 3.5mm Audio
  const powerPort = new Mesh(track(new BoxGeometry(0.012, 0.016, 0.11)), portSlotMat);
  powerPort.position.set(-baseW / 2 - 0.002, 0.038, -0.68);
  macbookGroup.add(powerPort);

  const powerLed = new Mesh(track(new CircleGeometry(0.0045, 12)), powerLedMat);
  powerLed.rotation.y = -Math.PI / 2;
  powerLed.position.set(-baseW / 2 - 0.0085, 0.038, -0.68);
  macbookGroup.add(powerLed);

  for (const pz of [-0.46, -0.28]) {
    const usbc = new Mesh(track(new BoxGeometry(0.012, 0.013, 0.072)), portSlotMat);
    usbc.position.set(-baseW / 2 - 0.002, 0.038, pz);
    macbookGroup.add(usbc);
  }
  const audioJack = new Mesh(track(new CylinderGeometry(0.007, 0.007, 0.014, 14)), portSlotMat);
  audioJack.rotation.z = Math.PI / 2;
  audioJack.position.set(baseW / 2 + 0.002, 0.038, -0.44);
  macbookGroup.add(audioJack);

  // Recessed Matte-Black Keyboard Well & Subtle Backlight Plane
  const wellW = 2.66;
  const wellD = 1.02;
  const wellY = baseH + 0.009;
  const wellZ = -0.34;
  const wellMesh = new Mesh(track(new PlaneGeometry(wellW, wellD)), darkWellMat);
  wellMesh.rotation.x = -Math.PI / 2;
  wellMesh.position.set(0, wellY, wellZ);
  wellMesh.receiveShadow = shadow;
  macbookGroup.add(wellMesh);

  const backlightMesh = new Mesh(track(new PlaneGeometry(wellW - 0.03, wellD - 0.03)), keyBacklightMat);
  backlightMesh.rotation.x = -Math.PI / 2;
  backlightMesh.position.set(0, wellY + 0.0008, wellZ);
  macbookGroup.add(backlightMesh);

  // 78 Sculpted Beveled Chiclet Keys (with Inverted-T Split Arrows & Laser-Etched Vector Icons/Legends)
  const innerKeySpan = wellW - 0.08;
  const keyGap = 0.022;
  const kbZMin = -0.835;
  const kbZMax = 0.170;
  const kbZSpan = kbZMax - kbZMin;

  const rowSpecs = [
    {
      z: -0.76,
      h: 0.115,
      keys: [
        { u: 1.45, kind: 'corner-bl', label: 'esc' },
        { u: 1, kind: 'fn-media', icon: 'sun-dim', sub: 'F1' },
        { u: 1, kind: 'fn-media', icon: 'sun-bright', sub: 'F2' },
        { u: 1, kind: 'fn-media', icon: 'expose', sub: 'F3' },
        { u: 1, kind: 'fn-media', icon: 'search', sub: 'F4' },
        { u: 1, kind: 'fn-media', icon: 'mic', sub: 'F5' },
        { u: 1, kind: 'fn-media', icon: 'moon', sub: 'F6' },
        { u: 1, kind: 'fn-media', icon: 'prev', sub: 'F7' },
        { u: 1, kind: 'fn-media', icon: 'play', sub: 'F8' },
        { u: 1, kind: 'fn-media', icon: 'next', sub: 'F9' },
        { u: 1, kind: 'fn-media', icon: 'vol-mute', sub: 'F10' },
        { u: 1, kind: 'fn-media', icon: 'vol-down', sub: 'F11' },
        { u: 1, kind: 'fn-media', icon: 'vol-up', sub: 'F12' },
        { u: 1.05, kind: 'power', icon: 'power' },
      ],
    },
    {
      z: -0.60,
      h: 0.145,
      keys: [
        { u: 1, kind: 'dual', top: '~', bottom: '`' },
        { u: 1, kind: 'dual', top: '!', bottom: '1' },
        { u: 1, kind: 'dual', top: '@', bottom: '2' },
        { u: 1, kind: 'dual', top: '#', bottom: '3' },
        { u: 1, kind: 'dual', top: '$', bottom: '4' },
        { u: 1, kind: 'dual', top: '%', bottom: '5' },
        { u: 1, kind: 'dual', top: '^', bottom: '6' },
        { u: 1, kind: 'dual', top: '&', bottom: '7' },
        { u: 1, kind: 'dual', top: '*', bottom: '8' },
        { u: 1, kind: 'dual', top: '(', bottom: '9' },
        { u: 1, kind: 'dual', top: ')', bottom: '0' },
        { u: 1, kind: 'dual', top: '_', bottom: '-' },
        { u: 1, kind: 'dual', top: '+', bottom: '=' },
        { u: 1.5, kind: 'mod-right', icon: 'backspace', label: 'delete' },
      ],
    },
    {
      z: -0.43,
      h: 0.145,
      keys: [
        { u: 1.45, kind: 'mod-left', icon: 'tab', label: 'tab' },
        { u: 1, kind: 'alpha', label: 'Q' },
        { u: 1, kind: 'alpha', label: 'W' },
        { u: 1, kind: 'alpha', label: 'E' },
        { u: 1, kind: 'alpha', label: 'R' },
        { u: 1, kind: 'alpha', label: 'T' },
        { u: 1, kind: 'alpha', label: 'Y' },
        { u: 1, kind: 'alpha', label: 'U' },
        { u: 1, kind: 'alpha', label: 'I' },
        { u: 1, kind: 'alpha', label: 'O' },
        { u: 1, kind: 'alpha', label: 'P' },
        { u: 1, kind: 'dual', top: '{', bottom: '[' },
        { u: 1, kind: 'dual', top: '}', bottom: ']' },
        { u: 1.05, kind: 'dual', top: '|', bottom: '\\' },
      ],
    },
    {
      z: -0.26,
      h: 0.145,
      keys: [
        { u: 1.75, kind: 'mod-left', icon: 'caps', label: 'caps' },
        { u: 1, kind: 'alpha', label: 'A' },
        { u: 1, kind: 'alpha', label: 'S' },
        { u: 1, kind: 'alpha', label: 'D' },
        { u: 1, kind: 'alpha', label: 'F', homing: true },
        { u: 1, kind: 'alpha', label: 'G' },
        { u: 1, kind: 'alpha', label: 'H' },
        { u: 1, kind: 'alpha', label: 'J', homing: true },
        { u: 1, kind: 'alpha', label: 'K' },
        { u: 1, kind: 'alpha', label: 'L' },
        { u: 1, kind: 'dual', top: ':', bottom: ';' },
        { u: 1, kind: 'dual', top: '"', bottom: "'" },
        { u: 1.75, kind: 'mod-right', icon: 'return', label: 'return' },
      ],
    },
    {
      z: -0.09,
      h: 0.145,
      keys: [
        { u: 2.25, kind: 'mod-left', icon: 'shift', label: 'shift' },
        { u: 1, kind: 'alpha', label: 'Z' },
        { u: 1, kind: 'alpha', label: 'X' },
        { u: 1, kind: 'alpha', label: 'C' },
        { u: 1, kind: 'alpha', label: 'V' },
        { u: 1, kind: 'alpha', label: 'B' },
        { u: 1, kind: 'alpha', label: 'N' },
        { u: 1, kind: 'alpha', label: 'M' },
        { u: 1, kind: 'dual', top: '<', bottom: ',' },
        { u: 1, kind: 'dual', top: '>', bottom: '.' },
        { u: 1, kind: 'dual', top: '?', bottom: '/' },
        { u: 2.25, kind: 'mod-right', icon: 'shift', label: 'shift' },
      ],
    },
    {
      z: 0.08,
      h: 0.150,
      keys: [
        { u: 1.1, kind: 'fn', icon: 'globe', label: 'fn' },
        { u: 1.1, kind: 'mod-center', icon: 'ctrl', label: 'control' },
        { u: 1.1, kind: 'mod-center', icon: 'option', label: 'option' },
        { u: 1.35, kind: 'mod-center', icon: 'diamond', label: 'super' },
        { u: 5.2, kind: 'space', label: '' },
        { u: 1.35, kind: 'mod-center', icon: 'diamond', label: 'super' },
        { u: 1.1, kind: 'mod-center', icon: 'option', label: 'option' },
        { u: 1.0, kind: 'arrow-half', dir: 'left' },
        { u: 1.0, kind: 'arrow-split' },
        { u: 1.0, kind: 'arrow-half', dir: 'right' },
      ],
    },
  ];

  const keyRects = [];
  for (const row of rowSpecs) {
    const totalUnits = row.keys.reduce((sum, spec) => sum + spec.u, 0);
    const availableW = innerKeySpan - keyGap * (row.keys.length - 1);
    let cursorX = -innerKeySpan / 2;
    for (const spec of row.keys) {
      const kw = (spec.u / totalUnits) * availableW;
      const cx = cursorX + kw / 2;
      if (spec.kind === 'arrow-split') {
        const halfH = (row.h - 0.012) * 0.5;
        keyRects.push({ x: cx, z: row.z - (halfH + 0.012) * 0.5, w: kw, d: halfH, kind: 'arrow', dir: 'up' });
        keyRects.push({ x: cx, z: row.z + (halfH + 0.012) * 0.5, w: kw, d: halfH, kind: 'arrow', dir: 'down' });
      } else if (spec.kind === 'arrow-half') {
        const halfH = (row.h - 0.012) * 0.5;
        keyRects.push({ x: cx, z: row.z + (halfH + 0.012) * 0.5, w: kw, d: halfH, kind: 'arrow', dir: spec.dir });
      } else {
        keyRects.push({ ...spec, x: cx, z: row.z, w: kw, d: row.h });
      }
      cursorX += kw + keyGap;
    }
  }

  const KB_TEX_W = 1024;
  const KB_TEX_H = 512;
  const KB_PAD_X = 16;
  const KB_PAD_Y = 14;
  const worldToKbPxX = wx => KB_PAD_X + ((wx + innerKeySpan / 2) / innerKeySpan) * (KB_TEX_W - KB_PAD_X * 2);
  const worldToKbPxY = wz => KB_PAD_Y + ((wz - kbZMin) / kbZSpan) * (KB_TEX_H - KB_PAD_Y * 2);

  function drawKeyVectorIcon(ctx, icon, cx, cy, s) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(1.8, s * 0.125);

    if (icon === 'sun-dim' || icon === 'sun-bright') {
      const coreR = icon === 'sun-bright' ? s * 0.25 : s * 0.19;
      const rayIn = icon === 'sun-bright' ? s * 0.36 : s * 0.30;
      const rayOut = icon === 'sun-bright' ? s * 0.52 : s * 0.40;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i += 1) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rayIn, Math.sin(a) * rayIn);
        ctx.lineTo(Math.cos(a) * rayOut, Math.sin(a) * rayOut);
        ctx.stroke();
      }
    } else if (icon === 'expose') {
      ctx.strokeRect(-s * 0.48, -s * 0.32, s * 0.46, s * 0.34);
      ctx.strokeRect(s * 0.06, -s * 0.38, s * 0.42, s * 0.30);
      ctx.strokeRect(-s * 0.18, s * 0.08, s * 0.52, s * 0.30);
    } else if (icon === 'search') {
      ctx.beginPath();
      ctx.arc(-s * 0.08, -s * 0.08, s * 0.30, 0, Math.PI * 2);
      ctx.moveTo(s * 0.14, s * 0.14);
      ctx.lineTo(s * 0.40, s * 0.40);
      ctx.stroke();
    } else if (icon === 'mic') {
      ctx.beginPath();
      ctx.roundRect?.(-s * 0.16, -s * 0.42, s * 0.32, s * 0.52, s * 0.15);
      if (!ctx.roundRect) ctx.rect(-s * 0.16, -s * 0.42, s * 0.32, s * 0.52);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -s * 0.12, s * 0.30, 0, Math.PI);
      ctx.moveTo(0, s * 0.18);
      ctx.lineTo(0, s * 0.42);
      ctx.moveTo(-s * 0.20, s * 0.42);
      ctx.lineTo(s * 0.20, s * 0.42);
      ctx.stroke();
    } else if (icon === 'moon') {
      ctx.beginPath();
      ctx.arc(s * 0.05, 0, s * 0.36, 0.65, Math.PI * 2 - 0.65);
      ctx.arc(s * 0.24, -s * 0.08, s * 0.28, Math.PI * 2 - 0.85, 0.85, true);
      ctx.closePath();
      ctx.stroke();
    } else if (icon === 'prev' || icon === 'next') {
      const dir = icon === 'next' ? 1 : -1;
      for (const ox of [-s * 0.22 * dir, s * 0.18 * dir]) {
        ctx.beginPath();
        ctx.moveTo(ox - dir * s * 0.16, -s * 0.26);
        ctx.lineTo(ox + dir * s * 0.18, 0);
        ctx.lineTo(ox - dir * s * 0.16, s * 0.26);
        ctx.closePath();
        ctx.fill();
      }
    } else if (icon === 'play') {
      ctx.beginPath();
      ctx.moveTo(-s * 0.36, -s * 0.28);
      ctx.lineTo(-s * 0.02, 0);
      ctx.lineTo(-s * 0.36, s * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(s * 0.10, -s * 0.28, s * 0.10, s * 0.56);
      ctx.fillRect(s * 0.28, -s * 0.28, s * 0.10, s * 0.56);
    } else if (icon === 'vol-mute' || icon === 'vol-down' || icon === 'vol-up') {
      ctx.beginPath();
      ctx.moveTo(-s * 0.40, -s * 0.14);
      ctx.lineTo(-s * 0.22, -s * 0.14);
      ctx.lineTo(-s * 0.02, -s * 0.32);
      ctx.lineTo(-s * 0.02, s * 0.32);
      ctx.lineTo(-s * 0.22, s * 0.14);
      ctx.lineTo(-s * 0.40, s * 0.14);
      ctx.closePath();
      ctx.fill();
      if (icon === 'vol-down' || icon === 'vol-up') {
        ctx.beginPath();
        ctx.arc(s * 0.02, 0, s * 0.22, -0.75, 0.75);
        ctx.stroke();
      }
      if (icon === 'vol-up') {
        ctx.beginPath();
        ctx.arc(s * 0.02, 0, s * 0.40, -0.82, 0.82);
        ctx.stroke();
      }
    } else if (icon === 'power') {
      ctx.beginPath();
      ctx.arc(0, s * 0.04, s * 0.36, -Math.PI * 0.28, Math.PI * 1.28);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.42);
      ctx.lineTo(0, s * 0.02);
      ctx.stroke();
    } else if (icon === 'globe') {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.38, 0, Math.PI * 2);
      ctx.moveTo(-s * 0.38, 0);
      ctx.lineTo(s * 0.38, 0);
      ctx.ellipse(0, 0, s * 0.18, s * 0.38, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (icon === 'ctrl') {
      ctx.beginPath();
      ctx.moveTo(-s * 0.34, s * 0.14);
      ctx.lineTo(0, -s * 0.20);
      ctx.lineTo(s * 0.34, s * 0.14);
      ctx.stroke();
    } else if (icon === 'option') {
      ctx.beginPath();
      ctx.moveTo(-s * 0.40, -s * 0.20);
      ctx.lineTo(-s * 0.10, -s * 0.20);
      ctx.lineTo(s * 0.14, s * 0.22);
      ctx.lineTo(s * 0.42, s * 0.22);
      ctx.moveTo(s * 0.08, -s * 0.20);
      ctx.lineTo(s * 0.40, -s * 0.20);
      ctx.stroke();
    } else if (icon === 'diamond') {
      // Neutral 4-facet geometric prism emblem (zero Apple looped-square trademark)
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.40);
      ctx.lineTo(s * 0.40, 0);
      ctx.lineTo(0, s * 0.40);
      ctx.lineTo(-s * 0.40, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.11, 0, Math.PI * 2);
      ctx.fill();
    } else if (icon === 'backspace') {
      ctx.beginPath();
      ctx.moveTo(-s * 0.44, 0);
      ctx.lineTo(-s * 0.16, -s * 0.28);
      ctx.lineTo(s * 0.42, -s * 0.28);
      ctx.lineTo(s * 0.42, s * 0.28);
      ctx.lineTo(-s * 0.16, s * 0.28);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.02, -s * 0.12);
      ctx.lineTo(s * 0.22, s * 0.12);
      ctx.moveTo(s * 0.22, -s * 0.12);
      ctx.lineTo(-s * 0.02, s * 0.12);
      ctx.stroke();
    } else if (icon === 'tab') {
      ctx.beginPath();
      ctx.moveTo(-s * 0.38, 0);
      ctx.lineTo(s * 0.28, 0);
      ctx.moveTo(s * 0.06, -s * 0.22);
      ctx.lineTo(s * 0.30, 0);
      ctx.lineTo(s * 0.06, s * 0.22);
      ctx.moveTo(s * 0.38, -s * 0.26);
      ctx.lineTo(s * 0.38, s * 0.26);
      ctx.stroke();
    } else if (icon === 'caps') {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.36);
      ctx.lineTo(s * 0.34, 0);
      ctx.lineTo(s * 0.14, 0);
      ctx.lineTo(s * 0.14, s * 0.20);
      ctx.lineTo(-s * 0.14, s * 0.20);
      ctx.lineTo(-s * 0.14, 0);
      ctx.lineTo(-s * 0.34, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.fillRect(-s * 0.14, s * 0.28, s * 0.28, s * 0.09);
    } else if (icon === 'shift') {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.36);
      ctx.lineTo(s * 0.36, s * 0.02);
      ctx.lineTo(s * 0.15, s * 0.02);
      ctx.lineTo(s * 0.15, s * 0.32);
      ctx.lineTo(-s * 0.15, s * 0.32);
      ctx.lineTo(-s * 0.15, s * 0.02);
      ctx.lineTo(-s * 0.36, s * 0.02);
      ctx.closePath();
      ctx.stroke();
    } else if (icon === 'return') {
      ctx.beginPath();
      ctx.moveTo(s * 0.36, -s * 0.28);
      ctx.lineTo(s * 0.36, s * 0.10);
      ctx.lineTo(-s * 0.32, s * 0.10);
      ctx.moveTo(-s * 0.10, -s * 0.12);
      ctx.lineTo(-s * 0.34, s * 0.10);
      ctx.lineTo(-s * 0.10, s * 0.32);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (hasBrowserDom) {
    const legendCanvas = document.createElement('canvas');
    legendCanvas.width = KB_TEX_W;
    legendCanvas.height = KB_TEX_H;
    const lCtx = legendCanvas.getContext('2d');

    const diffCanvas = document.createElement('canvas');
    diffCanvas.width = KB_TEX_W;
    diffCanvas.height = KB_TEX_H;
    const dCtx = diffCanvas.getContext('2d');

    if (lCtx && dCtx) {
      dCtx.fillStyle = '#20232a';
      dCtx.fillRect(0, 0, KB_TEX_W, KB_TEX_H);

      lCtx.strokeStyle = '#edf2fa';
      lCtx.fillStyle = '#edf2fa';
      lCtx.textBaseline = 'middle';

      const sansFont = '"SF Pro Text", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';

      for (const k of keyRects) {
        const x0 = worldToKbPxX(k.x - k.w / 2);
        const x1 = worldToKbPxX(k.x + k.w / 2);
        const y0 = worldToKbPxY(k.z - k.d / 2);
        const y1 = worldToKbPxY(k.z + k.d / 2);
        const kw = x1 - x0;
        const kh = y1 - y0;
        const cx = (x0 + x1) * 0.5;
        const cy = (y0 + y1) * 0.5;

        // Subtle concave keycap dish shading on diffuse surface
        const dishGrad = dCtx.createRadialGradient(cx, cy - kh * 0.08, kw * 0.06, cx, cy, Math.max(kw, kh) * 0.65);
        dishGrad.addColorStop(0, '#272b33');
        dishGrad.addColorStop(1, '#1d2026');
        dCtx.fillStyle = dishGrad;
        dCtx.fillRect(x0 + 2, y0 + 2, Math.max(1, kw - 4), Math.max(1, kh - 4));

        if (k.kind === 'alpha') {
          lCtx.font = `500 ${Math.round(kh * 0.36)}px ${sansFont}`;
          lCtx.textAlign = 'center';
          lCtx.fillText(k.label, cx, cy - kh * 0.02);
          if (k.homing) {
            lCtx.fillRect(cx - kw * 0.14, y1 - kh * 0.16, kw * 0.28, 2.6);
          }
        } else if (k.kind === 'dual') {
          lCtx.textAlign = 'center';
          lCtx.font = `500 ${Math.round(kh * 0.25)}px ${sansFont}`;
          lCtx.fillText(k.top, cx, y0 + kh * 0.31);
          lCtx.font = `500 ${Math.round(kh * 0.28)}px ${sansFont}`;
          lCtx.fillText(k.bottom, cx, y0 + kh * 0.70);
        } else if (k.kind === 'corner-bl') {
          lCtx.textAlign = 'left';
          lCtx.font = `500 ${Math.round(kh * 0.27)}px ${sansFont}`;
          lCtx.fillText(k.label, x0 + kw * 0.13, y1 - kh * 0.28);
        } else if (k.kind === 'fn-media') {
          drawKeyVectorIcon(lCtx, k.icon, cx, y0 + kh * 0.39, kh * 0.40);
          lCtx.textAlign = 'center';
          lCtx.font = `500 ${Math.round(kh * 0.19)}px ${sansFont}`;
          lCtx.fillText(k.sub, cx, y1 - kh * 0.19);
        } else if (k.kind === 'power') {
          drawKeyVectorIcon(lCtx, 'power', cx, cy, kh * 0.48);
        } else if (k.kind === 'mod-left') {
          drawKeyVectorIcon(lCtx, k.icon, x0 + kw * 0.22, y0 + kh * 0.30, kh * 0.27);
          lCtx.textAlign = 'left';
          lCtx.font = `500 ${Math.round(kh * 0.20)}px ${sansFont}`;
          lCtx.fillText(k.label, x0 + kw * 0.11, y1 - kh * 0.22);
        } else if (k.kind === 'mod-right') {
          drawKeyVectorIcon(lCtx, k.icon, x1 - kw * 0.22, y0 + kh * 0.30, kh * 0.27);
          lCtx.textAlign = 'right';
          lCtx.font = `500 ${Math.round(kh * 0.20)}px ${sansFont}`;
          lCtx.fillText(k.label, x1 - kw * 0.11, y1 - kh * 0.22);
        } else if (k.kind === 'mod-center') {
          drawKeyVectorIcon(lCtx, k.icon, x1 - kw * 0.24, y0 + kh * 0.28, kh * 0.25);
          lCtx.textAlign = 'center';
          lCtx.font = `500 ${Math.round(kh * 0.175)}px ${sansFont}`;
          lCtx.fillText(k.label, cx, y1 - kh * 0.21);
        } else if (k.kind === 'fn') {
          drawKeyVectorIcon(lCtx, 'globe', x1 - kw * 0.25, y0 + kh * 0.28, kh * 0.25);
          lCtx.textAlign = 'left';
          lCtx.font = `500 ${Math.round(kh * 0.19)}px ${sansFont}`;
          lCtx.fillText('fn', x0 + kw * 0.14, y1 - kh * 0.21);
        } else if (k.kind === 'arrow') {
          const tri = Math.min(kw, kh) * 0.22;
          lCtx.beginPath();
          if (k.dir === 'up') {
            lCtx.moveTo(cx, cy - tri);
            lCtx.lineTo(cx + tri * 1.15, cy + tri * 0.85);
            lCtx.lineTo(cx - tri * 1.15, cy + tri * 0.85);
          } else if (k.dir === 'down') {
            lCtx.moveTo(cx, cy + tri);
            lCtx.lineTo(cx + tri * 1.15, cy - tri * 0.85);
            lCtx.lineTo(cx - tri * 1.15, cy - tri * 0.85);
          } else if (k.dir === 'left') {
            lCtx.moveTo(cx - tri, cy);
            lCtx.lineTo(cx + tri * 0.85, cy - tri * 1.1);
            lCtx.lineTo(cx + tri * 0.85, cy + tri * 1.1);
          } else {
            lCtx.moveTo(cx + tri, cy);
            lCtx.lineTo(cx - tri * 0.85, cy - tri * 1.1);
            lCtx.lineTo(cx - tri * 0.85, cy + tri * 1.1);
          }
          lCtx.closePath();
          lCtx.fill();
        }
      }

      dCtx.save();
      dCtx.globalAlpha = 0.92;
      dCtx.drawImage(legendCanvas, 0, 0);
      dCtx.restore();

      const kbMap = track(new CanvasTexture(diffCanvas));
      kbMap.colorSpace = SRGBColorSpace;
      kbMap.anisotropy = 4;

      // Cleared transparent pixels on `legendCanvas` already have RGB=(0,0,0), so reuse directly as emissiveMap!
      const kbEmissiveMap = track(new CanvasTexture(legendCanvas));
      kbEmissiveMap.colorSpace = SRGBColorSpace;
      kbEmissiveMap.anisotropy = 4;

      keycapMat.color.set('#ffffff');
      keycapMat.map = kbMap;
      keycapMat.emissive.set('#dcebff');
      keycapMat.emissiveMap = kbEmissiveMap;
      keycapMat.emissiveIntensity = 0.06;
      keycapMat.needsUpdate = true;
    }
  }

  // Build single merged 78-key beveled prism BufferGeometry with exact top-face atlas UVs
  const kbPositions = [];
  const kbNormals = [];
  const kbUvs = [];
  const kbIndices = [];
  const skirtU = 2 / KB_TEX_W;
  const skirtV = 1 - 2 / KB_TEX_H;
  const keyTopH = 0.012;
  const keyBevel = 0.004;

  function pushQuad(p0, p1, p2, p3, uv0, uv1, uv2, uv3) {
    const base = kbPositions.length / 3;
    const ax = p1[0] - p0[0];
    const ay = p1[1] - p0[1];
    const az = p1[2] - p0[2];
    const bx = p2[0] - p0[0];
    const by = p2[1] - p0[1];
    const bz = p2[2] - p0[2];
    let nx = ay * bz - az * by;
    let ny = az * bx - ax * bz;
    let nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    for (const [p, uv] of [[p0, uv0], [p1, uv1], [p2, uv2], [p3, uv3]]) {
      kbPositions.push(p[0], p[1], p[2]);
      kbNormals.push(nx, ny, nz);
      kbUvs.push(uv[0], uv[1]);
    }
    kbIndices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  for (const k of keyRects) {
    const x0b = k.x - k.w / 2;
    const x1b = k.x + k.w / 2;
    const z0b = k.z - k.d / 2;
    const z1b = k.z + k.d / 2;

    const x0t = x0b + keyBevel;
    const x1t = x1b - keyBevel;
    const z0t = z0b + keyBevel;
    const z1t = z1b - keyBevel;

    const u0 = worldToKbPxX(x0t) / KB_TEX_W;
    const u1 = worldToKbPxX(x1t) / KB_TEX_W;
    const vTop = 1 - worldToKbPxY(z0t) / KB_TEX_H;
    const vBot = 1 - worldToKbPxY(z1t) / KB_TEX_H;

    // Top laser-etched face (+Y normal)
    pushQuad(
      [x0t, keyTopH, z0t],
      [x0t, keyTopH, z1t],
      [x1t, keyTopH, z1t],
      [x1t, keyTopH, z0t],
      [u0, vTop],
      [u0, vBot],
      [u1, vBot],
      [u1, vTop]
    );
    const sUv = [skirtU, skirtV];
    // Front (+Z), Back (-Z), Left (-X), Right (+X) beveled skirts
    pushQuad([x0b, 0, z1b], [x1b, 0, z1b], [x1t, keyTopH, z1t], [x0t, keyTopH, z1t], sUv, sUv, sUv, sUv);
    pushQuad([x1b, 0, z0b], [x0b, 0, z0b], [x0t, keyTopH, z0t], [x1t, keyTopH, z0t], sUv, sUv, sUv, sUv);
    pushQuad([x0b, 0, z0b], [x0b, 0, z1b], [x0t, keyTopH, z1t], [x0t, keyTopH, z0t], sUv, sUv, sUv, sUv);
    pushQuad([x1b, 0, z1b], [x1b, 0, z0b], [x1t, keyTopH, z0t], [x1t, keyTopH, z1t], sUv, sUv, sUv, sUv);
  }

  const keyboardGeo = track(new BufferGeometry());
  keyboardGeo.setAttribute('position', new Float32BufferAttribute(kbPositions, 3));
  keyboardGeo.setAttribute('normal', new Float32BufferAttribute(kbNormals, 3));
  keyboardGeo.setAttribute('uv', new Float32BufferAttribute(kbUvs, 2));
  keyboardGeo.setIndex(kbIndices);

  const keysMesh = new Mesh(keyboardGeo, keycapMat);
  keysMesh.name = 'studio-keyboard-keys';
  keysMesh.position.y = wellY + 0.0005;
  keysMesh.receiveShadow = shadow;
  macbookGroup.add(keysMesh);

  // Precision Trackpad & Subtle Hairline Border
  const tpW = 1.10;
  const tpD = 0.68;
  const tpZ = 0.59;
  const tpBorderMat = track(new MeshBasicMaterial({ color: '#aeb5bf' }));
  const tpBorder = new Mesh(track(new PlaneGeometry(tpW + 0.012, tpD + 0.012)), tpBorderMat);
  tpBorder.rotation.x = -Math.PI / 2;
  tpBorder.position.set(0, wellY + 0.0005, tpZ);
  macbookGroup.add(tpBorder);

  const trackpad = new Mesh(track(new PlaneGeometry(tpW, tpD)), trackpadMat);
  trackpad.rotation.x = -Math.PI / 2;
  trackpad.position.set(0, wellY + 0.001, tpZ);
  macbookGroup.add(trackpad);

  // Smooth Barrel Hinge (elevated subtly so closed lid lies 100% flush above keycaps)
  const hingeZ = -baseD / 2 + 0.06;
  const hingeY = baseH + 0.022;
  const hingeCylinder = new Mesh(track(new CylinderGeometry(0.030, 0.030, 2.38, 20)), hingeMat);
  hingeCylinder.rotation.z = Math.PI / 2;
  hingeCylinder.position.set(0, hingeY, hingeZ);
  macbookGroup.add(hingeCylinder);

  // 9. Ultra-Thin Display Lid Assembly (pivots around hinge axis; closed flat at +90°)
  const lidGroup = new Group();
  lidGroup.name = 'studio-lid';
  lidGroup.position.set(0, hingeY, hingeZ);
  // Default ergonomic 106° open angle (-16° reclined backward from vertical +Y)
  const openReclineRad = -0.27925268;
  const closedAngle = Math.PI / 2;
  lidGroup.rotation.x = closedAngle;

  const lidW = 3.04;
  const lidH = 2.01;
  const lidThick = 0.022;
  const lidCenterY = lidH / 2 + 0.015;

  const lidShape = createRoundedSlabShape(lidW, lidH, 0.10);
  const lidShellGeo = track(new ExtrudeGeometry(lidShape, {
    depth: lidThick,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 16,
  }));
  const lidShell = new Mesh(lidShellGeo, aluminumBodyMat);
  lidShell.position.set(0, lidCenterY, -lidThick - 0.002);
  lidShell.castShadow = shadow;
  lidShell.receiveShadow = shadow;
  lidGroup.add(lidShell);

  // ============================================================================
  // SUBTLE CNC MICRO-MILLED & LASER-ETCHED "Tang" (EN) / "唐" (ZH) INLAY ON OUTER LID
  // ============================================================================
  const {
    lidEmblemGroup,
    lidCrestFace,
    hitMeshes: lidLogoHitMeshes,
    ensureMaps: ensureLidMaps,
    setLanguage,
    getLanguage,
  } = createEmbeddedLidLogo({
    track,
    hasBrowserDom,
    initialLanguage,
    initialLidOpen,
    lidCenterY,
    lidThick,
    onTextureLoad,
  });
  lidGroup.add(lidEmblemGroup);

  // Front Edge-to-Edge Obsidian Glass Bezel
  const bezelShape = createRoundedSlabShape(lidW - 0.036, lidH - 0.036, 0.082);
  const bezelGeo = track(new ExtrudeGeometry(bezelShape, { depth: 0.002, bevelEnabled: false, curveSegments: 14 }));
  const bezelMesh = new Mesh(bezelGeo, bezelGlassMat);
  bezelMesh.position.set(0, lidCenterY, 0.0025);
  lidGroup.add(bezelMesh);

  // Screen Active Center & NoBlending Cutout Plane (2.88 × 1.80 world units = 1440 × 900 CSS px)
  const screenCenterY = lidCenterY + 0.012;
  const screenZ = 0.0062;
  const screenCutoutGeo = track(new PlaneGeometry(SCREEN_WORLD_WIDTH, SCREEN_WORLD_HEIGHT));
  const screenCutout = new Mesh(screenCutoutGeo, screenCutoutMat);
  screenCutout.name = 'studio-screen-cutout';
  screenCutout.position.set(0, screenCenterY, screenZ);
  screenCutout.renderOrder = -1;
  lidGroup.add(screenCutout);

  // Unit-scale CSS3D Anchor sharing identical local coordinates with screenCutout
  const screenAnchor = new Object3D();
  screenAnchor.name = 'studio-css3d-anchor';
  screenAnchor.position.set(0, screenCenterY, screenZ);
  screenAnchor.scale.set(1, 1, 1);
  lidGroup.add(screenAnchor);

  // Physical 3D Top-Center Camera Notch
  const notchW = 0.34;
  const notchH = 0.050;
  const notchShape = createTopNotchShape(notchW, notchH, 0.018);
  const notchGeo = track(new ExtrudeGeometry(notchShape, { depth: 0.002, bevelEnabled: false, curveSegments: 8 }));
  const notchMesh = new Mesh(notchGeo, notchMat);
  const notchY = screenCenterY + SCREEN_WORLD_HEIGHT / 2 - notchH / 2 + 0.002;
  notchMesh.position.set(0, notchY, screenZ + 0.0022);
  lidGroup.add(notchMesh);

  const cameraLens = new Mesh(track(new CircleGeometry(0.009, 16)), lensMat);
  cameraLens.position.set(0, notchY, screenZ + 0.0046);
  lidGroup.add(cameraLens);

  const cameraLed = new Mesh(track(new CircleGeometry(0.0038, 12)), cameraLedMat);
  cameraLed.position.set(0.042, notchY, screenZ + 0.0046);
  lidGroup.add(cameraLed);

  macbookGroup.add(lidGroup);
  root.add(macbookGroup);

  const worldCenter = new Vector3();
  const worldQuat = root.quaternion.clone();
  const worldNormal = new Vector3();
  const worldUp = new Vector3();
  const basisMatrix = new Matrix4();

  function getScreenFrame() {
    screenCutout.getWorldPosition(worldCenter);
    screenCutout.getWorldQuaternion(worldQuat);
    basisMatrix.makeRotationFromQuaternion(worldQuat);
    worldNormal.set(0, 0, 1).applyMatrix4(basisMatrix).normalize();
    worldUp.set(0, 1, 0).applyMatrix4(basisMatrix).normalize();
    return {
      center: worldCenter.toArray(),
      normal: worldNormal.toArray(),
      up: worldUp.toArray(),
      lidWidth: lidW,
      lidHeight: lidH,
    };
  }

  function getOpenScreenFrame() {
    const savedRotX = lidGroup.rotation.x;
    lidGroup.rotation.x = openReclineRad;
    const frame = getScreenFrame();
    lidGroup.rotation.x = savedRotX;
    lidGroup.updateWorldMatrix(true, true);
    return frame;
  }

  function setHingeProgress(progress) {
    const t = Math.min(1, Math.max(0, progress));
    if (t < 0.99) ensureLidMaps?.(true);
    lidGroup.rotation.x = t >= 1 ? openReclineRad : t <= 0 ? closedAngle : closedAngle + (openReclineRad - closedAngle) * t;
    // Keep the crest upright from the front when closed, and upright from behind when open!
    lidEmblemGroup.rotation.z = t > 0.55 ? Math.PI : 0;
  }
  setHingeProgress(initialLidOpen ? 1 : 0);

  const dayWall = new Color('#e7dfd2');
  const nightWall = new Color('#4d535e');
  const dayAccentWall = new Color('#ded4c3');
  const nightAccentWall = new Color('#494d57');
  const dayCeil = new Color('#eeeae0');
  const nightCeil = new Color('#444953');
  const dayFloor = new Color('#be986e');
  const nightFloor = new Color('#3a2f26');
  const dayDesk = new Color('#cda77b');
  const nightDesk = new Color('#524030');
  const dayEdge = new Color('#be9568');
  const nightEdge = new Color('#473729');
  const dayPad = new Color('#9c968d');
  const nightPad = new Color('#2e323c');

  function setAtmosphere({ evening = false, lampOn = true, focused = false } = {}) {
    const mix = evening ? 1 : 0;
    wallMat.color.copy(dayWall).lerp(nightWall, mix);
    accentWallMat.color.copy(dayAccentWall).lerp(nightAccentWall, mix);
    ceilingMat.color.copy(dayCeil).lerp(nightCeil, mix);
    woodFloorMat.color.copy(dayFloor).lerp(nightFloor, mix * 0.72);
    deskMat.color.copy(dayDesk).lerp(nightDesk, mix * 0.72);
    deskEdgeMat.color.copy(dayEdge).lerp(nightEdge, mix * 0.72);
    deskPadMat.color.copy(dayPad).lerp(nightPad, mix);
    windowGlassMat.color.set(evening ? '#283c62' : '#f7ead0');
    windowGlassMat.opacity = evening ? 0.08 : 0.06;
    floorLampShadeMat.color.set(evening ? '#ffe0a6' : '#f2e6cf');
    pendantDownlight.intensity = evening ? 100 : 0;
    pendantSpill.intensity = evening ? 24 : 0;
    pendantBulbMat.emissiveIntensity = evening ? 0.92 : 0;
    pendantShadeMat.emissiveIntensity = evening ? 0.16 : 0;
    keyBacklightMat.opacity = evening ? 0.52 : 0.04;
    if (keycapMat.emissiveMap) {
      keycapMat.emissiveIntensity = evening ? 0.68 : 0.06;
    }
    sculptedLamp.setLit({ lampOn, evening });
    bookCollection.setAtmosphere({ evening });
    curtainVoileMat.color.set(evening ? '#e9e2d6' : '#f5f0e6');
    curtainVoileMat.emissive.set(evening ? '#2a3550' : '#ffeccb');
    atmosphereEvening = Boolean(evening);
    if (panoramaAssetsRequested) {
      ensureWindowVistaForTheme(atmosphereEvening);
    }
    applyCurtainDaylight();
    cameraLed.visible = Boolean(focused);
  }

  function ensurePanoramaAssets({ evening = atmosphereEvening } = {}) {
    if (disposed || !hasBrowserDom) return;
    panoramaAssetsRequested = true;
    donglingPhotoMat.userData?.loadPhoto?.();
    ensureWindowVistaForTheme(Boolean(evening));
    ensureLidMaps?.(false);
    bookCollection.flushShelfTextures?.();
    applyCurtainDaylight();
  }

  let atmosphereEvening = false;
  function applyCurtainDaylight() {
    const c = curtainClosure * curtainClosure * (3 - 2 * curtainClosure);
    // Backlit translucency: the voile glows warmly in daylight and softly cools at night
    curtainVoileMat.emissiveIntensity = atmosphereEvening ? 0.05 + 0.05 * c : 0.12 + 0.16 * c;
    curtainVoileMat.opacity = 0.84 + 0.1 * c;
    const photo = atmosphereEvening
      ? (windowVistaNightPhoto || windowVistaDayPhoto)
      : windowVistaDayPhoto;
    const fallback = panoramaAssetsRequested ? getWindowVistaFallback(atmosphereEvening) : null;
    const vista = photo || fallback;
    if (windowSkyMat.map !== vista) {
      windowSkyMat.map = vista;
      windowSkyMat.needsUpdate = true;
    }
    let tint = vistaNeutralTint;
    if (!vista) tint = atmosphereEvening ? vistaNightColor : vistaDayColor;
    else if (photo && atmosphereEvening && !windowVistaNightPhoto) tint = vistaDuskTint;
    windowSkyMat.color.copy(tint).multiplyScalar(1 - 0.42 * c);
  }

  function setCurtainsClosed(closed) {
    curtainGoal = closed ? 1 : 0;
    return curtainGoal;
  }

  function toggleCurtains() {
    return setCurtainsClosed(curtainGoal < 0.5);
  }

  function getCurtainClosure() {
    return curtainClosure;
  }

  // Sunlight reaching the room: drawn curtains act as a soft dim-out filter
  function getSunlightFactor() {
    const c = curtainClosure * curtainClosure * (3 - 2 * curtainClosure);
    return 1 - 0.72 * c;
  }

  let hoveredId = null;

  function setHoveredItem(nextId = null) {
    hoveredId = nextId || null;
    bookCollection.setHoveredBook(
      typeof hoveredId === 'string' && hoveredId.startsWith('book:') ? hoveredId : null
    );
  }

  function interact(itemId, _time = 0, hitInfo = null) {
    if (itemId === 'lamp') {
      sculptedLamp.pullChain();
      return true;
    }
    if (itemId === 'rubiks') {
      return rubiksCube.twist(hitInfo);
    }
    if (itemId === 'curtain') {
      toggleCurtains();
      return true;
    }
    return false;
  }

  // Close-up camera framing for the hands-on Rubik's Cube mode
  function getRubiksFocusPose() {
    root.updateMatrixWorld(true);
    const center = rubiksCube.getCenterWorld(new Vector3());
    const position = center.clone().add(new Vector3(0.62, 0.92, 1.38));
    return { target: center.toArray(), position: position.toArray() };
  }

  function update({
    time = 0,
    dt = 1 / 60,
    evening = false,
    lampOn = true,
    focusMix = 0,
  } = {}) {
    const prevClosure = curtainClosure;
    if (dt === 0) {
      curtainClosure = curtainGoal;
    } else {
      const diff = curtainGoal - curtainClosure;
      if (Math.abs(diff) > 0.0005) {
        curtainClosure += Math.sign(diff) * Math.min(Math.abs(diff), dt * 0.62);
      } else {
        curtainClosure = curtainGoal;
      }
    }
    if (curtainClosure !== prevClosure) applyCurtainDaylight();
    const sunlight = evening ? 1 : getSunlightFactor();

    volumetricBeams.update({ time, evening, lampOn, focusMix, sunlight });
    sculptedLamp.update({ time, dt });
    const cubeWasTwisting = rubiksCube.isTwisting();
    rubiksCube.update({ dt, instant: dt === 0 });
    const booksMoving = bookCollection.update({ time, dt });

    // Airy voile curtains: re-drape pleats on draw/open + breeze sway that grows toward the hem
    const breeze = 1 - 0.6 * (evening ? 1 : 0);
    for (const panel of curtainPanels) {
      panel.update({ closure: curtainClosure, time, breeze });
    }

    // Gentle 33⅓ RPM vinyl platter rotation on East Hi-Fi credenza
    vinylRecordPivot.rotation.y = time * 1.45;
    return booksMoving || cubeWasTwisting || rubiksCube.isTwisting();
  }

  // Lamp, Rubik's Cube, Curtains, Curated Bookcase/Books, and Studio Laptop are interactive
  const interactiveItems = [
    { id: 'lamp', targets: sculptedLamp.hitMeshes, recursive: false },
    { id: 'rubiks', targets: rubiksCube.hitMeshes, recursive: false },
    { id: 'curtain', targets: curtainHitMeshes, recursive: false },
    ...bookCollection.interactiveItems,
    { id: 'laptop', targets: [macbookGroup], recursive: true },
  ];

  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const item of disposables) item.dispose();
    disposables.clear();
  }

  return {
    root,
    roomGroup,
    deskGroup,
    macbookGroup,
    lidGroup,
    lidEmblemGroup,
    lampGroup,
    rubiksCubeGroup,
    chairGroup,
    curtainPanels,
    keyboardKeyCount: keyRects.length,
    isRubiksTwisting: rubiksCube.isTwisting,
    getRubiksCubieGrids: rubiksCube.getCubieGrids,
    isRubiksSolved: rubiksCube.isSolved,
    getRubiksMoveCount: rubiksCube.getMoveCount,
    getRubiksFocusPose,
    getRubiksCenterWorld: out => rubiksCube.getCenterWorld(out),
    rubiksFaceNormalWorldAt: (point, out) => rubiksCube.faceNormalWorldAt(point, out),
    rubiksTwistFromDrag: (start, end, hitObject) => rubiksCube.twistFromDrag(start, end, hitObject),
    rubiksTwistMove: (axis, layer, dir) => rubiksCube.twistMove(axis, layer, dir),
    rubiksTwistNotation: (letter, prime, camQuat) => rubiksCube.twistNotation(letter, prime, camQuat),
    rubiksUndo: () => rubiksCube.undo(),
    rubiksScramble: count => rubiksCube.scramble(count),
    rubiksReset: () => rubiksCube.reset(),
    rubiksSolve: () => rubiksCube.solve(),
    getRubiksSolveProgress: () => rubiksCube.getSolveProgress(),
    toggleCurtains,
    setCurtainsClosed,
    getCurtainClosure,
    getSunlightFactor,
    screenCutout,
    screenAnchor,
    roomBounds: {
      minX: westX + 0.85,
      maxX: eastX - 0.65,
      minY: floorY + 2.2,
      maxY: ceilY - 1.8,
      minZ: northZ + 0.85,
      maxZ: southZ - 1.2,
    },
    interactiveTargets: {
      laptop: [macbookGroup],
      macbook: [baseMesh, lidShell, ...lidLogoHitMeshes, bezelMesh, screenCutout, trackpad],
      lamp: sculptedLamp.hitMeshes,
      rubiks: rubiksCube.hitMeshes,
      curtain: curtainHitMeshes,
    },
    interactiveItems,
    openReclineRad,
    closedAngle,
    setHingeProgress,
    setLanguage,
    getLanguage,
    setAtmosphere,
    ensurePanoramaAssets,
    setHoveredItem,
    books: bookCollection.books,
    getBookById: bookCollection.getBookById,
    getAdjacentBook: bookCollection.getAdjacentBook,
    getCoverPreviewDataUrl: bookCollection.getCoverPreviewDataUrl,
    setSelectedBook: bookCollection.setSelectedBook,
    rotateSelectedBook: bookCollection.rotateSelectedBook,
    resetSelectedBookInspect: bookCollection.resetSelectedBookInspect,
    getSelectedBookId: bookCollection.getSelectedBookId,
    getBookcaseFocusPose: bookCollection.getBookcaseFocusPose,
    getBookFocusPose: bookCollection.getBookFocusPose,
    interact,
    update,
    getScreenFrame,
    getOpenScreenFrame,
    dispose,
  };
}
