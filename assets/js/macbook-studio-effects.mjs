/**
 * Maxime Heckel–inspired WebGL Shader, Optical Material & Organic Studio Prop Suite:
 * - Procedural PBR DataTextures (oak timber grain, wool felt weave, plaster, linen, paper, radial AO)
 * - Volumetric Sunbeam God-Rays GLSL ShaderMaterial
 * - Mouse-Reactive Floating Sunlit Dust Motes GLSL Particle System
 * - Ergonomic mesh chair, upholstered cushions & sewn pillows, linen curtain panels, film grain
 * - Desk task lamp and an interactive, solvable 3×3×3 Rubik's Cube
 */
import {
  Group,
  Mesh,
  Points,
  BufferGeometry,
  Float32BufferAttribute,
  PlaneGeometry,
  SphereGeometry,
  CylinderGeometry,
  ConeGeometry,
  TorusGeometry,
  LatheGeometry,
  TubeGeometry,
  ExtrudeGeometry,
  Shape,
  CatmullRomCurve3,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  MeshBasicMaterial,
  ShaderMaterial,
  DataTexture,
  RGBAFormat,
  RepeatWrapping,
  ClampToEdgeWrapping,
  SRGBColorSpace,
  LinearFilter,
  LinearMipmapLinearFilter,
  CustomBlending,
  AddEquation,
  SrcAlphaFactor,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ZeroFactor,
  DoubleSide,
  Color,
  Vector2,
  Vector3,
  Quaternion,
  Matrix4,
  MathUtils,
  ShaderChunk,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/**
 * Enhances PBR studio materials with a subtle 2.5D golden-hour rim sheen and warm shadow lift,
 * giving wood, ceramics, textiles, and foliage crisp handcrafted silhouettes without harsh toon bands.
 */
export function applyWarmCraftShading(
  material,
  {
    rimColor = '#f7e6c4',
    rimStrength = 0.06,
    rimPower = 3.1,
  } = {}
) {
  if (!material || material.userData?.warmCraftApplied) return material;
  const calibratedStrength = Math.min(0.075, rimStrength * 0.42);
  const rimCol = new Color(rimColor);
  const cacheKey = `warm-craft-${rimCol.getHexString()}-${calibratedStrength.toFixed(3)}-${rimPower.toFixed(2)}`;
  material.userData = {
    ...material.userData,
    warmCraftApplied: true,
  };
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = shader => {
    shader.uniforms.uCraftRimColor = { value: rimCol };
    shader.uniforms.uCraftRimStrength = { value: calibratedStrength };
    shader.uniforms.uCraftRimPower = { value: rimPower };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uCraftRimColor;
        uniform float uCraftRimStrength;
        uniform float uCraftRimPower;`
      )
      .replace(
        '#include <dithering_fragment>',
        `{
          vec3 craftN = normalize(normal);
          vec3 craftV = normalize(vViewPosition);
          float craftRim = pow(1.0 - clamp(dot(craftN, craftV), 0.0, 1.0), uCraftRimPower);
          float skyBias = 0.36 + 0.64 * clamp(craftN.y * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor.rgb += uCraftRimColor * (craftRim * skyBias * uCraftRimStrength);
        }
        #include <dithering_fragment>`
      );
  };
  return material;
}

/**
 * Builds a LatheGeometry from compact [radius, y] profile control points.
 */
export function createTurnedVesselGeometry(track, pairs, segments = 40) {
  const pts = pairs.map(([r, y]) => new Vector2(r, y));
  const geo = new LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return track(geo);
}

/**
 * Global photographic film grain (Maxime Heckel–style "grainy" render look).
 * Injected once into Three's shared `dithering_fragment` chunk so EVERY built-in
 * PBR/Basic material receives the same fine, luminance-aware screen-space grain in
 * output (sRGB) space. The grain is scaled by fragment alpha, so the NoBlending
 * alpha-0 CSS3D screen cutout and soft contact-shadow decals stay perfectly clean.
 */
let studioFilmGrainInstalled = false;
export function installStudioFilmGrain(strength = 0.024) {
  if (studioFilmGrainInstalled || !ShaderChunk?.dithering_fragment) return false;
  studioFilmGrainInstalled = true;
  const amp = Math.max(0, Math.min(0.08, strength)).toFixed(4);
  ShaderChunk.dithering_fragment = `${ShaderChunk.dithering_fragment}
  {
    vec2 grainPx = floor(gl_FragCoord.xy);
    float grainA = fract(sin(dot(grainPx, vec2(12.9898, 78.233))) * 43758.5453);
    float grainB = fract(sin(dot(floor(grainPx * 0.5) + 17.0, vec2(39.3468, 11.1351))) * 24634.6345);
    float grainN = (grainA * 0.72 + grainB * 0.28) - 0.5;
    float grainLuma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
    float grainMid = 0.42 + 0.58 * (1.0 - abs(grainLuma * 2.0 - 1.0));
    gl_FragColor.rgb += grainN * ${amp} * grainMid * gl_FragColor.a;
  }`;
  return true;
}

/**
 * Plush upholstered cushion: rounded box with domed crown, bulging side panels,
 * an optional sit-in sag, a waterfall front edge, and fine fabric creases that
 * radiate from the seams, so cushions read as stuffed textiles instead of blocks.
 */
export function createSoftCushionGeometry(
  track,
  width,
  height,
  depth,
  {
    radius = 0.3,
    puff = 0.1,
    bulge = 0.05,
    sag = 0,
    sagCenterX = 0,
    waterfall = 0,
    wrinkle = 0.014,
    segs = 8,
    seed = 1,
  } = {}
) {
  const r = Math.min(radius, width * 0.45, height * 0.45, depth * 0.45);
  const geo = new RoundedBoxGeometry(width, height, depth, segs, r);
  const pos = geo.attributes.position;
  const hw = Math.max(0.01, width / 2);
  const hh = Math.max(0.01, height / 2);
  const hd = Math.max(0.01, depth / 2);
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const nx = Math.min(1, Math.abs(x) / hw);
    const ny = Math.min(1, Math.abs(y) / hh);
    const nz = Math.min(1, Math.abs(z) / hd);
    const domeXZ = Math.cos(nx * Math.PI * 0.5) * Math.cos(nz * Math.PI * 0.5);
    const domeXY = Math.cos(nx * Math.PI * 0.5) * Math.cos(ny * Math.PI * 0.5);
    const domeZY = Math.cos(nz * Math.PI * 0.5) * Math.cos(ny * Math.PI * 0.5);
    const sy = Math.sign(y);

    let dy = sy * domeXZ * height * puff;
    let dz = Math.sign(z) * domeXY * depth * bulge;
    let dx = Math.sign(x) * domeZY * width * bulge * 0.6;

    if (sag > 0 && y > 0) {
      const gx = (x - sagCenterX) / (hw * 0.62);
      const gz = z / (hd * 0.72);
      dy -= sag * height * Math.exp(-(gx * gx + gz * gz));
    }
    if (waterfall > 0 && z > hd * 0.45 && y > -hh * 0.2) {
      const t = (z - hd * 0.45) / (hd * 0.55);
      dy -= t * t * waterfall * height;
    }

    const edge = Math.max(nx, nz);
    const edgeW = MathUtils.smoothstep(edge, 0.58, 1.0);
    const crease = Math.sin(x * 9.1 + z * 6.7 + seed) * Math.sin(z * 10.3 - x * 4.9 + seed * 2.1);
    dy += sy * crease * wrinkle * height * edgeW;
    const sideCrease = Math.sin(y * 12.0 + (x + z) * 3.1 + seed) * wrinkle * 0.35;
    dx += Math.sign(x) * sideCrease * width * 0.02 * (1 - nz) * MathUtils.smoothstep(nx, 0.8, 1.0);

    x += dx;
    y += dy;
    z += dz;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return track(geo);
}

/**
 * Realistic sewn throw pillow: two stuffed fabric faces meeting at a seam with
 * inward-pulled ("waisted") edges, pointed corners, soft fabric creases radiating
 * from the corners, and a matching piped welt cord around the seam.
 */
export function createThrowPillowGeometry(
  track,
  width,
  height,
  thickness,
  { seg = 30, pinch = 0.08, crease = 0.06, seed = 0, piping = true } = {}
) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const n = seg;

  function surfacePoint(u, v, side) {
    const x = (u * width) / 2 * (1 - pinch * (1 - v * v));
    const y = (v * height) / 2 * (1 - pinch * (1 - u * u));
    const fill = Math.pow(Math.max(0, (1 - u * u) * (1 - v * v)), 0.42);
    const cornerProx = Math.exp(-((1 - Math.abs(u)) + (1 - Math.abs(v))) * 2.4);
    const ang = Math.atan2(v, u);
    const radial = Math.sin(ang * 16 + seed * 1.7) * cornerProx;
    const ripple = Math.sin(u * 7.3 + seed) * Math.sin(v * 6.1 - seed) * 0.35;
    const z = side * (thickness / 2) * (fill + crease * (radial + ripple) * fill * (1 - fill) * 4);
    return [x, y, z];
  }

  for (const side of [1, -1]) {
    const base = positions.length / 3;
    for (let j = 0; j <= n; j++) {
      for (let i = 0; i <= n; i++) {
        const u = (i / n) * 2 - 1;
        const v = (j / n) * 2 - 1;
        const p = surfacePoint(u, v, side);
        positions.push(p[0], p[1], p[2]);
        uvs.push(i / n, j / n);
      }
    }
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const a = base + j * (n + 1) + i;
        const b = a + 1;
        const c = a + (n + 1);
        const d = c + 1;
        if (side > 0) indices.push(a, b, d, a, d, c);
        else indices.push(a, d, b, a, c, d);
      }
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  track(geometry);

  let pipingGeometry = null;
  if (piping) {
    const loop = [];
    const steps = 16;
    const edgePts = [
      ...Array.from({ length: steps }, (_, k) => [-1 + (2 * k) / steps, -1]),
      ...Array.from({ length: steps }, (_, k) => [1, -1 + (2 * k) / steps]),
      ...Array.from({ length: steps }, (_, k) => [1 - (2 * k) / steps, 1]),
      ...Array.from({ length: steps }, (_, k) => [-1, 1 - (2 * k) / steps]),
    ];
    for (const [u, v] of edgePts) {
      const p = surfacePoint(u, v, 1);
      loop.push(new Vector3(p[0], p[1], 0));
    }
    pipingGeometry = track(new TubeGeometry(
      new CatmullRomCurve3(loop, true, 'centripetal'),
      steps * 8,
      Math.max(0.012, thickness * 0.04),
      6,
      true
    ));
  }
  return { geometry, pipingGeometry };
}

/**
 * Sweeps a custom cross-section (ellipse or ridged "aluminium casting" profile) along a
 * curve with a stable, user-chosen thickness axis (no Frenet twisting), optional taper.
 */
