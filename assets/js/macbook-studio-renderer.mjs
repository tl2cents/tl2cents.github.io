/**
 * Hybrid WebGL + CSS3D 3D Studio Renderer.
 * Projects the live interactive desktop iframe onto the 3D laptop display
 * using Three.js WebGLRenderer (alpha: true + opaque studio clear + NoBlending screen cutout)
 * synchronized frame-for-frame with native-resolution CSS 3D matrix3d transforms,
 * without ever reparenting the iframe.
 *
 * Includes full-room soft shadow coverage, warm bookcase & credenza gallery lighting,
 * cursor-targeted mouse-wheel zoom (macro 1.18u up to 22u panoramic room view),
 * drag-to-orbit & Shift/right-drag pan, and interactive 3D book inspection.
 */
import {
  WebGLRenderer,
  PMREMGenerator,
  Scene,
  PerspectiveCamera,
  HemisphereLight,
  DirectionalLight,
  SpotLight,
  PointLight,
  PCFShadowMap,
  SRGBColorSpace,
  ACESFilmicToneMapping,
  Box3,
  Frustum,
  Matrix4,
  Raycaster,
  Plane,
  Vector2,
  Vector3,
  Spherical,
  Color,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMacbookStudio } from './macbook-studio-model.mjs';
import {
  clamp,
  dampFactor,
  formatCameraCssTransform,
  formatObjectCssTransform,
  isScreenFacingCamera,
  computeScreenFocusPose,
  computeDeskOverviewPose,
} from './macbook-studio-math.mjs';

const DEFAULT_ORBIT_CENTER = new Vector3(0, 0.68, 0.05);
const PANORAMA_ORBIT_CENTER = new Vector3(0.35, 0.45, 1.15);
const MIN_ORBIT_RADIUS = 1.18;
const MAX_ORBIT_RADIUS = 22.0;
const VALID_MODES = ['overview', 'screen', 'bookshelf', 'orbit', 'rubiks', 'desktop'];
const RUBIKS_MIN_RADIUS = 0.95;
const RUBIKS_MAX_RADIUS = 3.4;

function isFreeRigMode(m) {
  return m === 'orbit' || m === 'bookshelf' || m === 'rubiks';
}