function sweepProfileGeometry(track, curve, {
  segments = 64,
  radialSegments = 14,
  rx = 0.1,
  ry = 0.06,
  closed = false,
  thicknessAxis = new Vector3(0, 1, 0),
  taper = null,
  profile = 'ellipse',
  capEnds = true,
} = {}) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const ringCount = segments + 1;
  const T = new Vector3();
  const W = new Vector3();
  const D = new Vector3();
  const P = new Vector3();
  const A = thicknessAxis.clone().normalize();
  for (let i = 0; i < ringCount; i++) {
    const t = closed ? (i % segments) / segments : i / segments;
    curve.getPointAt(Math.min(1, t), P);
    curve.getTangentAt(Math.min(1, t), T).normalize();
    W.crossVectors(T, A);
    if (W.lengthSq() < 1e-6) W.set(1, 0, 0);
    W.normalize();
    D.crossVectors(W, T).normalize();
    const k = taper ? taper(t) : 1;
    const kx = Array.isArray(k) ? k[0] : k;
    const ky = Array.isArray(k) ? k[1] : k;
    for (let j = 0; j <= radialSegments; j++) {
      const th = (j / radialSegments) * Math.PI * 2;
      let cx = Math.cos(th);
      let cy = Math.sin(th);
      if (profile === 'ridge') {
        // Cast-aluminium base arm: flat underside, tapering to a crisp crowned ridge on top
        if (cy > 0) cx *= 1 - 0.58 * Math.pow(cy, 1.25);
        else cy *= 0.55;
      }
      const px = P.x + W.x * cx * rx * kx + D.x * cy * ry * ky;
      const py = P.y + W.y * cx * rx * kx + D.y * cy * ry * ky;
      const pz = P.z + W.z * cx * rx * kx + D.z * cy * ry * ky;
      positions.push(px, py, pz);
      uvs.push(i / segments, j / radialSegments);
    }
  }
  const stride = radialSegments + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  if (!closed && capEnds) {
    for (const [ring, flip] of [[0, true], [segments, false]]) {
      const centerIdx = positions.length / 3;
      const t = ring / segments;
      curve.getPointAt(t, P);
      positions.push(P.x, P.y, P.z);
      uvs.push(t, 0.5);
      for (let j = 0; j < radialSegments; j++) {
        const a = ring * stride + j;
        if (flip) indices.push(centerIdx, a + 1, a);
        else indices.push(centerIdx, a, a + 1);
      }
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return track(geo);
}

/**
 * Builds a (s, t) grid surface from a mapping function with UVs pre-scaled for a tiling
 * weave texture and per-row RGBA vertex colours (alpha encodes woven tension zones).
 */
function buildWovenSurface(track, mapFn, { segU = 26, segV = 30, uvScale = [30, 30], zones = 8, zoneAxis = 'v' } = {}) {
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const p = new Vector3();
  for (let j = 0; j <= segV; j++) {
    const v = j / segV;
    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      mapFn(u, v, p);
      positions.push(p.x, p.y, p.z);
      uvs.push(u * uvScale[0], v * uvScale[1]);
      const zParam = zoneAxis === 'v' ? v : u;
      const zone = Math.floor(zParam * zones);
      const band = zone % 2 === 0 ? 1.0 : 0.9;
      const edgeFade = 0.9 + 0.1 * Math.sin(Math.PI * u);
      colors.push(band * edgeFade, band * edgeFade, band, zone % 2 === 0 ? 0.97 : 0.86);
    }
  }
  for (let j = 0; j < segV; j++) {
    for (let i = 0; i < segU; i++) {
      const a = j * (segU + 1) + i;
      const b = a + 1;
      const c = a + segU + 1;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new Float32BufferAttribute(colors, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return track(geo);
}

/**
 * Studio ergonomic task chair modelled after a real reference — the classic suspended-mesh
 * office chair archetype (Herman Miller Aeron Remastered, size B proportions; unbranded):
 *   • seat 51.4 cm wide × 43.2 cm deep @ 46 cm height, back 53 cm tall, overall ≈72 × 70 × 101 cm
 *   • polished cast-aluminium 5-star base with ridged arms + hooded twin-wheel casters
 *   • telescoping cylinder cover, Harmonic-style tilt mechanism with ribbed tension knob,
 *     seat-height paddle, tilt-limiter stalk and forward-tilt lever
 *   • glass-filled graphite seat & back frames carrying 8-zone elastomer pellicle mesh
 *     (waterfall seat front, S-curved & wrap-around back, mesh retention carrier groove)
 *   • back support "Y" yoke with cast junction + bolt heads, PostureFit-style twin sacral/
 *     lumbar butterfly pads with rear dials, fully-adjustable arms with height buttons & pads
 * Local space: floor at y = 0, sitter faces +Z, sitter's right hand = −X. (1 unit ≈ 10 cm)
 */
export function createErgonomicChair(track, shadow = true, textures = {}) {
  const group = new Group();
  group.name = 'studio-chair';

  // ---------------------------------------------------------------- materials
  const aluminumMat = track(new MeshPhysicalMaterial({
    color: '#d7dade',
    roughness: 0.17,
    metalness: 0.96,
    clearcoat: 0.35,
    clearcoatRoughness: 0.12,
  }));
  const graphiteMat = track(new MeshPhysicalMaterial({
    color: '#2a2b2f',
    roughness: 0.42,
    metalness: 0.08,
    clearcoat: 0.22,
    clearcoatRoughness: 0.4,
  }));
  const graphiteDarkMat = track(new MeshStandardMaterial({
    color: '#1b1c1f',
    roughness: 0.55,
    metalness: 0.1,
  }));
  const softTouchMat = track(new MeshStandardMaterial({
    color: '#26272a',
    bumpMap: textures.felt || null,
    bumpScale: 0.004,
    roughness: 0.78,
    metalness: 0.02,
  }));
  const tireMat = track(new MeshStandardMaterial({ color: '#161719', roughness: 0.62, metalness: 0.05 }));
  const hubMat = track(new MeshStandardMaterial({ color: '#45474c', roughness: 0.4, metalness: 0.35 }));
  const chromeMat = track(new MeshStandardMaterial({ color: '#e9ecef', roughness: 0.08, metalness: 1.0 }));
  const boltMat = track(new MeshStandardMaterial({ color: '#8d9198', roughness: 0.3, metalness: 0.9 }));
  const pellicleMat = track(new MeshStandardMaterial({
    color: '#3a3b40',
    map: textures.pellicle || textures.weave || null,
    vertexColors: true,
    transparent: true,
    side: DoubleSide,
    depthWrite: false,
    roughness: 0.74,
    metalness: 0.0,
  }));

  const add = (mesh, parent = group, cast = true) => {
    mesh.castShadow = shadow && cast;
    mesh.receiveShadow = shadow;
    parent.add(mesh);
    return mesh;
  };
  const curve = pts => new CatmullRomCurve3(pts.map(p => new Vector3(...p)), false, 'centripetal');
  const AX_Y = new Vector3(0, 1, 0);
  const AX_X = new Vector3(1, 0, 0);

  // ------------------------------------------------- 1. 5-star cast-aluminium base
  const baseGroup = new Group();
  baseGroup.name = 'studio-chair-base';
  group.add(baseGroup);
  add(new Mesh(createTurnedVesselGeometry(track, [
    [0, 0.70], [0.36, 0.70], [0.46, 0.82], [0.48, 1.18], [0.40, 1.34], [0.30, 1.40], [0, 1.40],
  ], 32), aluminumMat), baseGroup);

  const armCurve = curve([[0.30, 1.10, 0], [1.10, 1.16, 0], [2.20, 0.94, 0], [3.02, 0.70, 0]]);
  const baseArmGeo = sweepProfileGeometry(track, armCurve, {
    segments: 40,
    radialSegments: 16,
    rx: 0.27,
    ry: 0.24,
    thicknessAxis: AX_Y,
    profile: 'ridge',
    taper: t => [1 - 0.5 * t, 1 - 0.42 * t],
  });
  const bossGeo = track(new CylinderGeometry(0.13, 0.15, 0.30, 16));
  const stemGeo = track(new CylinderGeometry(0.045, 0.045, 0.22, 10));
  const hoodGeo = track(new CylinderGeometry(0.30, 0.30, 0.40, 22, 1, false, 0, Math.PI));
  hoodGeo.rotateZ(Math.PI / 2);
  const wheelGeo = track(new CylinderGeometry(0.255, 0.255, 0.11, 26));
  wheelGeo.rotateZ(Math.PI / 2);
  const hubCapGeo = track(new CylinderGeometry(0.12, 0.12, 0.118, 18));
  hubCapGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 + Math.PI / 10;
    const arm = add(new Mesh(baseArmGeo, aluminumMat), baseGroup);
    arm.rotation.y = a;

    const tip = new Vector3(3.02, 0, 0).applyAxisAngle(AX_Y, a);
    const boss = add(new Mesh(bossGeo, aluminumMat), baseGroup);
    boss.position.set(tip.x, 0.62, tip.z);

    // Hooded twin-wheel caster (swivel stem → trailing hood → split tyres with grey hubs)
    const caster = new Group();
    caster.position.set(tip.x, 0, tip.z);
    caster.rotation.y = a + 0.55 + i * 0.37;
    baseGroup.add(caster);
    add(new Mesh(stemGeo, chromeMat), caster).position.set(0, 0.52, 0);
    const hood = add(new Mesh(hoodGeo, graphiteMat), caster);
    hood.position.set(0, 0.27, -0.13);
    for (const off of [-0.115, 0.115]) {
      const wheel = add(new Mesh(wheelGeo, tireMat), caster);
      wheel.position.set(off, 0.255, -0.13);
      const cap = add(new Mesh(hubCapGeo, hubMat), caster, false);
      cap.position.set(off, 0.255, -0.13);
    }
  }

  // ------------------------------------------- 2. chrome lift + telescoping cylinder cover
  add(new Mesh(track(new CylinderGeometry(0.15, 0.15, 2.5, 20)), chromeMat)).position.y = 2.55;
  [[0.31, 0.28, 1.24, 0.62], [0.28, 0.255, 1.80, 0.56], [0.255, 0.235, 2.32, 0.50]].forEach(([r0, r1, y, h]) => {
    add(new Mesh(track(new CylinderGeometry(r1, r0, h, 24)), graphiteDarkMat)).position.y = y;
  });

  // ------------------------------------------------------ 3. tilt mechanism & controls
  const mech = add(new Mesh(createSoftCushionGeometry(track, 1.95, 0.52, 2.35, {
    radius: 0.16, puff: 0.03, bulge: 0.04, wrinkle: 0, segs: 4,
  }), graphiteMat));
  mech.name = 'studio-chair-mechanism';
  mech.position.set(0, 3.98, 0.15);
  const mechSkirt = add(new Mesh(track(new RoundedBoxGeometry(1.55, 0.18, 1.7, 3, 0.06)), graphiteDarkMat));
  mechSkirt.position.set(0, 3.66, 0.05);

  // Ribbed tilt-tension knob hanging under the front edge
  const knobGeo = new CylinderGeometry(0.33, 0.30, 0.30, 48, 1);
  {
    const kp = knobGeo.attributes.position;
    for (let i = 0; i < kp.count; i++) {
      const x = kp.getX(i);
      const z = kp.getZ(i);
      const r = Math.hypot(x, z);
      if (r > 0.2) {
        const th = Math.atan2(z, x);
        const s = 1 + 0.05 * (Math.cos(th * 24) > 0 ? 1 : -0.4);
        kp.setX(i, x * s);
        kp.setZ(i, z * s);
      }
    }
    knobGeo.computeVertexNormals();
  }
  const knob = add(new Mesh(track(knobGeo), softTouchMat));
  knob.name = 'studio-chair-tension-knob';
  knob.rotation.x = Math.PI / 2 + 0.35;
  knob.position.set(0, 3.58, 1.18);
  const knobFace = add(new Mesh(track(new CylinderGeometry(0.2, 0.2, 0.02, 24)), hubMat), group, false);
  knobFace.rotation.x = Math.PI / 2 + 0.35;
  knobFace.position.set(0, 3.53, 1.33);

  // Sitter's right (−X): seat-height paddle + tilt-limiter stalk; left (+X): forward-tilt lever
  const paddle = add(new Mesh(createSoftCushionGeometry(track, 0.78, 0.09, 0.30, {
    radius: 0.04, puff: 0.1, bulge: 0, wrinkle: 0, segs: 3,
  }), graphiteMat));
  paddle.position.set(-1.32, 3.96, 0.85);
  paddle.rotation.set(0, 0.22, -0.12);
  for (const [sx, y, z, len, endR] of [[-1, 3.86, -0.25, 0.85, 0.13], [1, 3.88, -0.05, 0.62, 0.09]]) {
    const stalk = add(new Mesh(track(new CylinderGeometry(0.045, 0.05, len, 12)), graphiteDarkMat));
    stalk.rotation.z = Math.PI / 2;
    stalk.position.set(sx * (0.95 + len / 2), y, z);
    const end = add(new Mesh(sx < 0
      ? track(new CylinderGeometry(endR, endR, 0.07, 20))
      : track(new SphereGeometry(endR, 16, 12)), softTouchMat));
    end.position.set(sx * (0.98 + len), y, z);
    if (sx < 0) end.rotation.z = Math.PI / 2;
  }

  // ------------------------------------------------------------ 4. seat frame + pellicle
  const seatTopY = 4.62;
  const seatRearZ = -1.78;
  const seatFrontZ = 2.54;
  const seatHalfW = t => 1.98 + 0.60 * MathUtils.smoothstep(t, 0.0, 0.7) - 0.06 * Math.pow(t, 6);
  const seatYAt = (s, t) => {
    const rearRise = (1 - t) * 0.16;
    const sideRise = 0.07 * s * s;
    const waterfall = t > 0.82 ? -Math.pow((t - 0.82) / 0.18, 2) * 0.30 : 0;
    return seatTopY + rearRise + sideRise + waterfall;
  };
  const seatZAt = t => seatRearZ + (seatFrontZ - seatRearZ) * t;
  const seatFramePts = [];
  const sideN = 18;
  for (let k = 0; k <= sideN; k++) {
    const t = 0.04 + (k / sideN) * 0.92;
    seatFramePts.push(new Vector3(seatHalfW(t), seatYAt(1, t), seatZAt(t)));
  }
  for (let k = 1; k < 10; k++) {
    const s = 1 - (k / 10) * 2;
    seatFramePts.push(new Vector3(s * (seatHalfW(1) - 0.18), seatYAt(s, 1) - 0.02, seatFrontZ + 0.08 * (1 - s * s)));
  }
  for (let k = sideN; k >= 0; k--) {
    const t = 0.04 + (k / sideN) * 0.92;
    seatFramePts.push(new Vector3(-seatHalfW(t), seatYAt(1, t), seatZAt(t)));
  }
  for (let k = 1; k < 10; k++) {
    const s = -1 + (k / 10) * 2;
    seatFramePts.push(new Vector3(s * (seatHalfW(0) - 0.16), seatYAt(s, 0) + 0.02, seatRearZ - 0.06 * (1 - s * s)));
  }
  const seatFrameCurve = new CatmullRomCurve3(seatFramePts, true, 'centripetal');
  const seatFrame = add(new Mesh(sweepProfileGeometry(track, seatFrameCurve, {
    segments: 200, radialSegments: 14, rx: 0.17, ry: 0.13, closed: true, thicknessAxis: AX_Y,
  }), graphiteMat));
  seatFrame.name = 'studio-chair-seat-frame';
  const seatCarrier = add(new Mesh(sweepProfileGeometry(track, seatFrameCurve, {
    segments: 200, radialSegments: 8, rx: 0.035, ry: 0.05, closed: true, thicknessAxis: AX_Y,
  }), graphiteDarkMat), group, false);
  seatCarrier.scale.set(0.955, 1, 0.96);
  seatCarrier.position.set(0, 0.05, 0.015);

  const seatMesh = new Mesh(buildWovenSurface(track, (u, v, out) => {
    const s = u * 2 - 1;
    const t = 0.03 + v * 0.94;
    const hw = seatHalfW(t) - 0.12;
    const sag = 0.16 * (1 - s * s) * Math.sin(Math.PI * Math.min(1, t * 1.15));
    out.set(s * hw, seatYAt(s, t) + 0.02 - sag, seatZAt(t));
  }, { segU: 28, segV: 30, uvScale: [44, 38], zones: 8, zoneAxis: 'v' }), pellicleMat);
  seatMesh.name = 'studio-chair-seat';
  seatMesh.renderOrder = 2;
  group.add(seatMesh);

  // Seat carrier rails (visible through the mesh) tying the frame into the mechanism
  for (const sx of [-1, 1]) {
    for (const [z0, t] of [[-0.85, 0.06], [1.15, 0.9]]) {
      add(new Mesh(sweepProfileGeometry(track, curve([
        [sx * 0.92, 4.12, z0],
        [sx * (seatHalfW(t) * 0.6), 4.28, (z0 + seatZAt(t)) / 2],
        [sx * (seatHalfW(t) - 0.12), seatYAt(1, t) - 0.08, seatZAt(t) + (t < 0.5 ? 0.12 : -0.12)],
      ]), { segments: 18, radialSegments: 10, rx: 0.11, ry: 0.075, thicknessAxis: AX_Y }), graphiteMat));
    }
  }

  // ---------------------------------------------------------- 5. back frame + pellicle
  const backY0 = 5.32;
  const backY1 = 10.2;
  const backHalfWRaw = v => 1.70 + 0.70 * MathUtils.smoothstep(v, 0.05, 0.86);
  const topRV = 0.13;
  const topRU = 0.62;
  const botRV = 0.06;
  const botRU = 0.32;
  const backHalfW = v => {
    let hw = backHalfWRaw(v);
    if (v > 1 - topRV) {
      const dv = (v - (1 - topRV)) / topRV;
      hw -= topRU * (1 - Math.sqrt(Math.max(0, 1 - dv * dv)));
    } else if (v < botRV) {
      const dv = (botRV - v) / botRV;
      hw -= botRU * (1 - Math.sqrt(Math.max(0, 1 - dv * dv)));
    }
    return hw;
  };
  const backWrap = 0.40;
  const backPoint = (s, v, out = new Vector3()) => {
    const y = backY0 + (backY1 - backY0) * v;
    const zc = -2.30 - 0.95 * v * v + 0.24 * Math.sin(Math.PI * Math.min(1, v * 1.4)) * (1 - v);
    return out.set(s * backHalfW(v), y, zc + backWrap * s * s);
  };
  const backNormal = new Vector3(0, 0.22, 1).normalize();

  const backFramePts = [];
  const vSteps = 26;
  for (let k = 0; k <= vSteps; k++) backFramePts.push(backPoint(1, 0.005 + (k / vSteps) * 0.99));
  for (let k = 1; k < 12; k++) {
    const s = 1 - (k / 12) * 2;
    const p = backPoint(s, 1);
    p.y += 0.05 * (1 - s * s);
    backFramePts.push(p);
  }
  for (let k = vSteps; k >= 0; k--) backFramePts.push(backPoint(-1, 0.005 + (k / vSteps) * 0.99));
  for (let k = 1; k < 8; k++) {
    const s = -1 + (k / 8) * 2;
    const p = backPoint(s, 0);
    p.y -= 0.04 * (1 - s * s);
    backFramePts.push(p);
  }
  const backFrameCurve = new CatmullRomCurve3(backFramePts, true, 'centripetal');
  const backFrame = add(new Mesh(sweepProfileGeometry(track, backFrameCurve, {
    segments: 240, radialSegments: 14, rx: 0.21, ry: 0.115, closed: true, thicknessAxis: backNormal,
  }), graphiteMat));
  backFrame.name = 'studio-chair-back-frame';

  const backCarrierPts = [];
  for (let k = 0; k <= vSteps; k++) backCarrierPts.push(backPoint(0.93, 0.03 + (k / vSteps) * 0.94));
  for (let k = 1; k < 12; k++) backCarrierPts.push(backPoint(0.93 - (k / 12) * 1.86, 0.97));
  for (let k = vSteps; k >= 0; k--) backCarrierPts.push(backPoint(-0.93, 0.03 + (k / vSteps) * 0.94));
  for (let k = 1; k < 8; k++) backCarrierPts.push(backPoint(-0.93 + (k / 8) * 1.86, 0.03));
  add(new Mesh(sweepProfileGeometry(track, new CatmullRomCurve3(backCarrierPts, true, 'centripetal'), {
    segments: 220, radialSegments: 8, rx: 0.035, ry: 0.06, closed: true, thicknessAxis: backNormal,
  }), graphiteDarkMat), group, false).position.z = -0.04;

  const backMesh = new Mesh(buildWovenSurface(track, (u, v, out) => {
    const s = (u * 2 - 1) * 0.95;
    const vv = 0.02 + v * 0.96;
    backPoint(s, vv, out);
    out.z -= 0.08 * (1 - s * s) * Math.sin(Math.PI * vv);
  }, { segU: 26, segV: 34, uvScale: [40, 52], zones: 8, zoneAxis: 'v' }), pellicleMat);
  backMesh.name = 'studio-chair-mesh-back';
  backMesh.renderOrder = 2;
  group.add(backMesh);

  // ------------------------------------------ 6. back-support "Y" yoke + bolted junction
  const spineGroup = new Group();
  spineGroup.name = 'studio-chair-spine';
  group.add(spineGroup);
  for (const sx of [-1, 1]) {
    const top = backPoint(sx * 0.62, 0.0);
    add(new Mesh(sweepProfileGeometry(track, curve([
      [top.x, top.y - 0.05, top.z - 0.06],
      [sx * 0.62, 4.62, -2.32],
      [sx * 0.34, 4.12, -2.28],
      [0, 3.98, -2.05],
    ]), {
      segments: 26, radialSegments: 12, rx: 0.2, ry: 0.13, thicknessAxis: new Vector3(0, 0.3, 1),
      taper: t => [1 - 0.15 * t, 1],
    }), graphiteMat), spineGroup);
    for (const dy of [0.1, -0.22]) {
      const bolt = add(new Mesh(track(new CylinderGeometry(0.05, 0.05, 0.05, 6)), boltMat), spineGroup, false);
      bolt.rotation.x = Math.PI / 2 - 0.2;
      bolt.position.set(top.x * 0.98, top.y + dy, top.z - 0.17);
    }
  }
  const yoke = add(new Mesh(sweepProfileGeometry(track, curve([
    [0, 3.98, -2.18], [0, 3.97, -1.6], [0, 3.99, -0.95],
  ]), { segments: 12, radialSegments: 12, rx: 0.36, ry: 0.15, thicknessAxis: AX_Y }), graphiteMat), spineGroup);
  yoke.name = 'studio-chair-yoke';
  const junction = add(new Mesh(createSoftCushionGeometry(track, 1.25, 0.34, 0.62, {
    radius: 0.13, puff: 0.05, bulge: 0.06, wrinkle: 0, segs: 4,
  }), graphiteMat), spineGroup);
  junction.position.set(0, 3.99, -2.12);
  for (const bx of [-0.36, -0.12, 0.12, 0.36]) {
    const bolt = add(new Mesh(track(new CylinderGeometry(0.045, 0.045, 0.04, 6)), boltMat), spineGroup, false);
    bolt.position.set(bx, 4.18, -1.35);
  }

  // ------------------------------------- 7. PostureFit-style sacral/lumbar support pads
  const lumbarGroup = new Group();
  lumbarGroup.name = 'studio-chair-lumbar';
  group.add(lumbarGroup);
  const bandV = 0.14;
  const bandPts = [];
  for (let k = 0; k <= 16; k++) {
    const s = -0.98 + (k / 16) * 1.96;
    const p = backPoint(s, bandV);
    p.z -= 0.24;
    bandPts.push(p);
  }
  add(new Mesh(sweepProfileGeometry(track, new CatmullRomCurve3(bandPts), {
    segments: 48, radialSegments: 10, rx: 0.16, ry: 0.06, thicknessAxis: backNormal,
  }), graphiteDarkMat), lumbarGroup);

  const wing = new Shape();
  wing.moveTo(0, -0.34);
  wing.bezierCurveTo(0.34, -0.40, 0.58, -0.22, 0.56, 0.04);
  wing.bezierCurveTo(0.54, 0.34, 0.24, 0.46, 0.0, 0.38);
  wing.bezierCurveTo(-0.22, 0.30, -0.30, 0.10, -0.26, -0.08);
  wing.bezierCurveTo(-0.22, -0.26, -0.14, -0.32, 0, -0.34);
  const wingGeo = track(new ExtrudeGeometry(wing, {
    depth: 0.06, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.04, bevelSegments: 3, curveSegments: 18,
  }));
  wingGeo.center();
  const basisM = new Matrix4();
  const tmpW = new Vector3();
  const tmpU = new Vector3();
  for (const sx of [-1, 1]) {
    const p = backPoint(sx * 0.42, bandV + 0.03);
    tmpW.set(1, 0, 0);
    tmpU.crossVectors(backNormal, tmpW).normalize();
    basisM.makeBasis(tmpW, tmpU, backNormal);
    const pad = add(new Mesh(wingGeo, graphiteMat), lumbarGroup);
    pad.quaternion.setFromRotationMatrix(basisM);
    pad.scale.set(sx, 1, 1);
    pad.position.copy(p).addScaledVector(backNormal, -0.15);
    const dialGeo = new CylinderGeometry(0.17, 0.17, 0.12, 28);
    const dial = add(new Mesh(track(dialGeo), softTouchMat), lumbarGroup);
    dial.quaternion.setFromRotationMatrix(basisM);
    dial.rotateX(Math.PI / 2);
    dial.position.copy(p).addScaledVector(backNormal, -0.40);
    const dialCap = add(new Mesh(track(new CylinderGeometry(0.09, 0.09, 0.125, 20)), hubMat), lumbarGroup, false);
    dialCap.quaternion.copy(dial.quaternion);
    dialCap.position.copy(dial.position).addScaledVector(backNormal, -0.005);
  }

  // ------------------------------------------------- 8. fully adjustable arms & pads
  for (const sx of [-1, 1]) {
    add(new Mesh(sweepProfileGeometry(track, curve([
      [sx * 0.50, 3.99, -1.92],
      [sx * 1.80, 3.94, -1.86],
      [sx * 2.74, 4.06, -1.62],
      [sx * 2.98, 4.62, -1.30],
    ]), { segments: 30, radialSegments: 12, rx: 0.2, ry: 0.13, thicknessAxis: AX_Y }), graphiteMat));
    const post = add(new Mesh(sweepProfileGeometry(track, curve([
      [sx * 2.98, 4.56, -1.32],
      [sx * 3.04, 5.40, -1.02],
      [sx * 3.08, 6.30, -0.62],
    ]), { segments: 20, radialSegments: 14, rx: 0.2, ry: 0.12, thicknessAxis: AX_X }), graphiteMat));
    post.name = 'studio-chair-arm-post';
    const button = add(new Mesh(createSoftCushionGeometry(track, 0.08, 0.36, 0.16, {
      radius: 0.035, puff: 0, bulge: 0.2, wrinkle: 0, segs: 3,
    }), softTouchMat));
    button.position.set(sx * 3.22, 5.86, -0.80);
    button.rotation.x = 0.4;
    const swivel = add(new Mesh(track(new CylinderGeometry(0.22, 0.24, 0.12, 22)), graphiteDarkMat));
    swivel.position.set(sx * 3.08, 6.36, -0.56);
    const carrierPlate = add(new Mesh(track(new RoundedBoxGeometry(0.82, 0.1, 2.45, 3, 0.04)), graphiteMat));
    carrierPlate.position.set(sx * 3.08, 6.45, -0.18);
    const armPad = add(new Mesh(createSoftCushionGeometry(track, 0.92, 0.24, 2.62, {
      radius: 0.11, puff: -0.04, bulge: 0.03, wrinkle: 0, segs: 6,
    }), softTouchMat));
    armPad.name = 'studio-chair-arm-pad';
    armPad.position.set(sx * 3.08, 6.60, -0.15);
    armPad.rotation.y = sx * -0.05;
  }

  return { group, seat: seatMesh, backMembrane: backMesh };
}

/**
 * Airy slub-linen voile curtain panel (window-local space, hangs from rod rings).
 * The cloth is re-tessellated every frame from a closure value:
 *   closure = 0 → gathered at the window side in deep soft pleats,
 *   closure = 1 → drawn across the glass, pleats relaxed (dim-out, still backlit).
 * Includes breeze sway that grows toward the hem and hangs from brass rod rings.
 */
export function createLinenCurtainPanel(track, {
  side = 1,
  height = 16.9,
  topY = 6.0,
  baseZ = 1.05,
  outerX = 7.75,
  openInnerX = 5.95,
  closedInnerX = 0.04,
  pleats = 11,
  segX = 72,
  segY = 34,
  material,
  ringMaterial,
  ringCount = 10,
  rodY = 6.15,
} = {}) {
  const group = new Group();
  group.name = side > 0 ? 'studio-curtain-right' : 'studio-curtain-left';

  const geo = track(new PlaneGeometry(1, 1, segX, segY));
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const mesh = new Mesh(geo, material);
  mesh.name = 'studio-curtain-panel';
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  group.add(mesh);

  const rings = [];
  const ringGeo = track(new TorusGeometry(0.14, 0.026, 8, 18));
  for (let i = 0; i < ringCount; i++) {
    const ring = new Mesh(ringGeo, ringMaterial);
    ring.rotation.y = Math.PI / 2;
    group.add(ring);
    rings.push(ring);
  }

  let lastKey = '';
  function rebuild(closure = 0, time = 0, breeze = 1) {
    const c = Math.min(1, Math.max(0, closure));
    const eased = c * c * (3 - 2 * c);
    const innerX = openInnerX + (closedInnerX - openInnerX) * eased;
    const span = Math.abs(outerX - innerX);
    const amp = 0.10 + 0.34 * Math.min(1, Math.max(0, 1 - span / 7.7));
    const sway = 0.07 * breeze * (1 - 0.55 * eased);

    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      const s = side > 0 ? u : 1 - u; // 0 = leading (inner) edge, 1 = outer edge
      const drop = 1 - v;
      const phase = s * pleats * Math.PI * 2;
      const header = MathUtils.smoothstep(drop, 0.0, 0.05);
      const flare = 0.78 + 0.34 * drop;
      const pleatZ = amp * flare * (0.5 - 0.5 * Math.cos(phase)) * (0.55 + 0.45 * header);
      const breezeWave = Math.sin(time * 0.85 + s * 4.2 + side * 1.3) * Math.pow(drop, 1.7);
      const flutter = Math.sin(time * 1.9 + s * 11.0 + drop * 3.0) * 0.18 * Math.pow(drop, 2.2);
      const x = side * (innerX + (outerX - innerX) * s) + side * sway * 0.35 * Math.pow(drop, 2) * Math.sin(time * 0.62 + s * 2.4);
      const y = topY - drop * height + 0.05 * Math.sin(phase) * Math.pow(drop, 6);
      const z = baseZ + pleatZ + sway * (breezeWave + flutter);
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    geo.computeBoundingBox();

    for (let k = 0; k < rings.length; k++) {
      const s = rings.length === 1 ? 0.5 : k / (rings.length - 1);
      rings[k].position.set(side * (innerX + (outerX - innerX) * s), rodY, baseZ);
    }
    return { innerX, amp };
  }

  rebuild(0, 0);

  return {
    group,
    mesh,
    rings,
    rebuild,
    update({ closure = 0, time = 0, breeze = 1 } = {}) {
      const key = `${closure.toFixed(4)}:${breeze > 0 ? time.toFixed(2) : 'still'}`;
      if (key === lastKey) return;
      lastKey = key;
      rebuild(closure, time, breeze);
    },
  };
}

export function createStudioProceduralTextures(track) {
  function makeDataTex(width, height, generator, repeat = true, srgb = true) {
    const data = new Uint8Array(width * height * 4);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const u = x / width;
        const v = y / height;
        const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        const rnd = n - Math.floor(n);
        const rgba = generator(u, v, x, y, rnd);
        const idx = (y * width + x) * 4;
        data[idx] = rgba[0];
        data[idx + 1] = rgba[1];
        data[idx + 2] = rgba[2];
        data[idx + 3] = rgba[3];
      }
    }
    const tex = track(new DataTexture(data, width, height, RGBAFormat));
    tex.wrapS = tex.wrapT = repeat ? RepeatWrapping : ClampToEdgeWrapping;
    if (srgb) tex.colorSpace = SRGBColorSpace;
    tex.minFilter = repeat ? LinearMipmapLinearFilter : LinearFilter;
    tex.magFilter = LinearFilter;
    tex.generateMipmaps = repeat;
    tex.needsUpdate = true;
    return tex;
  }

  const wood = makeDataTex(512, 128, (u, v, _x, _y, rnd) => {
    const bend = Math.sin(u * 5.2 + v * 2.8) * 0.026 + Math.sin(u * 12.4 + v * 6.5) * 0.008;
    const grain = Math.sin((v + bend) * 152.0 + Math.sin(u * 14.0 + v * 10.0) * 1.7);
    const rings = Math.sin((v + bend) * 32.0 + Math.sin(u * 4.2) * 1.15);
    let val = 234 + rings * 5.2 + grain * 2.4 + (rnd - 0.5) * 5.5;
    const knot = Math.hypot((u - 0.68) * 3.4, (v - 0.46) * 0.92);
    if (knot < 0.22) {
      val -= (1 - knot / 0.22) * (7 + 3.5 * Math.sin(knot * 88.0));
    }
    const c = Math.max(180, Math.min(255, Math.round(val)));
    return [c, Math.round(c * 0.98), Math.round(c * 0.95), 255];
  });

  const felt = makeDataTex(256, 256, (_u, _v, x, y, rnd) => {
    const twill = Math.sin((x + y) * 0.95) * 6 + Math.sin((x - y) * 0.95) * 5;
    const fiber = (rnd - 0.5) * 20;
    const c = Math.max(165, Math.min(250, Math.round(218 + twill + fiber)));
    return [c, c, Math.min(255, c + 2), 255];
  });
  felt.repeat.set(6, 4);

  const plaster = makeDataTex(256, 256, (u, v, _x, _y, rnd) => {
    const cloud = Math.sin(u * Math.PI * 4) * Math.cos(v * Math.PI * 4) * 4;
    const c = Math.max(210, Math.min(255, Math.round(240 + cloud + (rnd - 0.5) * 11)));
    return [c, c, Math.round(c * 0.99), 255];
  });
  plaster.repeat.set(5, 4);

  const linen = makeDataTex(128, 128, (_u, _v, x, y, rnd) => {
    const warp = Math.sin(x * Math.PI * 0.5) * 6.5;
    const weft = Math.sin(y * Math.PI * 0.5) * 6.5;
    const c = Math.max(195, Math.min(255, Math.round(230 + warp + weft + (rnd - 0.5) * 8)));
    return [c, c, Math.round(c * 0.98), 255];
  });
  linen.repeat.set(8, 8);

  const paper = makeDataTex(128, 128, (_u, v, _x, _y, rnd) => {
    const laid = Math.sin(v * 380.0) * 2.5;
    const c = Math.max(218, Math.min(255, Math.round(244 + laid + (rnd - 0.5) * 10)));
    return [c, c, Math.round(c * 0.98), 255];
  });

  const contactShadow = makeDataTex(128, 128, (u, v) => {
    const dx = (u - 0.5) * 2;
    const dy = (v - 0.5) * 2;
    const r = Math.min(1, Math.hypot(dx, dy));
    const falloff = Math.pow(1 - r * r, 2.35);
    return [18, 14, 10, Math.round(falloff * 255)];
  }, false, false);

  // Looped bouclé yarn: clustered curly loops with soft fibrous depth (for sofa upholstery)
  const boucle = makeDataTex(128, 128, (u, v, x, y, rnd) => {
    let loops = 0;
    for (let k = 0; k < 3; k += 1) {
      const cx = (Math.sin((k + 1) * 12.9898 + Math.floor(x / 9) * 78.233) * 43758.5453) % 1;
      const ox = ((x % 9) / 9) - Math.abs(cx);
      const oy = ((y % 9) / 9) - Math.abs((cx * 7.31) % 1);
      const r = Math.hypot(ox, oy);
      loops += Math.max(0, 1 - Math.abs(r - 0.32) * 7.5);
    }
    const fiber = Math.sin(x * 2.3 + Math.sin(y * 1.7) * 2.0) * 0.5 + 0.5;
    const c = Math.max(150, Math.min(255, Math.round(206 + loops * 16 + fiber * 9 + (rnd - 0.5) * 26)));
    return [c, Math.round(c * 0.985), Math.round(c * 0.965), 255];
  });
  boucle.repeat.set(5, 5);

  // Chunky hand-knit stockinette (V-stitch columns) for the draped throw blanket
  const knit = makeDataTex(128, 128, (u, v, x, y, rnd) => {
    const col = (x % 16) / 16;
    const row = (y % 12) / 12;
    const vShape = Math.abs(col - 0.5) * 2;
    const stitch = Math.cos((row + vShape * 0.5) * Math.PI * 2) * 0.5 + 0.5;
    const gutter = Math.min(1, Math.abs(col - 0.5) * 2.4);
    const c = Math.max(140, Math.min(255, Math.round(190 + stitch * 46 - gutter * gutter * 22 + (rnd - 0.5) * 12)));
    return [c, c, c, 255];
  });
  knit.repeat.set(6, 6);

  // Fine woven ergonomic-chair elastomer mesh (RGB = strand albedo, A = open weave holes)
  const weave = makeDataTex(64, 64, (_u, _v, x, y) => {
    const sx = Math.abs(((x % 8) / 8) - 0.5) * 2;
    const sy = Math.abs(((y % 8) / 8) - 0.5) * 2;
    const strand = Math.max(1 - sx * 1.55, 1 - sy * 1.55);
    const a = Math.max(0, Math.min(1, strand * 1.6));
    const c = Math.round(150 + strand * 90);
    return [c, c, c, Math.round(70 + a * 185)];
  }, true, false);
  weave.repeat.set(26, 30);

  // 8-zone elastomer pellicle: thick vertical elastomer monofilaments + fine horizontal yarns
  // (RGB = strand albedo with specular-ish centre highlight, A = open weave between strands)
  const pellicle = makeDataTex(48, 48, (_u, _v, x, y) => {
    const fx = (x % 6) / 6;
    const fy = (y % 4) / 4;
    const filament = Math.max(0, 1 - Math.abs(fx - 0.5) * 3.2);
    const yarn = Math.max(0, 1 - Math.abs(fy - 0.5) * 4.4);
    const strand = Math.max(filament, yarn * 0.85);
    const highlight = filament > 0.75 ? 26 : 0;
    const c = Math.round(118 + strand * 96 + highlight);
    return [c, c, Math.min(255, c + 4), Math.round(40 + Math.min(1, strand * 1.5) * 215)];
  }, true, false);

  // Translucent slub-linen voile weave: irregular slub threads with airy open gaps
  const voile = makeDataTex(128, 128, (_u, _v, x, y, rnd) => {
    const warp = Math.sin(x * Math.PI * 0.5) * 0.5 + 0.5;
    const weft = Math.sin(y * Math.PI * 0.5) * 0.5 + 0.5;
    const slub = Math.max(0, Math.sin(y * 0.21 + Math.sin(x * 0.05) * 3.0)) * 0.35;
    const density = Math.min(1, warp * 0.55 + weft * 0.55 + slub);
    const c = Math.round(232 + density * 20 + (rnd - 0.5) * 6);
    return [c, c, Math.round(c * 0.985), Math.round(150 + density * 105)];
  }, true, true);
  voile.repeat.set(14, 18);

  // Hand-woven striped cotton (cream ground + rust & ink pinstripes) for the lumbar pillow
  const stripe = makeDataTex(128, 64, (u, _v, x, y, rnd) => {
    const band = (u * 8) % 1;
    let r = 236;
    let g = 226;
    let b = 208;
    if (band > 0.12 && band < 0.22) { r = 176; g = 92; b = 58; }
    else if (band > 0.30 && band < 0.33) { r = 52; g = 58; b = 72; }
    const thread = Math.sin(y * Math.PI * 0.5) * 6 + (rnd - 0.5) * 10;
    return [
      Math.max(0, Math.min(255, Math.round(r + thread))),
      Math.max(0, Math.min(255, Math.round(g + thread))),
      Math.max(0, Math.min(255, Math.round(b + thread))),
      255,
    ];
  });

  return { wood, felt, plaster, linen, paper, contactShadow, boucle, knit, weave, pellicle, voile, stripe };
}

export function applyTimberGrainUV(geometry, dimensions) {
  const longest = dimensions.indexOf(Math.max(...dimensions));
  const pos = geometry.attributes.position;
  const norm = geometry.attributes.normal;
  const uv = geometry.attributes.uv;
  if (!pos || !norm || !uv) return geometry;
  for (let i = 0; i < pos.count; i++) {
    const coords = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    const n = [Math.abs(norm.getX(i)), Math.abs(norm.getY(i)), Math.abs(norm.getZ(i))];
    const face = n.indexOf(Math.max(...n));
    const sec = [0, 1, 2].find(axis => axis !== longest && axis !== face) ?? ((longest + 1) % 3);
    uv.setXY(
      i,
      coords[longest] / Math.max(0.05, dimensions[longest]) + 0.5,
      coords[sec] / Math.max(0.05, dimensions[sec]) + 0.5
    );
  }
  uv.needsUpdate = true;
  return geometry;
}

export function createContactShadowFactory(track, shadowTexture) {
  const unitPlane = track(new PlaneGeometry(1, 1));
  unitPlane.rotateX(-Math.PI / 2);
  return function addContactShadow(parent, x, y, z, width, depth, opacity = 0.28, rotY = 0) {
    const mat = track(new MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }));
    const decal = new Mesh(unitPlane, mat);
    decal.name = 'studio-contact-shadow';
    decal.position.set(x, y + 0.002, z);
    decal.rotation.y = rotY;
    decal.scale.set(width, 1, depth);
    decal.renderOrder = 1;
    parent.add(decal);
    return decal;
  };
}