export function createMacbookStudioRenderer({
  webglHost,
  cssCameraEl,
  cssScreenEl,
  initialMode = 'overview',
  initialEvening = false,
  initialLanguage = 'en',
  initialLidOpen = true,
  bookConfig = null,
  onSelectScreen = () => {},
  onLampToggle = () => {},
  onHoverItem = () => {},
  onSelectBook = () => {},
  onModeSync = () => {},
  onStateChange = () => {},
  onRubiksChange = () => {},
  onFirstFrame = () => {},
  onSceneReady = () => {},
} = {}) {
  if (!webglHost || !cssCameraEl || !cssScreenEl) {
    throw new TypeError('Studio WebGL host and CSS3D camera/screen elements are required.');
  }

  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'macbook-webgl-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.88;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.setClearColor('#ddd5c8', 1);
  webglHost.appendChild(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmrem.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  pmrem.dispose();
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.36;

  const camera = new PerspectiveCamera(33, 16 / 10, 0.12, 96);

  // Calibrated Sunlit Study Room Lighting Rig (natural daylight balance, zero highlight blowout)
  const hemiLight = new HemisphereLight('#f4eadb', '#968470', 0.50);
  scene.add(hemiLight);

  // Window key uses the existing full-room shadow pass.
  const keyLight = new DirectionalLight('#f6ebdb', 1.12);
  keyLight.position.set(-21.8, 10.8, 3.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.radius = 2.2;
  keyLight.shadow.camera.near = 1.0;
  keyLight.shadow.camera.far = 46.0;
  keyLight.shadow.camera.left = -17.5;
  keyLight.shadow.camera.right = 17.5;
  keyLight.shadow.camera.top = 15.5;
  keyLight.shadow.camera.bottom = -15.5;
  keyLight.shadow.bias = -0.00035;
  keyLight.shadow.normalBias = 0.022;
  scene.add(keyLight);

  const rimLight = new DirectionalLight('#dce7fa', 0.24);
  rimLight.position.set(6.8, 5.6, -4.5);
  scene.add(rimLight);

  // Interactive Task Lamp Spotlight + Warm Local Desk Glow (synced to Left Wing lamp at -2.46, 0, -0.82)
  const deskSpot = new SpotLight('#ffdc9e', 1.08, 10.5, Math.PI / 3.0, 0.72, 1.28);
  deskSpot.position.set(-2.22, 1.70, -0.72);
  deskSpot.target.position.set(-0.20, 0, 0.08);
  scene.add(deskSpot);
  scene.add(deskSpot.target);

  const deskWarmFill = new PointLight('#ffd38c', 0.48, 5.6, 1.6);
  deskWarmFill.position.set(-2.22, 1.56, -0.72);
  scene.add(deskWarmFill);

  // Approximate the lamp's diffuse backward spill onto the plaster.
  const deskWallSpill = new SpotLight('#ffce9d', 0, 15, Math.PI / 6.5, 1, 1.65);
  deskWallSpill.position.copy(deskWarmFill.position);
  deskWallSpill.target.position.set(-3.65, 0.95, -7.2);
  scene.add(deskWallSpill);
  scene.add(deskWallSpill.target);

  // Dedicated Warm Gallery Illumination for the 2-Column Curated Bookcase & East Hi-Fi Credenza
  const bookcaseLight = new PointLight('#ffe8c2', 2.1, 15.0, 1.45);
  bookcaseLight.position.set(11.45, 1.95, -2.35);
  scene.add(bookcaseLight);

  const credenzaLight = new PointLight('#ffdfad', 1.2, 12.5, 1.5);
  credenzaLight.position.set(13.2, 0.9, 8.3);
  scene.add(credenzaLight);

  // Warm light from the rear lounge floor lamp.
  const loungeLampLight = new PointLight('#ffdfa8', 1.0, 24.0, 1.5);
  loungeLampLight.position.set(8.85, 5.8, 18.8);
  scene.add(loungeLampLight);

  let mode = VALID_MODES.includes(initialMode) ? initialMode : 'overview';
  let evening = Boolean(initialEvening);
  let lidOpen = mode === 'screen' || mode === 'desktop' ? true : Boolean(initialLidOpen);
  let lampOn = true;
  let destroyed = false;
  let rafId = 0;
  let lastTime = 0;
  let simTime = 0;
  let width = 1440;
  let height = 900;
  let pointerX = 0;
  let pointerY = 0;
  let hingeProgress = lidOpen ? 1 : 0;
  let focusMix = mode === 'screen' ? 1 : 0;
  let currentHoveredId = null;
  let lastCurtainClosure = 0;
  let rubiksGesture = null;
  let modeBeforeRubiks = 'overview';
  let lastRubiksKey = '';

  let firstFrameDone = false;
  let studioTexturesDone = false;
  let sceneReadyFired = false;
  function maybeNotifySceneReady() {
    if (!sceneReadyFired && firstFrameDone && studioTexturesDone) {
      sceneReadyFired = true;
      onSceneReady();
    }
  }

  const studio = createMacbookStudio({
    shadow: true,
    initialLanguage,
    initialLidOpen: lidOpen,
    bookConfig,
    onTextureLoad: () => {
      renderer.shadowMap.needsUpdate = true;
      wake();
    },
    onTexturesReady: () => {
      studioTexturesDone = true;
      renderer.shadowMap.needsUpdate = true;
      wake();
      maybeNotifySceneReady();
    },
  });
  if (studio.areTexturesReady?.()) {
    studioTexturesDone = true;
  }
  scene.add(studio.root);

  const westWindow = studio.root.getObjectByName('studio-window');
  if (westWindow) {
    westWindow.getWorldPosition(keyLight.position);
    keyLight.position.y += 4.2;
    // Aim from the upper panes. Pull back along that ray so nearby objects
    // stay within the shadow camera's near plane.
    keyLight.position.multiplyScalar(1.35);
  }

  const windowGlass = westWindow?.getObjectByName('studio-window-glass');
  const windowVista = westWindow?.getObjectByName('studio-window-vista');
  const windowBounds = windowGlass ? new Box3().setFromObject(windowGlass) : null;
  const cameraFrustum = new Frustum();
  const viewProjection = new Matrix4();

  // Smoothly damped Orbit & Cursor-Targeted Zoom state
  const curOrbitCenter = DEFAULT_ORBIT_CENTER.clone();
  const goalOrbitCenter = DEFAULT_ORBIT_CENTER.clone();
  const orbitSpherical = new Spherical(9.6, 1.18, -0.36);
  const goalSpherical = new Spherical(9.6, 1.18, -0.36);
  let orbitDragging = null;
  let suppressNextContextMenu = false;

  // Smoothly damped camera vectors
  const curPos = new Vector3(-0.36, 2.84, 4.86);
  const curTarget = new Vector3(0.06, 0.16, -0.16);
  const curUp = new Vector3(0, 1, 0);
  const goalPos = new Vector3();
  const goalTarget = new Vector3();
  const goalUp = new Vector3(0, 1, 0);

  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const scratchOffset = new Vector3();
  const scratchRight = new Vector3();
  const scratchUp = new Vector3();
  const scratchForward = new Vector3();
  const scratchRayDir = new Vector3();

  const listeners = [];
  const listen = (el, type, fn, opts) => {
    el.addEventListener(type, fn, opts);
    listeners.push(() => el.removeEventListener(type, fn, opts));
  };

  const dayHemiSky = new Color('#f4eadb');
  const nightHemiSky = new Color('#5e6d86');
  const dayHemiGround = new Color('#968470');
  const nightHemiGround = new Color('#382f2a');

  function clampOrbitTarget(vec) {
    const b = studio.roomBounds;
    if (!b) return vec;
    vec.x = clamp(vec.x, b.minX + 0.25, b.maxX - 0.25);
    vec.y = clamp(vec.y, b.minY - 0.65, b.maxY - 0.80);
    vec.z = clamp(vec.z, b.minZ + 0.25, b.maxZ - 0.25);
    return vec;
  }

  function clampSphericalRayToBounds(center, spherical, bounds, outPos) {
    scratchRayDir.setFromSpherical(spherical);
    const desiredDist = scratchRayDir.length();
    if (desiredDist < 1e-5 || !bounds) {
      return outPos.copy(center).add(scratchRayDir);
    }
    scratchRayDir.multiplyScalar(1 / desiredDist);

    const minX = bounds.minX;
    const maxX = bounds.maxX;
    const minY = bounds.minY - 0.8;
    const maxY = bounds.maxY;
    const minZ = bounds.minZ;
    const maxZ = bounds.maxZ;

    const cx = clamp(center.x, minX + 0.08, maxX - 0.08);
    const cy = clamp(center.y, minY + 0.08, maxY - 0.08);
    const cz = clamp(center.z, minZ + 0.08, maxZ - 0.08);

    let maxT = desiredDist;
    if (Math.abs(scratchRayDir.x) > 1e-6) {
      const tx = ((scratchRayDir.x > 0 ? maxX : minX) - cx) / scratchRayDir.x;
      if (tx >= 0) maxT = Math.min(maxT, tx);
    }
    if (Math.abs(scratchRayDir.y) > 1e-6) {
      const ty = ((scratchRayDir.y > 0 ? maxY : minY) - cy) / scratchRayDir.y;
      if (ty >= 0) maxT = Math.min(maxT, ty);
    }
    if (Math.abs(scratchRayDir.z) > 1e-6) {
      const tz = ((scratchRayDir.z > 0 ? maxZ : minZ) - cz) / scratchRayDir.z;
      if (tz >= 0) maxT = Math.min(maxT, tz);
    }

    const safeDist = Math.max(0.45, Math.min(desiredDist, maxT));
    return outPos.set(cx, cy, cz).addScaledVector(scratchRayDir, safeDist);
  }

  function clearHover() {
    if (currentHoveredId !== null) {
      currentHoveredId = null;
      studio.setHoveredItem?.(null);
      onHoverItem(null, 0, 0, null);
    }
  }

  function seedRigFromCurrentCamera() {
    curOrbitCenter.copy(curTarget);
    clampOrbitTarget(curOrbitCenter);
    goalOrbitCenter.copy(curOrbitCenter);
    scratchOffset.copy(curPos).sub(curOrbitCenter);
    if (scratchOffset.lengthSq() < 0.25) scratchOffset.set(0, 1.5, 4.5);
    orbitSpherical.setFromVector3(scratchOffset);
    orbitSpherical.radius = clamp(orbitSpherical.radius, MIN_ORBIT_RADIUS, MAX_ORBIT_RADIUS);
    orbitSpherical.phi = clamp(orbitSpherical.phi, 0.22, 1.50);
    goalSpherical.copy(orbitSpherical);
  }

  function setGoalFromPose(pose) {
    if (!pose?.position || !pose?.target) return;
    goalOrbitCenter.fromArray(pose.target);
    clampOrbitTarget(goalOrbitCenter);
    scratchOffset.fromArray(pose.position).sub(goalOrbitCenter);
    if (scratchOffset.lengthSq() < 0.09) scratchOffset.set(0, 0.4, 2.4);
    goalSpherical.setFromVector3(scratchOffset);
    goalSpherical.radius = clamp(goalSpherical.radius, MIN_ORBIT_RADIUS, MAX_ORBIT_RADIUS);
    goalSpherical.phi = clamp(goalSpherical.phi, 0.22, 1.50);
  }

  function promoteToFreeRigFromCurrentPose(targetMode = 'orbit') {
    const next = targetMode === 'bookshelf' || targetMode === 'rubiks' ? targetMode : 'orbit';
    if (mode === next) return;
    if (!isFreeRigMode(mode)) {
      seedRigFromCurrentCamera();
    }
    mode = next;
    syncLighting();
    onModeSync(next);
    onStateChange({ mode, evening, lampOn, lidOpen });
  }

  function flyRigToPose(pose, targetMode = 'orbit') {
    if (!pose?.position || !pose?.target) return;
    promoteToFreeRigFromCurrentPose(targetMode);
    setGoalFromPose(pose);
    wake();
  }

  function clearSelectedBook(silent = false, reframeShelf = true) {
    if (!studio.getSelectedBookId?.()) return;
    studio.setSelectedBook?.(null);
    if (!silent) {
      onSelectBook(null);
    }
    if (reframeShelf && mode === 'bookshelf') {
      const shelfPose = studio.getBookcaseFocusPose?.();
      if (shelfPose) setGoalFromPose(shelfPose);
    }
    wake();
  }

  function selectBookAndNotify(book) {
    if (!book) return;
    studio.setSelectedBook?.(book.id);
    const pose = studio.getBookFocusPose?.(book.id);
    if (pose) flyRigToPose(pose, 'bookshelf');
    onSelectBook({
      ...book,
      index: typeof book.index === 'number' ? book.index : 0,
      total: studio.books.length,
      coverDataUrl: studio.getCoverPreviewDataUrl?.(book.id) || '',
    });
    wake();
  }

  function stepSelectedBook(stepDir = 1) {
    if (mode === 'desktop' || mode === 'screen') return null;
    const nextBook = studio.getAdjacentBook?.(stepDir);
    if (nextBook) {
      selectBookAndNotify(nextBook);
    }
    return nextBook || null;
  }

  function syncLighting() {
    renderer.toneMappingExposure = evening ? 1.02 : 0.88;
    renderer.setClearColor(evening ? '#161922' : '#ddd5c8', 1);
    hemiLight.color.copy(dayHemiSky).lerp(nightHemiSky, evening ? 1 : 0);
    hemiLight.groundColor.copy(dayHemiGround).lerp(nightHemiGround, evening ? 1 : 0);
    hemiLight.intensity = evening ? 0.42 : 0.50;
    keyLight.intensity = evening ? 0.32 : 1.12;
    keyLight.color.set(evening ? '#92b1e3' : '#f6ebdb');
    rimLight.intensity = evening ? 0.48 : 0.24;
    scene.environmentIntensity = evening ? 0.30 : 0.36;
    deskSpot.intensity = lampOn ? (evening ? 4.2 : 1.15) : 0;
    deskWarmFill.intensity = lampOn ? (evening ? 2.4 : 0.52) : 0;
    deskWallSpill.intensity = evening && lampOn ? 21 : 0;
    bookcaseLight.intensity = evening ? 8.2 : 2.1;
    credenzaLight.intensity = evening ? 6.2 : 1.2;
    loungeLampLight.intensity = evening ? 17.5 : 1.0;
    baseKeyIntensity = keyLight.intensity;
    baseHemiIntensity = hemiLight.intensity;
    baseEnvIntensity = scene.environmentIntensity;
    lastSunlight = -1;
    studio.setAtmosphere({ evening, lampOn, focused: mode === 'screen' && lidOpen });
    applySunlightFilter();
  }

  // Voile attenuates the outdoor key in either mode. The dusk room fill
  // comes predominantly from indoor lamps and stays independent of the curtain.
  let baseKeyIntensity = 1.12;
  let baseHemiIntensity = 0.5;
  let baseEnvIntensity = 0.36;
  let lastSunlight = -1;
  function applySunlightFilter() {
    const sun = studio.getSunlightFactor?.() ?? 1;
    if (Math.abs(sun - lastSunlight) < 1e-4) return;
    lastSunlight = sun;
    keyLight.intensity = baseKeyIntensity * sun;
    const roomFill = evening ? 1 : sun;
    hemiLight.intensity = baseHemiIntensity * (0.62 + 0.38 * roomFill);
    scene.environmentIntensity = baseEnvIntensity * (0.7 + 0.3 * roomFill);
  }

  function computeGoalPose() {
    if (mode === 'screen') {
      const frame = studio.getOpenScreenFrame();
      const pose = computeScreenFocusPose({
        screenCenter: frame.center,
        screenNormal: frame.normal,
        screenUp: frame.up,
        width,
        height,
        fovDeg: 33,
        lidWidth: frame.lidWidth,
        lidHeight: frame.lidHeight,
      });
      goalPos.fromArray(pose.position);
      goalTarget.fromArray(pose.target);
      goalUp.fromArray(pose.up);
    } else if (isFreeRigMode(mode)) {
      goalTarget.copy(curOrbitCenter);
      clampSphericalRayToBounds(curOrbitCenter, orbitSpherical, studio.roomBounds, goalPos);
      goalUp.set(0, 1, 0);
    } else {
      const pose = computeDeskOverviewPose({
        width,
        height,
        pointerX,
        pointerY,
        fovDeg: 33,
        hingeProgress,
      });
      goalPos.fromArray(pose.position);
      goalTarget.fromArray(pose.target);
      goalUp.fromArray(pose.up);
    }
  }

  function snapCameraToGoal() {
    studio.setHingeProgress(hingeProgress);
    curOrbitCenter.copy(goalOrbitCenter);
    orbitSpherical.copy(goalSpherical);
    computeGoalPose();
    curPos.copy(goalPos);
    curTarget.copy(goalTarget);
    curUp.copy(goalUp).normalize();
  }

  function updateSize() {
    if (destroyed) return;
    const rect = webglHost.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width || window.innerWidth || 1440));
    height = Math.max(1, Math.round(rect.height || window.innerHeight || 900));
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    wake();
  }

  let cachedCameraSize = '';
  let cachedCameraTransform = '';
  let cachedScreenTransform = '';

  function renderSingleFrame() {
    camera.position.copy(curPos);
    camera.up.copy(curUp);
    camera.lookAt(curTarget);
    camera.updateMatrixWorld(true);

    if (mode !== 'desktop') {
      const frame = studio.getScreenFrame();
      const facing = hingeProgress > 0.08 && isScreenFacingCamera(frame.center, frame.normal, curPos.toArray());
      cssScreenEl.style.visibility = facing ? 'visible' : 'hidden';

      const sizeKey = `${width}x${height}`;
      if (sizeKey !== cachedCameraSize) {
        cssCameraEl.style.width = `${width}px`;
        cssCameraEl.style.height = `${height}px`;
        cachedCameraSize = sizeKey;
      }

      const camCss = formatCameraCssTransform(
        camera.projectionMatrix.elements[5],
        camera.matrixWorldInverse.elements,
        width,
        height
      );
      if (camCss !== cachedCameraTransform) {
        cssCameraEl.style.transform = camCss;
        cachedCameraTransform = camCss;
      }

      studio.screenAnchor.updateWorldMatrix(true, false);
      const objCss = formatObjectCssTransform(studio.screenAnchor.matrixWorld.elements);
      if (objCss !== cachedScreenTransform) {
        cssScreenEl.style.transform = objCss;
        cachedScreenTransform = objCss;
      }
      // The vista can only appear through the opening.
      if (windowBounds && windowVista) {
        viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
        cameraFrustum.setFromProjectionMatrix(viewProjection);
        windowVista.visible = cameraFrustum.intersectsBox(windowBounds);
      }
      renderer.render(scene, camera);
    } else {
      // Fullscreen 2D desktop mode: clear inline 3D transforms & size so CSS 100vw×100dvh takes over cleanly
      if (cachedCameraSize !== '') {
        cssCameraEl.style.width = '';
        cssCameraEl.style.height = '';
        cachedCameraSize = '';
      }
      if (cachedCameraTransform !== '') {
        cssCameraEl.style.transform = '';
        cachedCameraTransform = '';
      }
      if (cachedScreenTransform !== '') {
        cssScreenEl.style.transform = '';
        cachedScreenTransform = '';
      }
      cssScreenEl.style.visibility = 'visible';
    }
  }

  function step(now) {
    rafId = 0;
    if (destroyed || document.hidden) return;
    if (mode === 'desktop') {
      renderSingleFrame();
      return;
    }

    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
    lastTime = now;
    simTime += dt;

    const hingeGoal = lidOpen ? 1 : 0;
    const previousHingeProgress = hingeProgress;
    const focusGoal = mode === 'screen' ? 1 : 0;
    let moving = false;
    let shadowCastersMoved = false;

    if (reducedQuery.matches) {
      hingeProgress = hingeGoal;
      focusMix = focusGoal;
      snapCameraToGoal();
      shadowCastersMoved = studio.update?.({
        time: 0,
        dt: 0,
        evening,
        lampOn,
        focusMix,
      });
    } else {
      const hingeDiff = hingeGoal - hingeProgress;
      if (Math.abs(hingeDiff) > 0.0005) {
        hingeProgress += hingeDiff * dampFactor(5.2, dt);
        if (Math.abs(hingeGoal - hingeProgress) <= 0.0005) hingeProgress = hingeGoal;
        else moving = true;
      } else {
        hingeProgress = hingeGoal;
      }

      const focusDiff = focusGoal - focusMix;
      if (Math.abs(focusDiff) > 0.001) {
        focusMix += focusDiff * dampFactor(7.5, dt);
        if (Math.abs(focusGoal - focusMix) <= 0.001) focusMix = focusGoal;
        else moving = true;
      } else {
        focusMix = focusGoal;
      }

      if (isFreeRigMode(mode)) {
        const kOrbit = dampFactor(9.0, dt);
        curOrbitCenter.lerp(goalOrbitCenter, kOrbit);

        const rDiff = goalSpherical.radius - orbitSpherical.radius;
        const pDiff = goalSpherical.phi - orbitSpherical.phi;
        let tDiff = (goalSpherical.theta - orbitSpherical.theta) % (Math.PI * 2);
        if (tDiff > Math.PI) tDiff -= Math.PI * 2;
        if (tDiff < -Math.PI) tDiff += Math.PI * 2;

        orbitSpherical.radius += rDiff * kOrbit;
        orbitSpherical.phi = clamp(orbitSpherical.phi + pDiff * kOrbit, 0.22, 1.50);
        orbitSpherical.theta += tDiff * kOrbit;

        if (
          curOrbitCenter.distanceToSquared(goalOrbitCenter) > 1e-6 ||
          Math.abs(rDiff) > 1e-4 ||
          Math.abs(pDiff) > 1e-4 ||
          Math.abs(tDiff) > 1e-4
        ) {
          moving = true;
        } else {
          curOrbitCenter.copy(goalOrbitCenter);
          orbitSpherical.copy(goalSpherical);
        }
      }

      studio.setHingeProgress(hingeProgress);
      computeGoalPose();

      const k = dampFactor(8.4, dt);
      curPos.lerp(goalPos, k);
      curTarget.lerp(goalTarget, k);
      curUp.lerp(goalUp, k).normalize();

      if (
        curPos.distanceToSquared(goalPos) > 1e-6 ||
        curTarget.distanceToSquared(goalTarget) > 1e-6 ||
        curUp.distanceToSquared(goalUp) > 1e-6
      ) {
        moving = true;
      } else {
        curPos.copy(goalPos);
        curTarget.copy(goalTarget);
        curUp.copy(goalUp).normalize();
      }

      shadowCastersMoved = studio.update?.({
        time: simTime,
        dt,
        evening,
        lampOn,
        focusMix,
      });
      if (studio.isRubiksTwisting?.()) {
        moving = true;
      }
      const curtainC = studio.getCurtainClosure?.() ?? 0;
      if (curtainC !== lastCurtainClosure) {
        lastCurtainClosure = curtainC;
        applySunlightFilter();
        moving = true;
      }
      emitRubiksState();
    }

    if (shadowCastersMoved || hingeProgress !== previousHingeProgress) renderer.shadowMap.needsUpdate = true;
    renderSingleFrame();
    const ambientLive = !reducedQuery.matches && (mode === 'overview' || isFreeRigMode(mode));
    if (moving || ambientLive) rafId = requestAnimationFrame(step);
    else lastTime = 0;
  }

  function wake() {
    if (destroyed || document.hidden) return;
    if (!rafId) rafId = requestAnimationFrame(step);
  }

  function setPointerNdc(event) {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
  }

  function raycastRoomSurface(event) {
    setPointerNdc(event);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(studio.root.children, true);
    for (const hit of hits) {
      const obj = hit.object;
      if (!obj || !obj.visible || hit.distance < 0.22) continue;
      const nm = obj.name || obj.parent?.name || '';
      if (
        nm.includes('volumetric') ||
        nm.includes('caustic') ||
        nm.includes('contact-shadow')
      ) {
        continue;
      }
      return hit.point;
    }
    return null;
  }

  function pickInteractiveHit(event) {
    setPointerNdc(event);
    raycaster.setFromCamera(ndc, camera);

    const items = studio.interactiveItems || [];
    let bestId = null;
    let bestHit = null;
    let bestDist = Infinity;
    for (const item of items) {
      const hits = raycaster.intersectObjects(item.targets, item.recursive);
      if (hits.length > 0 && hits[0].distance < bestDist) {
        bestDist = hits[0].distance;
        bestId = item.id;
        bestHit = hits[0];
      }
    }
    return { id: bestId, hit: bestHit };
  }

  function pickInteractiveItem(event) {
    return pickInteractiveHit(event).id;
  }

  function resolveHoverMeta(hitId) {
    if (typeof hitId === 'string' && hitId.startsWith('book:')) {
      return studio.getBookById?.(hitId) || null;
    }
    return null;
  }

  function dispatchItemClick(hitId, hit = null, event = null) {
    if (!hitId) {
      if (studio.getSelectedBookId?.()) {
        clearSelectedBook(false, true);
      }
      return;
    }
    if (typeof hitId === 'string' && hitId.startsWith('book:')) {
      const book = studio.getBookById?.(hitId);
      if (book) {
        selectBookAndNotify(book);
      }
      return;
    }
    if (hitId === 'bookcase') {
      focusBookcase();
      return;
    }
    // Curtains toggle and the Rubik's Cube opens its hands-on mode on DOUBLE-click only
    if (hitId === 'curtain' || hitId === 'rubiks') {
      return;
    }
    if (hitId === 'laptop') {
      clearSelectedBook(true, false);
      onSelectScreen();
    } else if (hitId === 'lamp') {
      lampOn = !lampOn;
      studio.interact?.('lamp', simTime);
      syncLighting();
      onLampToggle(lampOn);
      onStateChange({ mode, evening, lampOn, lidOpen });
      wake();
    } else {
      const hitInfo = hit
        ? {
            point: hit.point,
            object: hit.object,
            face: hit.face || null,
            altKey: Boolean(event?.altKey),
          }
        : null;
      if (studio.interact?.(hitId, simTime, hitInfo)) {
        wake();
      }
    }
  }

  // Pointer Interactions on WebGL Layer (Orbit, Pan, Prop Click, 3D Book Turntable Inspection)
  listen(canvas, 'pointerdown', event => {
    if (mode === 'desktop' || mode === 'screen') return;
    if (event.button !== 0 && event.button !== 1 && event.button !== 2) return;

    // Hands-on Rubik's mode: grab a sticker and drag to turn exactly that slice
    if (mode === 'rubiks' && event.button === 0) {
      const picked = pickInteractiveHit(event);
      if (picked.id === 'rubiks' && picked.hit) {
        const start = picked.hit.point.clone();
        const normal = studio.rubiksFaceNormalWorldAt?.(start, new Vector3()) || new Vector3(0, 1, 0);
        rubiksGesture = {
          id: event.pointerId,
          start,
          plane: new Plane().setFromNormalAndCoplanarPoint(normal, start),
          object: picked.hit.object,
          startX: event.clientX,
          startY: event.clientY,
          fired: false,
        };
        canvas.setPointerCapture?.(event.pointerId);
        canvas.style.cursor = 'grabbing';
        return;
      }
    }

    const isPan = mode !== 'rubiks' && (event.button === 1 || event.button === 2 || event.shiftKey);
    const isBookInspect = Boolean(studio.getSelectedBookId?.()) && event.button === 0 && !isPan;
    orbitDragging = {
      id: event.pointerId,
      button: event.button,
      isPan,
      isBookInspect,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      moved: false,
    };
    if (isFreeRigMode(mode) || isPan || isBookInspect) {
      canvas.setPointerCapture?.(event.pointerId);
    }
  });

  listen(canvas, 'contextmenu', event => {
    if (suppressNextContextMenu) {
      event.preventDefault();
      suppressNextContextMenu = false;
    }
  });

  listen(window, 'pointermove', event => {
    if (destroyed || mode === 'desktop' || mode === 'screen') return;
    if (rubiksGesture && rubiksGesture.id === event.pointerId) {
      const dist = Math.hypot(event.clientX - rubiksGesture.startX, event.clientY - rubiksGesture.startY);
      if (!rubiksGesture.fired && dist > 9) {
        setPointerNdc(event);
        raycaster.setFromCamera(ndc, camera);
        const end = new Vector3();
        if (raycaster.ray.intersectPlane(rubiksGesture.plane, end)) {
          if (studio.rubiksTwistFromDrag?.(rubiksGesture.start, end, rubiksGesture.object)) {
            rubiksGesture.fired = true;
            emitRubiksState();
            wake();
          }
        }
      }
      return;
    }
    if (orbitDragging && orbitDragging.id === event.pointerId) {
      const dx = event.clientX - orbitDragging.lastX;
      const dy = event.clientY - orbitDragging.lastY;
      orbitDragging.lastX = event.clientX;
      orbitDragging.lastY = event.clientY;
      const totalDist = Math.hypot(event.clientX - orbitDragging.startX, event.clientY - orbitDragging.startY);

      if (totalDist > 6) {
        orbitDragging.moved = true;
        if (orbitDragging.button === 2) suppressNextContextMenu = true;
        if (mode === 'overview' && !orbitDragging.isBookInspect) {
          promoteToFreeRigFromCurrentPose('orbit');
          canvas.setPointerCapture?.(event.pointerId);
        }
      }

      if (orbitDragging.moved) {
        if (orbitDragging.isBookInspect && !event.shiftKey && studio.getSelectedBookId?.()) {
          studio.rotateSelectedBook?.(dx * 0.0085, dy * 0.0062);
          canvas.style.cursor = 'grabbing';
          clearHover();
          wake();
          return;
        }
        if (isFreeRigMode(mode)) {
          if (orbitDragging.isPan || event.shiftKey) {
            const panScale = (orbitSpherical.radius / Math.max(360, height)) * 1.15;
            scratchRight.setFromMatrixColumn(camera.matrixWorld, 0);
            scratchUp.setFromMatrixColumn(camera.matrixWorld, 1);
            goalOrbitCenter.addScaledVector(scratchRight, -dx * panScale);
            goalOrbitCenter.addScaledVector(scratchUp, dy * panScale);
            clampOrbitTarget(goalOrbitCenter);
            curOrbitCenter.copy(goalOrbitCenter);
          } else {
            goalSpherical.theta -= dx * 0.0062;
            goalSpherical.phi = clamp(goalSpherical.phi - dy * 0.0052, 0.22, 1.50);
            orbitSpherical.theta = goalSpherical.theta;
            orbitSpherical.phi = goalSpherical.phi;
          }
          canvas.style.cursor = 'grabbing';
          clearHover();
          wake();
          return;
        }
      }
    }

    if (mode === 'overview') {
      const nx = (event.clientX / Math.max(1, width)) * 2 - 1;
      const ny = (event.clientY / Math.max(1, height)) * 2 - 1;
      if (Math.abs(nx - pointerX) > 0.003 || Math.abs(ny - pointerY) > 0.003) {
        pointerX = nx;
        pointerY = ny;
        if (!reducedQuery.matches) wake();
      }
    }

    if (mode === 'overview' || isFreeRigMode(mode)) {
      let hitId = event.target === canvas ? pickInteractiveItem(event) : null;
      if (mode === 'rubiks' && hitId !== 'rubiks') hitId = null;
      if (hitId !== currentHoveredId) {
        currentHoveredId = hitId;
        studio.setHoveredItem?.(hitId);
      }
      onHoverItem(hitId, event.clientX, event.clientY, resolveHoverMeta(hitId));
      const idleCursor = studio.getSelectedBookId?.() || isFreeRigMode(mode) ? 'grab' : 'default';
      canvas.style.cursor = mode === 'rubiks' ? (hitId ? 'grab' : 'move') : (hitId ? 'pointer' : idleCursor);
    }
  });

  listen(canvas, 'pointerleave', clearHover);

  listen(window, 'pointerup', event => {
    if (rubiksGesture && rubiksGesture.id === event.pointerId) {
      rubiksGesture = null;
      if (canvas.hasPointerCapture?.(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
      canvas.style.cursor = 'grab';
      return;
    }
    if (!orbitDragging || orbitDragging.id !== event.pointerId) return;
    const wasMoved = orbitDragging.moved;
    const btn = orbitDragging.button;
    orbitDragging = null;
    if (canvas.hasPointerCapture?.(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
    if (event.target !== canvas || btn !== 0) return;

    if (!wasMoved && mode !== 'rubiks' && (mode === 'overview' || isFreeRigMode(mode))) {
      const picked = pickInteractiveHit(event);
      dispatchItemClick(picked.id, picked.hit, event);
    }
  });

  // Double-click any distant room feature to glide closer to it
  listen(canvas, 'dblclick', event => {
    if (mode !== 'overview' && !isFreeRigMode(mode)) return;
    if (mode === 'rubiks') return;
    const hitId = pickInteractiveItem(event);
    if (hitId === 'rubiks') {
      enterRubiks();
      return;
    }
    if (hitId === 'curtain') {
      studio.toggleCurtains?.();
      wake();
      return;
    }
    if (
      hitId === 'laptop' ||
      hitId === 'lamp' ||
      hitId === 'bookcase' ||
      (hitId && hitId.startsWith('book:'))
    ) {
      return;
    }
    const hitPt = raycastRoomSurface(event);
    if (!hitPt) return;
    if (!isFreeRigMode(mode)) promoteToFreeRigFromCurrentPose('orbit');
    goalOrbitCenter.copy(hitPt);
    clampOrbitTarget(goalOrbitCenter);
    goalSpherical.radius = clamp(goalSpherical.radius * 0.56, 2.2, 9.0);
    wake();
  });

  // Cursor-Targeted Mouse-Wheel Zoom in Overview, Bookshelf, and Orbit modes
  listen(canvas, 'wheel', event => {
    if (mode !== 'overview' && !isFreeRigMode(mode)) return;
    event.preventDefault();

    if (mode === 'overview') {
      promoteToFreeRigFromCurrentPose('orbit');
    }

    const rawDelta = event.deltaMode === 1 ? event.deltaY * 28 : event.deltaY;
    const delta = clamp(rawDelta, -150, 150);
    const zoomScale = Math.exp(delta * 0.0021);
    if (mode === 'rubiks') {
      goalSpherical.radius = clamp(goalSpherical.radius * zoomScale, RUBIKS_MIN_RADIUS, RUBIKS_MAX_RADIUS);
      wake();
      return;
    }
    const nextRadius = clamp(goalSpherical.radius * zoomScale, MIN_ORBIT_RADIUS, MAX_ORBIT_RADIUS);

    if (delta < 0) {
      // Zooming IN: glide orbit center toward the 3D surface under the cursor (unless inspecting a single book)
      if (!studio.getSelectedBookId?.()) {
        const hitPt = raycastRoomSurface(event);
        if (hitPt) {
          const pull = clamp((-delta / 120) * 0.22, 0.05, 0.26);
          goalOrbitCenter.lerp(hitPt, pull);
          clampOrbitTarget(goalOrbitCenter);
        }
      }
    } else if (nextRadius > 10.5 && mode === 'orbit') {
      // Zooming OUT to wide panorama: gently re-center inside the study room
      const relax = clamp((delta / 120) * 0.12, 0.03, 0.16);
      goalOrbitCenter.lerp(PANORAMA_ORBIT_CENTER, relax);
    }

    goalSpherical.radius = nextRadius;
    wake();
  }, { passive: false });

  // Keyboard Book Stepping (`←` / `→`) & Smooth Camera Panning (`WASD` / Arrows) in 3D Studio modes
  listen(window, 'keydown', event => {
    if (destroyed || event.defaultPrevented || mode === 'desktop' || mode === 'screen') return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = event.target?.tagName || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable) return;

    const key = event.key;
    if (mode === 'rubiks') {
      const upper = key.length === 1 ? key.toUpperCase() : key;
      if (key === 'Escape') {
        event.preventDefault();
        exitRubiks();
      } else if ('UDLRFB'.includes(upper) && upper.length === 1) {
        event.preventDefault();
        camera.updateMatrixWorld(true);
        if (studio.rubiksTwistNotation?.(upper, event.shiftKey || key === "'", camera.quaternion)) {
          emitRubiksState();
          wake();
        }
      } else if (key === 'Backspace' || upper === 'Z') {
        event.preventDefault();
        if (studio.rubiksUndo?.()) wake();
      }
      return;
    }
    if (studio.getSelectedBookId?.()) {
      if (key === 'ArrowLeft') {
        event.preventDefault();
        stepSelectedBook(-1);
        return;
      }
      if (key === 'ArrowRight') {
        event.preventDefault();
        stepSelectedBook(1);
        return;
      }
    }

    if (!isFreeRigMode(mode)) return;
    const stepSpan = clamp(goalSpherical.radius * 0.11, 0.35, 1.45);
    scratchRight.setFromMatrixColumn(camera.matrixWorld, 0);
    scratchRight.y = 0;
    if (scratchRight.lengthSq() > 1e-5) scratchRight.normalize();
    scratchForward.setFromMatrixColumn(camera.matrixWorld, 2).negate();
    scratchForward.y = 0;
    if (scratchForward.lengthSq() > 1e-5) scratchForward.normalize();

    if (key === 'a' || key === 'A' || key === 'ArrowLeft') {
      event.preventDefault();
      goalOrbitCenter.addScaledVector(scratchRight, -stepSpan);
      clampOrbitTarget(goalOrbitCenter);
      wake();
    } else if (key === 'd' || key === 'D' || key === 'ArrowRight') {
      event.preventDefault();
      goalOrbitCenter.addScaledVector(scratchRight, stepSpan);
      clampOrbitTarget(goalOrbitCenter);
      wake();
    } else if (key === 'w' || key === 'W' || key === 'ArrowUp') {
      event.preventDefault();
      goalOrbitCenter.addScaledVector(scratchForward, stepSpan);
      clampOrbitTarget(goalOrbitCenter);
      wake();
    } else if (key === 's' || key === 'S' || key === 'ArrowDown') {
      event.preventDefault();
      goalOrbitCenter.addScaledVector(scratchForward, -stepSpan);
      clampOrbitTarget(goalOrbitCenter);
      wake();
    }
  });

  listen(document, 'visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
    } else {
      wake();
    }
  });

  listen(reducedQuery, 'change', () => wake());

  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(updateSize) : null;
  resizeObserver?.observe(webglHost);

  function focusBookcase() {
    if (mode === 'desktop') return;
    if (studio.getSelectedBookId?.()) {
      studio.setSelectedBook?.(null);
      onSelectBook(null);
    }
    const pose = studio.getBookcaseFocusPose?.();
    if (pose) {
      flyRigToPose(pose, 'bookshelf');
    }
  }

  function emitRubiksState(force = false) {
    const moves = studio.getRubiksMoveCount?.() ?? 0;
    const solved = Boolean(studio.isRubiksSolved?.());
    const twisting = Boolean(studio.isRubiksTwisting?.());
    const progress = studio.getRubiksSolveProgress?.() || { solving: false, done: 0, total: 0, celebrating: false };
    const key = `${moves}|${solved}|${twisting}|${progress.solving}|${progress.done}/${progress.total}|${progress.celebrating}`;
    if (!force && key === lastRubiksKey) return;
    lastRubiksKey = key;
    onRubiksChange({
      moves,
      solved,
      twisting,
      solving: progress.solving,
      solveDone: progress.done,
      solveTotal: progress.total,
      celebrating: progress.celebrating,
      active: mode === 'rubiks',
    });
  }

  function enterRubiks() {
    if (mode === 'desktop' || mode === 'screen') return false;
    if (mode !== 'rubiks') modeBeforeRubiks = mode === 'bookshelf' ? 'orbit' : mode;
    clearSelectedBook(false, false);
    clearHover();
    const pose = studio.getRubiksFocusPose?.();
    if (!pose) return false;
    flyRigToPose(pose, 'rubiks');
    emitRubiksState(true);
    return true;
  }

  function exitRubiks() {
    if (mode !== 'rubiks') return false;
    rubiksGesture = null;
    const back = modeBeforeRubiks === 'orbit' ? 'orbit' : 'overview';
    setMode(back);
    onModeSync(back);
    emitRubiksState(true);
    return true;
  }

  function rubiksAction(action, ...args) {
    if (mode !== 'rubiks') return false;
    let ok = false;
    if (action === 'scramble') ok = Boolean(studio.rubiksScramble?.(args[0] || 20));
    else if (action === 'reset') {
      studio.rubiksReset?.();
      renderer.shadowMap.needsUpdate = true;
      ok = true;
    }
    else if (action === 'solve') ok = Boolean(studio.rubiksSolve?.());
    else if (action === 'undo') ok = Boolean(studio.rubiksUndo?.());
    else if (action === 'twist') {
      camera.updateMatrixWorld(true);
      ok = Boolean(studio.rubiksTwistNotation?.(args[0], Boolean(args[1]), camera.quaternion));
    }
    emitRubiksState(true);
    wake();
    return ok;
  }

  function resetView() {
    if (mode === 'desktop' || mode === 'screen') return;
    if (mode === 'rubiks') {
      const pose = studio.getRubiksFocusPose?.();
      if (pose) setGoalFromPose(pose);
      wake();
      return;
    }
    const selectedId = studio.getSelectedBookId?.();
    if (selectedId) {
      studio.resetSelectedBookInspect?.();
      const bookPose = studio.getBookFocusPose?.(selectedId);
      if (bookPose) setGoalFromPose(bookPose);
      wake();
      return;
    }
    if (mode === 'bookshelf') {
      const shelfPose = studio.getBookcaseFocusPose?.();
      if (shelfPose) setGoalFromPose(shelfPose);
    } else if (mode === 'orbit') {
      goalOrbitCenter.copy(PANORAMA_ORBIT_CENTER);
      goalSpherical.set(12.2, 1.12, -0.40);
    } else {
      pointerX = 0;
      pointerY = 0;
    }
    wake();
  }

  function setMode(nextMode) {
    if (!VALID_MODES.includes(nextMode)) return;
    const previous = mode;
    if (previous === nextMode) {
      if (nextMode === 'bookshelf' && !studio.getSelectedBookId?.()) {
        const shelfPose = studio.getBookcaseFocusPose?.();
        if (shelfPose) setGoalFromPose(shelfPose);
        wake();
      }
      return;
    }
    if (!isFreeRigMode(previous) && isFreeRigMode(nextMode)) {
      seedRigFromCurrentCamera();
    }
    mode = nextMode;
    if (mode === 'screen' || mode === 'desktop') {
      lidOpen = true;
      clearHover();
      clearSelectedBook(true, false);
    } else if (mode === 'overview') {
      pointerX = 0;
      pointerY = 0;
      goalOrbitCenter.copy(DEFAULT_ORBIT_CENTER);
      clearSelectedBook(true, false);
    } else if (mode === 'bookshelf') {
      const shelfPose = studio.getBookcaseFocusPose?.();
      if (shelfPose) setGoalFromPose(shelfPose);
    } else if (mode === 'orbit') {
      clearSelectedBook(true, false);
      goalOrbitCenter.copy(PANORAMA_ORBIT_CENTER);
      goalSpherical.set(12.2, 1.12, -0.40);
    } else if (mode === 'rubiks') {
      clearSelectedBook(true, false);
      modeBeforeRubiks = previous === 'orbit' || previous === 'bookshelf' ? 'orbit' : 'overview';
      const pose = studio.getRubiksFocusPose?.();
      if (pose) setGoalFromPose(pose);
    }
    if (previous === 'rubiks' && mode !== 'rubiks') rubiksGesture = null;
    syncLighting();
    onStateChange({ mode, evening, lampOn, lidOpen });
    wake();
  }

  function setLidOpen(nextOpen) {
    const targetOpen = Boolean(nextOpen);
    if (lidOpen === targetOpen) return;
    lidOpen = targetOpen;
    if (!lidOpen && mode === 'screen') {
      mode = 'overview';
    }
    syncLighting();
    onStateChange({ mode, evening, lampOn, lidOpen });
    wake();
  }

  function setLanguage(nextLanguage) {
    studio.setLanguage(nextLanguage);
    wake();
  }

  function setEvening(nextEvening) {
    evening = Boolean(nextEvening);
    syncLighting();
    onStateChange({ mode, evening, lampOn, lidOpen });
    wake();
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    cancelAnimationFrame(rafId);
    resizeObserver?.disconnect();
    for (const off of listeners.splice(0)) off();
    studio.dispose();
    keyLight.shadow.dispose();
    envTarget.dispose();
    renderer.renderLists.dispose();
    renderer.dispose();
    try { renderer.forceContextLoss(); } catch (_) {}
    scene.clear();
    canvas.remove();
  }

  if (mode === 'bookshelf') {
    const shelfPose = studio.getBookcaseFocusPose?.();
    if (shelfPose) setGoalFromPose(shelfPose);
  } else if (mode === 'orbit') {
    goalOrbitCenter.copy(PANORAMA_ORBIT_CENTER);
    goalSpherical.set(12.2, 1.12, -0.40);
  }

  syncLighting();
  updateSize();
  snapCameraToGoal();
  renderer.shadowMap.needsUpdate = true;
  renderSingleFrame();
  firstFrameDone = true;
  onFirstFrame();
  maybeNotifySceneReady();
  wake();

  return {
    hasAsyncSceneReady: !sceneReadyFired,
    setMode,
    setLidOpen,
    isLidOpen: () => lidOpen,
    setLanguage,
    setEvening,
    focusBookcase,
    stepSelectedBook,
    resetView,
    clearSelectedBook: (silent = true) => clearSelectedBook(silent, true),
    enterRubiks,
    exitRubiks,
    rubiksAction,
    toggleCurtains: () => { const g = studio.toggleCurtains?.(); wake(); return g; },
    getMode: () => mode,
    destroy,
  };
}