/**
 * 1. Maxime Heckel–style Volumetric Sunbeams ("On Shaping Light")
 */
export function createVolumetricSunbeams(track) {
  const group = new Group();
  group.name = 'studio-volumetric-beams';

  const uniforms = {
    uTime: { value: 0 },
    uIntensity: { value: 1.0 },
    uFocusFade: { value: 1.0 },
    uColor: { value: new Color('#fff0ce') },
  };

  const beamMat = track(new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: CustomBlending,
    blendEquation: AddEquation,
    blendSrc: SrcAlphaFactor,
    blendDst: OneFactor,
    blendEquationAlpha: AddEquation,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: OneFactor,
    side: DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uFocusFade;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // Longitudinal falloff along the sun shaft + soft lateral edges
        float along = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
        float across = sin(vUv.x * 3.14159265);
        across = pow(max(0.0, across), 1.85);

        // View-angle Fresnel softening so planes never reveal hard edges
        float facing = abs(dot(normalize(vWorldNormal), normalize(vViewDir)));
        float fresnelSoft = smoothstep(0.04, 0.55, facing);

        // Animated window-mullion & foliage light-curtain modulation
        float streak1 = noise(vec2(vUv.x * 7.5 + uTime * 0.045, vUv.y * 2.2 - uTime * 0.06));
        float streak2 = noise(vec2(vUv.x * 15.0 - uTime * 0.03, vUv.y * 3.5 + uTime * 0.04));
        float curtain = 0.58 + 0.42 * (streak1 * 0.65 + streak2 * 0.35);

        float alpha = along * across * fresnelSoft * curtain * 0.082 * uIntensity * uFocusFade;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  }));

  const beamGeo = track(new PlaneGeometry(3.8, 12.5, 1, 1));
  const configs = [
    { pos: [-5.6, 3.8, -1.65], rot: [0.06, 0.18, -0.68], scale: [1.0, 1.0, 1.0] },
    { pos: [-4.8, 3.4, 0.45], rot: [-0.08, -0.14, -0.66], scale: [0.85, 0.96, 1.0] },
    { pos: [-5.2, 4.1, -0.65], rot: [0.28, 0.42, -0.67], scale: [0.92, 1.02, 1.0] },
  ];
  for (const cfg of configs) {
    const shaft = new Mesh(beamGeo, beamMat);
    shaft.position.set(...cfg.pos);
    shaft.rotation.set(...cfg.rot);
    shaft.scale.set(...cfg.scale);
    shaft.renderOrder = 4;
    group.add(shaft);
  }

  return {
    group,
    update({ time = 0, evening = false, lampOn = true, focusMix = 0, sunlight = 1 }) {
      uniforms.uTime.value = time;
      const daylight = 0.42 * (0.15 + 0.85 * Math.min(1, Math.max(0, sunlight)));
      const targetIntensity = evening ? (lampOn ? 0.22 : 0.05) : daylight;
      uniforms.uIntensity.value = targetIntensity;
      uniforms.uFocusFade.value = Math.max(0, 1 - focusMix * 1.25);
      uniforms.uColor.value.set(evening ? '#ffd394' : '#f7e6c4');
      group.visible = uniforms.uFocusFade.value > 0.01;
    },
  };
}

/**
 * 2. Interactive Sunlit Floating Dust Motes (swirls gently around 3D mouse ray)
 */
export function createInteractiveDustParticles(track, {
  count = 150,
  min = [-5.4, 0.22, -2.6],
  max = [4.2, 4.82, 1.8],
  name = 'studio-dust-motes',
  sizeScale = 1.0,
  drift = 1.0,
  dayOpacity = 0.78,
  color = '#fff4da',
} = {}) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    // Deterministic Halton-like distribution through the sunlit air volume
    const s1 = ((i * 0.6180339887) % 1);
    const s2 = ((i * 0.3819660113 + 0.17) % 1);
    const s3 = ((i * 0.7548776662 + 0.43) % 1);
    positions[i * 3] = min[0] + s1 * (max[0] - min[0]);
    positions[i * 3 + 1] = min[1] + s2 * (max[1] - min[1]);
    positions[i * 3 + 2] = min[2] + s3 * (max[2] - min[2]);

    seeds[i * 3] = s1 * Math.PI * 2;
    seeds[i * 3 + 1] = (0.55 + s2 * 0.95) * sizeScale; // particle size factor
    seeds[i * 3 + 2] = (0.4 + s3 * 0.8) * drift;        // drift frequency
  }

  const geo = track(new BufferGeometry());
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new Float32BufferAttribute(seeds, 3));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uPointerWorld: { value: new Vector3(0, -10, 0) },
    uOpacity: { value: 0.72 },
    uColor: { value: new Color('#fff3d6') },
  };

  const mat = track(new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: CustomBlending,
    blendEquation: AddEquation,
    blendSrc: SrcAlphaFactor,
    blendDst: OneFactor,
    blendEquationAlpha: AddEquation,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: OneFactor,
    vertexShader: `
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform vec3 uPointerWorld;
      varying float vAlpha;

      void main() {
        float phase = aSeed.x;
        float sizeScale = aSeed.y;
        float speed = aSeed.z;

        vec3 p = position;
        p.x += sin(uTime * 0.32 * speed + phase) * 0.22 + cos(uTime * 0.17 + p.y) * 0.09;
        p.y += sin(uTime * 0.26 * speed + phase * 1.7) * 0.18;
        p.z += cos(uTime * 0.29 * speed + phase * 0.8) * 0.20;

        // Interactive curl/repulsion around cursor world projection
        vec3 toPoint = p - uPointerWorld;
        float dist = length(toPoint);
        float push = smoothstep(1.65, 0.05, dist);
        vec3 tangent = normalize(vec3(-toPoint.z, 0.35, toPoint.x) + vec3(0.0001));
        p += (normalize(toPoint + vec3(0.0, 0.001, 0.0)) * 0.34 + tangent * 0.26) * push;

        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = clamp((15.0 * sizeScale * uPixelRatio) / max(0.8, -mvPos.z), 1.5, 11.0);

        // Twinkle gently in sunbeams
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.3 * speed + phase * 3.1);
        vAlpha = twinkle * (1.0 + push * 0.45);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - vec2(0.5);
        float r = length(d) * 2.0;
        if (r > 1.0) discard;
        float core = pow(1.0 - r, 2.2);
        gl_FragColor = vec4(uColor, core * vAlpha * uOpacity * 0.48);
      }
    `,
  }));

  const points = new Points(geo, mat);
  points.name = name;
  points.renderOrder = 5;
  points.frustumCulled = false;

  return {
    points,
    update({ time = 0, dpr = 1, pointerWorld = null, evening = false, lampOn = true, focusMix = 0, sunlight = 1 }) {
      uniforms.uTime.value = time;
      uniforms.uPixelRatio.value = dpr;
      if (pointerWorld) uniforms.uPointerWorld.value.copy(pointerWorld);
      const baseOpacity = evening ? (lampOn ? 0.52 : 0.16) : dayOpacity;
      const sun = 0.18 + 0.82 * Math.min(1, Math.max(0, sunlight));
      uniforms.uOpacity.value = baseOpacity * sun * Math.max(0, 1 - focusMix * 1.3);
      uniforms.uColor.value.set(evening ? '#ffd9a0' : color);
      points.visible = uniforms.uOpacity.value > 0.01;
    },
  };
}

/**
 * 7. Refined Minimalist Atelier Task Lamp (Muted Champagne-Pewter, Walnut Collar & Warm Alabaster-Linen Shade)
 */
export function createSculptedBankersLamp(track, shadow) {
  const lamp = new Group();
  lamp.name = 'studio-lamp';

  // Muted warm satin champagne-pewter hardware (harmonizes softly with cream plaster & white oak)
  const satinPewterMat = track(new MeshStandardMaterial({
    color: '#b6a995',
    roughness: 0.34,
    metalness: 0.74,
  }));
  const walnutAccentMat = track(new MeshStandardMaterial({
    color: '#7b5c42',
    roughness: 0.58,
    metalness: 0.05,
  }));

  // Low-profile spun champagne-pewter disc plinth (`LatheGeometry`)
  const baseProfile = [
    new Vector2(0, 0),
    new Vector2(0.275, 0),
    new Vector2(0.285, 0.012),
    new Vector2(0.278, 0.030),
    new Vector2(0.165, 0.036),
    new Vector2(0.155, 0.022),
    new Vector2(0, 0.022),
  ];
  const lampBase = new Mesh(track(new LatheGeometry(baseProfile, 48)), satinPewterMat);
  lampBase.castShadow = shadow;
  lampBase.receiveShadow = shadow;
  lamp.add(lampBase);

  // Turned warm walnut inset collar & slender stem ferrule
  const collarProfile = [
    new Vector2(0, 0.022),
    new Vector2(0.158, 0.022),
    new Vector2(0.162, 0.044),
    new Vector2(0.132, 0.062),
    new Vector2(0.042, 0.072),
    new Vector2(0.032, 0.145),
    new Vector2(0, 0.145),
  ];
  const woodCollar = new Mesh(track(new LatheGeometry(collarProfile, 40)), walnutAccentMat);
  woodCollar.castShadow = shadow;
  woodCollar.receiveShadow = shadow;
  lamp.add(woodCollar);

  // Slender architectural stem rising with a gentle organic poise
  const stemCurve = new CatmullRomCurve3([
    new Vector3(-0.04, 0.12, -0.02),
    new Vector3(-0.07, 0.86, -0.04),
    new Vector3(-0.05, 1.54, -0.02),
    new Vector3(0.02, 1.86, 0.02),
  ]);
  const lampStem = new Mesh(track(new TubeGeometry(stemCurve, 32, 0.0155, 14, false)), satinPewterMat);
  lampStem.castShadow = shadow;
  lamp.add(lampStem);

  // Precision-machined knuckle joint + slender cantilevered boom arm
  const knuckle = new Mesh(track(new CylinderGeometry(0.026, 0.026, 0.062, 20)), satinPewterMat);
  knuckle.rotation.z = Math.PI / 2;
  knuckle.position.set(0.02, 1.86, 0.02);
  lamp.add(knuckle);

  const armCurve = new CatmullRomCurve3([
    new Vector3(-0.12, 1.89, -0.03),
    new Vector3(0.02, 1.86, 0.02),
    new Vector3(0.24, 1.81, 0.11),
  ]);
  const lampArm = new Mesh(track(new TubeGeometry(armCurve, 20, 0.0115, 12, false)), satinPewterMat);
  lampArm.castShadow = shadow;
  lamp.add(lampArm);

  // Counterweight finial at rear of boom arm
  const counterWeight = new Mesh(track(new CylinderGeometry(0.018, 0.018, 0.068, 16)), walnutAccentMat);
  counterWeight.rotation.z = Math.PI / 2 - 0.16;
  counterWeight.position.set(-0.14, 1.895, -0.038);
  lamp.add(counterWeight);

  // Tailored Warm Alabaster / Oatmeal-Stone Conical Atelier Shade (`LatheGeometry`)
  const shadeGroup = new Group();
  shadeGroup.position.set(0.25, 1.79, 0.12);
  shadeGroup.rotation.z = -0.14;
  shadeGroup.rotation.x = 0.10;
  lamp.add(shadeGroup);

  const shadeMat = track(new MeshPhysicalMaterial({
    color: '#dfd6c7',
    roughness: 0.42,
    metalness: 0.02,
    transmission: 0.20,
    thickness: 0.12,
    clearcoat: 0.24,
    clearcoatRoughness: 0.28,
    emissive: new Color('#ebd3ad'),
    emissiveIntensity: 0.16,
    side: DoubleSide,
  }));

  const shadeProfile = [
    new Vector2(0.052, 0.115),
    new Vector2(0.098, 0.108),
    new Vector2(0.168, 0.032),
    new Vector2(0.248, -0.082),
    new Vector2(0.308, -0.185),
    new Vector2(0.314, -0.196),
    new Vector2(0.302, -0.198),
    new Vector2(0.240, -0.086),
    new Vector2(0.160, 0.028),
    new Vector2(0.090, 0.102),
  ];
  const lampShade = new Mesh(track(new LatheGeometry(shadeProfile, 48)), shadeMat);
  lampShade.castShadow = shadow;
  lampShade.receiveShadow = shadow;
  shadeGroup.add(lampShade);

  // Warm porcelain-enamel inner reflector lining
  const innerMat = track(new MeshStandardMaterial({
    color: '#f5ede0',
    roughness: 0.50,
    emissive: new Color('#ffd99c'),
    emissiveIntensity: 0.42,
    side: DoubleSide,
  }));
  const innerShade = new Mesh(track(new ConeGeometry(0.288, 0.27, 40, 1, true)), innerMat);
  innerShade.position.y = -0.052;
  shadeGroup.add(innerShade);

  // Spun champagne-pewter top vent cap & tiny finial above shade
  const ventCapProfile = [
    new Vector2(0, 0.136),
    new Vector2(0.022, 0.136),
    new Vector2(0.020, 0.118),
    new Vector2(0.068, 0.115),
    new Vector2(0.072, 0.106),
    new Vector2(0, 0.106),
  ];
  const ventCap = new Mesh(track(new LatheGeometry(ventCapProfile, 32)), satinPewterMat);
  shadeGroup.add(ventCap);

  // Soft Frosted Pearl Bulb Diffuser tucked inside the shade
  const bulbMat = track(new MeshStandardMaterial({
    color: '#fff6e4',
    roughness: 0.28,
    emissive: new Color('#ffcb7d'),
    emissiveIntensity: 0.95,
  }));
  const lampDiffuser = new Mesh(track(new SphereGeometry(0.072, 20, 16)), bulbMat);
  lampDiffuser.scale.set(1.0, 0.88, 1.0);
  lampDiffuser.position.set(0, -0.055, 0);
  shadeGroup.add(lampDiffuser);

  // Delicate Interactive Pull-Cord & Turned Teardrop Pendant
  const chainGroup = new Group();
  chainGroup.position.set(-0.08, -0.06, 0.06);
  shadeGroup.add(chainGroup);
  const chainRod = new Mesh(track(new CylinderGeometry(0.0042, 0.0042, 0.30, 8)), satinPewterMat);
  chainRod.position.y = -0.15;
  chainGroup.add(chainRod);
  const acorn = new Mesh(track(new SphereGeometry(0.019, 14, 12)), satinPewterMat);
  acorn.scale.set(0.82, 1.42, 0.82);
  acorn.position.y = -0.31;
  chainGroup.add(acorn);

  let pullBounce = 0;

  return {
    group: lamp,
    hitMeshes: [lampBase, woodCollar, lampStem, lampArm, lampShade, ventCap, lampDiffuser, acorn],
    pullChain() {
      pullBounce = 1.0;
    },
    setLit({ lampOn = true, evening = false }) {
      shadeMat.emissiveIntensity = lampOn ? (evening ? 0.46 : 0.16) : 0.0;
      innerMat.emissiveIntensity = lampOn ? (evening ? 0.95 : 0.42) : 0.0;
      bulbMat.emissiveIntensity = lampOn ? (evening ? 1.85 : 0.95) : 0.0;
      bulbMat.color.set(lampOn ? '#fff6e4' : '#c8c4bc');
    },
    update({ time = 0, dt = 0.016 }) {
      pullBounce = Math.max(0, pullBounce - dt * 2.2);
      const swing = Math.sin(time * 14) * pullBounce * 0.20;
      chainGroup.rotation.z = swing;
      chainGroup.position.y = -0.06 - Math.sin(pullBounce * Math.PI) * 0.048;
    },
  };
}

/**
 * 10. Interactive 3×3×3 Mechanical Speedcube (`魔方`)
 *     - Authentic 56mm (`0.56` world units) competition-grade 3×3×3 cube
 *     - Internal 3-axis gunmetal spider core + brass tension collars visible during 45° mid-turns
 *     - 26 individual rounded-bevel injection-molded ABS cubies with 54 clearcoat WCA tile inlays
 *     - Real 3D group-theoretic face-layer twisting (`90°` per click with speedcube magnetic snap):
 *       clicking any visible face twists that exact `3×3×1` slice around X, Y, or Z with zero drift!
 */
export function createPhotorealisticRubiksCube(track, shadow = true, microBumpTex = null) {
  const group = new Group();
  group.name = 'studio-rubiks-cube';

  const pitch = 0.186;       // Center-to-center cubie spacing -> total cube span ~0.564u (56.4mm)
  const cubieSize = 0.1802;  // 0.58mm physical mechanical seam gap between adjacent cubies
  const halfHeight = (pitch * 2 + cubieSize) / 2;

  // Turntable wrapper (showcase spin during the animated solve) → assembly (cubies & core)
  const spinner = new Group();
  spinner.name = 'studio-rubiks-spinner';
  group.add(spinner);
  const assembly = new Group();
  assembly.position.y = halfHeight;
  spinner.add(assembly);

  // Solve-celebration sparkle burst: WCA-coloured confetti motes spiralling out of the cube
  const sparkleCount = 72;
  const sparklePos = new Float32Array(sparkleCount * 3);
  const sparkleSeed = new Float32Array(sparkleCount * 4);
  const sparklePalette = ['#ffffff', '#ffd23a', '#e8352c', '#ff8a1e', '#22a35a', '#2f6fe0'].map(h => new Color(h));
  const sparkleCol = new Float32Array(sparkleCount * 3);
  for (let i = 0; i < sparkleCount; i++) {
    const a = (i / sparkleCount) * Math.PI * 2 * 3.0;
    sparkleSeed[i * 4] = a;
    sparkleSeed[i * 4 + 1] = 0.55 + ((i * 0.618) % 1) * 0.65;
    sparkleSeed[i * 4 + 2] = ((i * 0.381 + 0.2) % 1) * 2 - 1;
    sparkleSeed[i * 4 + 3] = 0.6 + ((i * 0.754) % 1) * 0.8;
    const c = sparklePalette[i % sparklePalette.length];
    sparkleCol[i * 3] = c.r;
    sparkleCol[i * 3 + 1] = c.g;
    sparkleCol[i * 3 + 2] = c.b;
  }
  const sparkleGeo = track(new BufferGeometry());
  sparkleGeo.setAttribute('position', new Float32BufferAttribute(sparklePos, 3));
  sparkleGeo.setAttribute('aSeed', new Float32BufferAttribute(sparkleSeed, 4));
  sparkleGeo.setAttribute('aColor', new Float32BufferAttribute(sparkleCol, 3));
  const sparkleUniforms = { uProgress: { value: 0 }, uPixelRatio: { value: 1 } };
  const sparkleMat = track(new ShaderMaterial({
    uniforms: sparkleUniforms,
    transparent: true,
    depthWrite: false,
    blending: CustomBlending,
    blendEquation: AddEquation,
    blendSrc: SrcAlphaFactor,
    blendDst: OneMinusSrcAlphaFactor,
    blendEquationAlpha: AddEquation,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: OneFactor,
    vertexShader: `
      attribute vec4 aSeed;
      attribute vec3 aColor;
      uniform float uProgress;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float p = uProgress;
        float burst = 1.0 - pow(1.0 - p, 2.4);
        float ang = aSeed.x + burst * 2.6 * aSeed.w;
        float r = 0.32 + burst * aSeed.y;
        vec3 pos = vec3(cos(ang) * r, ${halfHeight.toFixed(4)} + aSeed.z * 0.22 + sin(p * 3.14159) * 0.42 * aSeed.w - p * p * 0.3, sin(ang) * r);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((9.0 * uPixelRatio * aSeed.w) / max(0.4, -mv.z), 1.5, 14.0);
        vColor = aColor;
        vAlpha = smoothstep(0.0, 0.08, p) * (1.0 - smoothstep(0.62, 1.0, p));
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float r = length(d) * 2.0;
        if (r > 1.0) discard;
        float core = smoothstep(1.0, 0.25, r);
        gl_FragColor = vec4(vColor, core * vAlpha);
      }
    `,
  }));
  const sparkles = new Points(sparkleGeo, sparkleMat);
  sparkles.name = 'studio-rubiks-sparkles';
  sparkles.frustumCulled = false;
  sparkles.visible = false;
  sparkles.renderOrder = 6;
  group.add(sparkles);

  // 1. Internal 3-Axis Core Spider + Anti-Pop Track Drum + Brass Tension Washers (visible mid-twist)
  const coreMat = track(new MeshStandardMaterial({
    color: '#181b22',
    roughness: 0.44,
    metalness: 0.68,
  }));
  const screwMat = track(new MeshStandardMaterial({
    color: '#c4a26a',
    roughness: 0.30,
    metalness: 0.85,
  }));
  const coreGroup = new Group();
  coreGroup.name = 'studio-rubiks-core';
  const coreSphere = new Mesh(track(new SphereGeometry(0.185, 22, 18)), coreMat);
  coreGroup.add(coreSphere);

  const axleGeo = track(new CylinderGeometry(0.022, 0.022, pitch * 2.02, 12));
  const collarGeo = track(new CylinderGeometry(0.044, 0.044, 0.024, 14));
  for (const rot of [
    [0, 0, 0],
    [Math.PI / 2, 0, 0],
    [0, 0, Math.PI / 2],
  ]) {
    const axle = new Mesh(axleGeo, coreMat);
    axle.rotation.set(rot[0], rot[1], rot[2]);
    coreGroup.add(axle);

    for (const sign of [-1, 1]) {
      const collar = new Mesh(collarGeo, screwMat);
      collar.rotation.set(rot[0], rot[1], rot[2]);
      if (rot[0] !== 0) collar.position.z = sign * pitch * 0.62;
      else if (rot[2] !== 0) collar.position.x = sign * pitch * 0.62;
      else collar.position.y = sign * pitch * 0.62;
      coreGroup.add(collar);
    }
  }
  assembly.add(coreGroup);

  // 2. Injection-Molded Satin Black ABS Cubie Shell
  const absPlasticMat = track(new MeshPhysicalMaterial({
    color: '#14161b',
    bumpMap: microBumpTex || null,
    bumpScale: microBumpTex ? 0.0012 : 0,
    roughness: 0.33,
    metalness: 0.04,
    clearcoat: 0.34,
    clearcoatRoughness: 0.26,
    reflectivity: 0.55,
  }));

  const cubieGeo = track(new RoundedBoxGeometry(cubieSize, cubieSize, cubieSize, 4, 0.025));

  // 3. Glossy Competition WCA Sticker/Tile Materials
  const WCA_PALETTE = {
    white: '#f2f0e8',
    yellow: '#ecc014',
    red: '#bc2020',
    orange: '#e46012',
    green: '#14803a',
    blue: '#164fad',
  };
  const tileMats = {};
  for (const [colorKey, hex] of Object.entries(WCA_PALETTE)) {
    tileMats[colorKey] = track(new MeshPhysicalMaterial({
      color: hex,
      bumpMap: microBumpTex || null,
      bumpScale: microBumpTex ? 0.0007 : 0,
      roughness: 0.16,
      metalness: 0.02,
      clearcoat: 0.94,
      clearcoatRoughness: 0.08,
      ior: 1.52,
      reflectivity: 0.68,
    }));
  }

  const tileSpan = 0.144;
  const tileThick = 0.0062;
  const tileGeo = track(new RoundedBoxGeometry(tileSpan, tileSpan, tileThick, 3, 0.019));
  const wellGeo = track(new PlaneGeometry(tileSpan + 0.008, tileSpan + 0.008));
  const wellMat = track(new MeshStandardMaterial({
    color: '#0b0c10',
    roughness: 0.58,
    metalness: 0.06,
  }));

  const logoRingGeo = track(new TorusGeometry(0.026, 0.0032, 8, 20));
  const logoRingMat = track(new MeshStandardMaterial({
    color: '#9aa3b2',
    roughness: 0.35,
    metalness: 0.55,
  }));

  const INITIAL_FACES = [
    { n: [0, 1, 0], color: 'white' },
    { n: [0, -1, 0], color: 'yellow' },
    { n: [0, 0, 1], color: 'red' },
    { n: [0, 0, -1], color: 'orange' },
    { n: [-1, 0, 0], color: 'green' },
    { n: [1, 0, 0], color: 'blue' },
  ];

  const cubiesRoot = new Group();
  cubiesRoot.name = 'studio-rubiks-cubies';
  const turnPivot = new Group();
  turnPivot.name = 'studio-rubiks-turn-pivot';
  assembly.add(cubiesRoot);
  assembly.add(turnPivot);

  const cubies = [];
  const hitMeshes = [];
  const tiles = [];

  for (let ix = -1; ix <= 1; ix++) {
    for (let iy = -1; iy <= 1; iy++) {
      for (let iz = -1; iz <= 1; iz++) {
        if (ix === 0 && iy === 0 && iz === 0) continue;

        const cubieNode = new Group();
        cubieNode.name = `cubie-${ix}_${iy}_${iz}`;
        cubieNode.position.set(ix * pitch, iy * pitch, iz * pitch);

        const cubieEntry = {
          grid: [ix, iy, iz],
          home: [ix, iy, iz],
          node: cubieNode,
        };

        const bodyMesh = new Mesh(cubieGeo, absPlasticMat);
        bodyMesh.castShadow = shadow;
        bodyMesh.receiveShadow = shadow;
        bodyMesh.userData.cubieEntry = cubieEntry;
        cubieNode.add(bodyMesh);
        hitMeshes.push(bodyMesh);

        for (const f of INITIAL_FACES) {
          const [nx, ny, nz] = f.n;
          if (nx * ix + ny * iy + nz * iz <= 0) continue;

          const stickerMount = new Group();
          stickerMount.position.set(
            nx * (cubieSize / 2),
            ny * (cubieSize / 2),
            nz * (cubieSize / 2)
          );
          if (nx === 1) stickerMount.rotation.y = Math.PI / 2;
          else if (nx === -1) stickerMount.rotation.y = -Math.PI / 2;
          else if (ny === 1) stickerMount.rotation.x = -Math.PI / 2;
          else if (ny === -1) stickerMount.rotation.x = Math.PI / 2;
          else if (nz === -1) stickerMount.rotation.y = Math.PI;

          const seat = new Mesh(wellGeo, wellMat);
          seat.position.z = 0.0005;
          stickerMount.add(seat);

          const tile = new Mesh(tileGeo, tileMats[f.color]);
          tile.position.z = tileThick * 0.42;
          tile.castShadow = shadow;
          tile.receiveShadow = shadow;
          tile.userData.cubieEntry = cubieEntry;
          tile.userData.initialNormal = new Vector3(nx, ny, nz);
          tile.userData.color = f.color;
          stickerMount.add(tile);
          hitMeshes.push(tile);
          tiles.push(tile);

          if (ix === 0 && iy === 1 && iz === 0 && f.color === 'white') {
            const emblem = new Mesh(logoRingGeo, logoRingMat);
            emblem.position.z = tileThick * 0.95;
            stickerMount.add(emblem);
          }

          cubieNode.add(stickerMount);
        }

        cubiesRoot.add(cubieNode);
        cubies.push(cubieEntry);
      }
    }
  }

  // Exact right-handed 90° step helpers (zero floating-point drift across unlimited twists!)
  const AXIS_VECS = [
    new Vector3(1, 0, 0),
    new Vector3(0, 1, 0),
    new Vector3(0, 0, 1),
  ];
  const AXIS_PROPS = ['x', 'y', 'z'];
  const stepQuat = new Quaternion();
  const snapMat = new Matrix4();
  const scratchLocalPt = new Vector3();
  const scratchNormal = new Vector3();

  function rotateVec90([x, y, z], axis, dir) {
    if (axis === 0) return [x, -dir * z, dir * y];
    if (axis === 1) return [dir * z, y, -dir * x];
    return [-dir * y, dir * x, z];
  }

  function bakeCompletedTurn(subset, axis, dir) {
    stepQuat.setFromAxisAngle(AXIS_VECS[axis], dir * (Math.PI / 2));
    for (const c of subset) {
      c.grid = rotateVec90(c.grid, axis, dir);
      c.node.quaternion.premultiply(stepQuat);
      // Orthonormalize onto exact signed-permutation 90° lattice {-1, 0, +1}
      snapMat.makeRotationFromQuaternion(c.node.quaternion);
      const e = snapMat.elements;
      for (const idx of [0, 1, 2, 4, 5, 6, 8, 9, 10]) {
        e[idx] = Math.round(e[idx]);
      }
      c.node.quaternion.setFromRotationMatrix(snapMat);
      c.node.position.set(c.grid[0] * pitch, c.grid[1] * pitch, c.grid[2] * pitch);
    }
  }

  // Every applied turn since the last solved state (scramble + user turns) — the animated
  // solver plays this log back inverted, after cancelling redundant same-slice turns.
  const solveLog = [];

  function applyInstantTurn(axis, layer, dir) {
    const subset = cubies.filter(c => c.grid[axis] === layer);
    bakeCompletedTurn(subset, axis, dir);
    solveLog.push({ axis, layer, dir });
  }

  // Apply genuine legal 6-move WCA scramble (`R U R' F U' L`) so all visible faces show rich multi-color patterns
  applyInstantTurn(0, 1, -1); // R
  applyInstantTurn(1, 1, -1); // U
  applyInstantTurn(0, 1, 1);  // R'
  applyInstantTurn(2, 1, -1); // F
  applyInstantTurn(1, 1, 1);  // U'
  applyInstantTurn(0, -1, 1); // L

  // Stateful animated 90° layer-twist queue
  const SCRIPTED_MOVES = [
    { axis: 1, layer: 1, dir: -1 },  // U
    { axis: 0, layer: 1, dir: -1 },  // R
    { axis: 2, layer: 1, dir: -1 },  // F
    { axis: 1, layer: 1, dir: 1 },   // U'
    { axis: 0, layer: -1, dir: 1 },  // L
    { axis: 2, layer: -1, dir: 1 },  // B
    { axis: 1, layer: -1, dir: 1 },  // D
    { axis: 0, layer: 1, dir: 1 },   // R'
  ];
  let scriptedCursor = 0;
  const moveQueue = [];
  const history = [];
  let activeMove = null;
  let userMoveCount = 0;
  const solveState = { solving: false, done: 0, total: 0, celebrate: 0 };
  let celebrateFrom = 0;
  let celebrateTo = 0;
  const TURN_DURATION = 0.30;
  const FAST_TURN_DURATION = 0.11;
  const MAX_QUEUE = 32;

  const scratchWorldA = new Vector3();
  const scratchWorldB = new Vector3();
  const scratchDrag = new Vector3();
  const scratchCross = new Vector3();
  const scratchQuat = new Quaternion();

  function beginNextMove() {
    if (activeMove || moveQueue.length === 0) return;
    const next = moveQueue.shift();
    const subset = cubies.filter(c => c.grid[next.axis] === next.layer);
    turnPivot.rotation.set(0, 0, 0);
    for (const c of subset) {
      turnPivot.add(c.node);
    }
    activeMove = {
      axis: next.axis,
      layer: next.layer,
      dir: next.dir,
      duration: next.duration || TURN_DURATION,
      solve: Boolean(next.solve),
      subset,
      elapsed: 0,
    };
  }

  function finishActiveMove() {
    if (!activeMove) return;
    const { subset, axis, dir } = activeMove;
    for (const c of subset) {
      cubiesRoot.add(c.node);
    }
    turnPivot.rotation.set(0, 0, 0);
    bakeCompletedTurn(subset, axis, dir);
    assembly.position.y = halfHeight;
    assembly.rotation.set(0, 0, 0);
    const wasSolveMove = activeMove.solve;
    activeMove = null;
    if (wasSolveMove && solveState.solving) {
      solveState.done += 1;
      if (solveState.done >= solveState.total) {
        solveState.solving = false;
        solveLog.length = 0;
        history.length = 0;
        // Celebration: one extra turntable revolution easing home to the original heading
        celebrateFrom = spinner.rotation.y;
        celebrateTo = Math.ceil(celebrateFrom / (Math.PI * 2) + 0.75) * Math.PI * 2;
        solveState.celebrate = 1e-6;
      }
    }
  }

  function enqueueMove(axis, layer, dir, { record = true, duration = TURN_DURATION, log = true } = {}) {
    if (solveState.solving || solveState.celebrate > 0) return false;
    if (moveQueue.length >= MAX_QUEUE) return false;
    if (![0, 1, 2].includes(axis) || ![-1, 0, 1].includes(layer) || (dir !== 1 && dir !== -1)) return false;
    moveQueue.push({ axis, layer, dir, duration });
    if (log) solveLog.push({ axis, layer, dir });
    if (record) {
      history.push({ axis, layer, dir });
      if (history.length > 200) history.shift();
      userMoveCount += 1;
    }
    if (!activeMove) beginNextMove();
    return true;
  }

  function dominantAxis(v) {
    const ax = Math.abs(v.x);
    const ay = Math.abs(v.y);
    const az = Math.abs(v.z);
    if (ax >= ay && ax >= az) return { axis: 0, sign: v.x >= 0 ? 1 : -1, strength: ax };
    if (ay >= ax && ay >= az) return { axis: 1, sign: v.y >= 0 ? 1 : -1, strength: ay };
    return { axis: 2, sign: v.z >= 0 ? 1 : -1, strength: az };
  }

  function worldPointToLocal(worldPoint, out) {
    assembly.updateWorldMatrix(true, false);
    out.copy(worldPoint);
    return assembly.worldToLocal(out);
  }

  function worldDirToLocal(worldDir, out) {
    assembly.updateWorldMatrix(true, false);
    assembly.getWorldQuaternion(scratchQuat);
    return out.copy(worldDir).applyQuaternion(scratchQuat.invert());
  }

  function localDirToWorld(localDir, out) {
    assembly.updateWorldMatrix(true, false);
    assembly.getWorldQuaternion(scratchQuat);
    return out.copy(localDir).applyQuaternion(scratchQuat);
  }

  function resolveMoveFromHit(hitInfo) {
    if (hitInfo?.object?.userData?.initialNormal && hitInfo.object.userData.cubieEntry && !activeMove) {
      scratchNormal
        .copy(hitInfo.object.userData.initialNormal)
        .applyQuaternion(hitInfo.object.userData.cubieEntry.node.quaternion);
      const { axis, sign } = dominantAxis(scratchNormal);
      const dir = hitInfo.altKey ? sign : -sign;
      return { axis, layer: sign, dir };
    }

    if (hitInfo?.point) {
      worldPointToLocal(hitInfo.point, scratchLocalPt);
      const { axis, sign } = dominantAxis(scratchLocalPt);
      const dir = hitInfo.altKey ? sign : -sign;
      return { axis, layer: sign, dir };
    }

    const fallback = SCRIPTED_MOVES[scriptedCursor % SCRIPTED_MOVES.length];
    scriptedCursor += 1;
    return fallback;
  }

  /**
   * Resolves an intuitive "grab a sticker and drag" gesture into an exact slice move:
   * the drag vector (projected onto the touched face plane) crossed with the face normal
   * selects the rotation axis, the touched cubie selects the layer (incl. middle slices),
   * and the sign makes the touched sticker travel along the drag direction.
   */
  function resolveDragMove(worldStart, worldEnd, hitObject = null) {
    worldPointToLocal(worldStart, scratchLocalPt);
    const face = dominantAxis(scratchLocalPt);
    const n = new Vector3();
    n.setComponent(face.axis, face.sign);

    worldPointToLocal(worldEnd, scratchWorldB);
    scratchDrag.copy(scratchWorldB).sub(scratchLocalPt);
    scratchDrag.addScaledVector(n, -scratchDrag.dot(n));
    if (scratchDrag.length() < pitch * 0.12) return null;

    // Snap the drag onto the dominant in-plane direction for crisp, predictable turns
    const dragAxis = dominantAxis(scratchDrag);
    if (dragAxis.axis === face.axis) return null;
    const d = new Vector3();
    d.setComponent(dragAxis.axis, dragAxis.sign);

    scratchCross.crossVectors(n, d);
    const rot = dominantAxis(scratchCross);
    const entry = hitObject?.userData?.cubieEntry || null;
    const layer = entry
      ? entry.grid[rot.axis]
      : Math.max(-1, Math.min(1, Math.round(scratchLocalPt.getComponent(rot.axis) / pitch)));
    return { axis: rot.axis, layer, dir: rot.sign };
  }

  function isSolved() {
    const byFace = new Map();
    for (const tile of tiles) {
      scratchNormal
        .copy(tile.userData.initialNormal)
        .applyQuaternion(tile.userData.cubieEntry.node.quaternion);
      const { axis, sign } = dominantAxis(scratchNormal);
      const key = `${axis}:${sign}`;
      const prev = byFace.get(key);
      if (prev && prev !== tile.userData.color) return false;
      byFace.set(key, tile.userData.color);
    }
    return byFace.size === 6;
  }

  function resetSolved() {
    while (activeMove) {
      finishActiveMove();
      beginNextMove();
    }
    moveQueue.length = 0;
    history.length = 0;
    solveLog.length = 0;
    userMoveCount = 0;
    solveState.solving = false;
    solveState.done = 0;
    solveState.total = 0;
    solveState.celebrate = 0;
    spinner.rotation.set(0, 0, 0);
    spinner.position.y = 0;
    sparkles.visible = false;
    for (const c of cubies) {
      cubiesRoot.add(c.node);
      c.grid = [...c.home];
      c.node.quaternion.identity();
      c.node.position.set(c.grid[0] * pitch, c.grid[1] * pitch, c.grid[2] * pitch);
    }
    turnPivot.rotation.set(0, 0, 0);
    assembly.position.y = halfHeight;
    assembly.rotation.set(0, 0, 0);
  }

  // Inverse playback of the turn log with same-slice cancellation (R R' → ∅, R R R → R')
  function planSolution() {
    const stack = [];
    for (let i = solveLog.length - 1; i >= 0; i -= 1) {
      const m = solveLog[i];
      const inv = { axis: m.axis, layer: m.layer, q: -m.dir };
      const top = stack[stack.length - 1];
      if (top && top.axis === inv.axis && top.layer === inv.layer) {
        top.q = (((top.q + inv.q) % 4) + 4) % 4;
        if (top.q === 3) top.q = -1;
        if (top.q === 0) stack.pop();
      } else {
        stack.push(inv);
      }
    }
    const moves = [];
    for (const m of stack) {
      if (m.q === 2) {
        moves.push({ axis: m.axis, layer: m.layer, dir: 1 }, { axis: m.axis, layer: m.layer, dir: 1 });
      } else {
        moves.push({ axis: m.axis, layer: m.layer, dir: m.q > 0 ? 1 : -1 });
      }
    }
    return moves;
  }

  function startAnimatedSolve() {
    if (solveState.solving || solveState.celebrate > 0) return false;
    while (activeMove) {
      finishActiveMove();
      beginNextMove();
    }
    moveQueue.length = 0;
    const plan = planSolution();
    if (!plan.length) {
      solveLog.length = 0;
      history.length = 0;
      if (isSolved()) {
        celebrateFrom = spinner.rotation.y;
        celebrateTo = Math.ceil(celebrateFrom / (Math.PI * 2) + 0.75) * Math.PI * 2;
        solveState.celebrate = 1e-6;
        return true;
      }
      return false;
    }
    const perMove = Math.max(0.085, Math.min(0.24, 5.2 / plan.length));
    for (const m of plan) {
      moveQueue.push({ ...m, duration: perMove, solve: true });
    }
    solveState.solving = true;
    solveState.done = 0;
    solveState.total = plan.length;
    beginNextMove();
    return true;
  }

  let scrambleSeed = 7;
  function nextRandom() {
    scrambleSeed = (scrambleSeed * 1103515245 + 12345) % 2147483648;
    return scrambleSeed / 2147483648;
  }

  return {
    group,
    assembly,
    turnPivot,
    hitMeshes,
    cubieCount: cubies.length,
    pitch,
    halfHeight,
    isTwisting: () => Boolean(activeMove || moveQueue.length > 0 || solveState.solving || solveState.celebrate > 0),
    getSolveProgress: () => ({
      solving: solveState.solving,
      done: solveState.done,
      total: solveState.total,
      celebrating: solveState.celebrate > 0,
    }),
    solve: startAnimatedSolve,
    isSolved,
    getMoveCount: () => userMoveCount,
    getCubieGrids: () => cubies.map(c => [...c.grid]),
    getCenterWorld(out = new Vector3()) {
      assembly.updateWorldMatrix(true, false);
      return assembly.getWorldPosition(out);
    },
    faceNormalWorldAt(worldPoint, out = new Vector3()) {
      worldPointToLocal(worldPoint, scratchLocalPt);
      const { axis, sign } = dominantAxis(scratchLocalPt);
      scratchWorldA.set(0, 0, 0).setComponent(axis, sign);
      return localDirToWorld(scratchWorldA, out).normalize();
    },
    twist(hitInfo = null) {
      const move = resolveMoveFromHit(hitInfo);
      return enqueueMove(move.axis, move.layer, move.dir);
    },
    twistMove(axis, layer, dir) {
      return enqueueMove(axis, layer, dir);
    },
    twistFromDrag(worldStart, worldEnd, hitObject = null) {
      const move = resolveDragMove(worldStart, worldEnd, hitObject);
      if (!move) return false;
      return enqueueMove(move.axis, move.layer, move.dir);
    },
    resolveDragMove,
    /**
     * View-relative Singmaster notation: `F` is the face pointing at the camera,
     * `U` the face pointing up on screen, `R` the face pointing to screen-right.
     */
    twistNotation(letter, prime = false, cameraWorldQuat = null) {
      const key = String(letter || '').toUpperCase();
      const basis = {
        R: new Vector3(1, 0, 0),
        L: new Vector3(-1, 0, 0),
        U: new Vector3(0, 1, 0),
        D: new Vector3(0, -1, 0),
        F: new Vector3(0, 0, 1),
        B: new Vector3(0, 0, -1),
      }[key];
      if (!basis) return false;
      const worldDir = cameraWorldQuat ? basis.clone().applyQuaternion(cameraWorldQuat) : basis.clone();
      worldDirToLocal(worldDir, scratchWorldA);
      const { axis, sign } = dominantAxis(scratchWorldA);
      // Clockwise when looking at that face from outside == negative rotation about its outward normal
      const dir = (prime ? 1 : -1) * sign;
      return enqueueMove(axis, sign, dir);
    },
    undo() {
      const last = history.pop();
      if (!last) return false;
      if (moveQueue.length >= MAX_QUEUE) {
        history.push(last);
        return false;
      }
      userMoveCount = Math.max(0, userMoveCount - 1);
      const ok = enqueueMove(last.axis, last.layer, -last.dir, { record: false, log: false });
      if (ok) solveLog.pop();
      return ok;
    },
    scramble(count = 20) {
      if (activeMove || moveQueue.length || solveState.solving || solveState.celebrate > 0) return false;
      history.length = 0;
      userMoveCount = 0;
      let prevAxis = -1;
      for (let i = 0; i < count; i += 1) {
        let axis = Math.floor(nextRandom() * 3);
        if (axis === prevAxis) axis = (axis + 1 + Math.floor(nextRandom() * 2)) % 3;
        prevAxis = axis;
        const layer = nextRandom() < 0.5 ? -1 : 1;
        const dir = nextRandom() < 0.5 ? -1 : 1;
        enqueueMove(axis, layer, dir, { record: false, duration: FAST_TURN_DURATION });
      }
      return true;
    },
    reset: resetSolved,
    update({ dt = 1 / 60, instant = false } = {}) {
      if (!activeMove && moveQueue.length > 0) {
        beginNextMove();
      }

      // Slow showcase turntable while solving so every face can be seen untangling
      if (solveState.solving && !instant) {
        spinner.rotation.y += dt * 0.85;
        spinner.position.y = Math.min(0.06, spinner.position.y + dt * 0.25);
      }
      if (solveState.celebrate > 0) {
        if (instant) {
          solveState.celebrate = 0;
          spinner.rotation.y = 0;
          spinner.position.y = 0;
          sparkles.visible = false;
        } else {
          solveState.celebrate = Math.min(1, solveState.celebrate + dt / 1.25);
          const u = solveState.celebrate;
          sparkles.visible = u < 1;
          sparkleUniforms.uProgress.value = u;
          const ease = 1 - Math.pow(1 - u, 3);
          spinner.rotation.y = celebrateFrom + (celebrateTo - celebrateFrom) * ease;
          spinner.position.y = 0.06 * (1 - u) + Math.sin(u * Math.PI) * 0.16;
          if (u >= 1) {
            solveState.celebrate = 0;
            spinner.rotation.y = 0;
            spinner.position.y = 0;
            sparkles.visible = false;
          }
        }
      }

      if (!activeMove) return;

      if (instant) {
        while (activeMove) {
          finishActiveMove();
          beginNextMove();
        }
        return;
      }

      activeMove.elapsed += Math.max(0, dt);
      const u = Math.min(1, activeMove.elapsed / activeMove.duration);

      // Authentic magnetic speedcube easing: brisk finger flick + crisp magnetic detent settle at 90°
      const cubicOut = 1 - Math.pow(1 - u, 3);
      const magneticDetent = Math.sin(u * Math.PI) * Math.sin(u * Math.PI * 2.0) * 0.042 * (1 - u);
      const angle = activeMove.dir * (Math.PI / 2) * (cubicOut + magneticDetent);
      turnPivot.rotation.set(0, 0, 0);
      turnPivot.rotation[AXIS_PROPS[activeMove.axis]] = angle;

      // Subtle tactile desk micro-impulse as the magnetic layer snaps
      const impulse = Math.sin(u * Math.PI);
      assembly.position.y = halfHeight + impulse * 0.008;
      assembly.rotation.z = impulse * activeMove.dir * 0.010;

      if (u >= 1) {
        finishActiveMove();
        beginNextMove();
      }
    },
  };
}
