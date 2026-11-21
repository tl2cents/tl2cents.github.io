/**
 * Pure geometry, camera framing, and CSS3D projection math for the 3D Studio Laptop.
 * Matches Three.js 0.186.1 CSS3DRenderer matrix conventions at native CSS pixel scale
 * without reparenting the DOM iframe.
 */

export const SCREEN_PX_WIDTH = 1440;
export const SCREEN_PX_HEIGHT = 900;
export const SCREEN_WORLD_WIDTH = 2.88;
export const SCREEN_WORLD_HEIGHT = 1.80;
export const CSS3D_SCALE = SCREEN_WORLD_WIDTH / SCREEN_PX_WIDTH; // 0.002 world units / CSS px
export const CSS_PIXELS_PER_UNIT = SCREEN_PX_WIDTH / SCREEN_WORLD_WIDTH; // 500 CSS px / world unit

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function epsilon(value) {
  return Math.abs(value) < 1e-10 ? 0 : value;
}

export function formatCameraCssMatrix(elements, pixelsPerUnit = CSS_PIXELS_PER_UNIT) {
  return (
    'matrix3d(' +
    epsilon(elements[0]) + ',' +
    epsilon(-elements[1]) + ',' +
    epsilon(elements[2]) + ',' +
    epsilon(elements[3]) + ',' +
    epsilon(elements[4]) + ',' +
    epsilon(-elements[5]) + ',' +
    epsilon(elements[6]) + ',' +
    epsilon(elements[7]) + ',' +
    epsilon(elements[8]) + ',' +
    epsilon(-elements[9]) + ',' +
    epsilon(elements[10]) + ',' +
    epsilon(elements[11]) + ',' +
    epsilon(elements[12] * pixelsPerUnit) + ',' +
    epsilon(-elements[13] * pixelsPerUnit) + ',' +
    epsilon(elements[14] * pixelsPerUnit) + ',' +
    epsilon(elements[15]) +
    ')'
  );
}

export function formatCameraCssTransform(
  projectionElement5,
  worldInverseElements,
  width,
  height,
  pixelsPerUnit = CSS_PIXELS_PER_UNIT
) {
  const halfW = width / 2;
  const halfH = height / 2;
  const fovPx = projectionElement5 * halfH;
  return (
    `perspective(${fovPx}px) translateZ(${fovPx}px)` +
    formatCameraCssMatrix(worldInverseElements, pixelsPerUnit) +
    `translate(${halfW}px,${halfH}px)`
  );
}

export function formatObjectCssTransform(worldElements, pixelsPerUnit = CSS_PIXELS_PER_UNIT) {
  return (
    'translate(-50%,-50%)matrix3d(' +
    epsilon(worldElements[0]) + ',' +
    epsilon(worldElements[1]) + ',' +
    epsilon(worldElements[2]) + ',' +
    epsilon(worldElements[3]) + ',' +
    epsilon(-worldElements[4]) + ',' +
    epsilon(-worldElements[5]) + ',' +
    epsilon(-worldElements[6]) + ',' +
    epsilon(-worldElements[7]) + ',' +
    epsilon(worldElements[8]) + ',' +
    epsilon(worldElements[9]) + ',' +
    epsilon(worldElements[10]) + ',' +
    epsilon(worldElements[11]) + ',' +
    epsilon(worldElements[12] * pixelsPerUnit) + ',' +
    epsilon(worldElements[13] * pixelsPerUnit) + ',' +
    epsilon(worldElements[14] * pixelsPerUnit) + ',' +
    epsilon(worldElements[15]) +
    ')'
  );
}

export function isScreenFacingCamera(screenCenter, screenNormal, cameraPosition) {
  const dx = cameraPosition[0] - screenCenter[0];
  const dy = cameraPosition[1] - screenCenter[1];
  const dz = cameraPosition[2] - screenCenter[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const dot = (dx * screenNormal[0] + dy * screenNormal[1] + dz * screenNormal[2]) / len;
  return dot > 0.035;
}

export function computeScreenFocusPose({
  screenCenter,
  screenNormal,
  screenUp,
  width,
  height,
  fovDeg = 33,
  lidWidth = 3.04,
  lidHeight = 1.98,
}) {
  const aspect = Math.max(0.5, (width || 1440) / Math.max(1, height || 900));
  const tanHalfFov = Math.tan((fovDeg * Math.PI) / 360);
  const fillW = aspect < 1.25 ? 0.90 : 0.86;
  const fillH = height < 760 ? 0.82 : 0.80;
  const distForHeight = (lidHeight * 0.5) / (fillH * tanHalfFov);
  const distForWidth = (lidWidth * 0.5) / (fillW * tanHalfFov * aspect);
  const distance = Math.max(distForHeight, distForWidth);
  const verticalHudOffset = -0.055;
  const target = [
    screenCenter[0] + screenUp[0] * verticalHudOffset,
    screenCenter[1] + screenUp[1] * verticalHudOffset,
    screenCenter[2] + screenUp[2] * verticalHudOffset,
  ];
  const position = [
    target[0] + screenNormal[0] * distance,
    target[1] + screenNormal[1] * distance,
    target[2] + screenNormal[2] * distance,
  ];
  return { position, target, up: [...screenUp], fov: fovDeg, distance };
}

export function computeDeskOverviewPose({
  width,
  height,
  pointerX = 0,
  pointerY = 0,
  fovDeg = 33,
  hingeProgress = 1,
}) {
  const aspect = Math.max(0.55, (width || 1440) / Math.max(1, height || 900));
  const zoomBack = aspect < 1.35 ? (1.35 - aspect) * 2.45 : 0;
  const px = clamp(pointerX, -1, 1);
  const py = clamp(pointerY, -1, 1);
  const closedMix = 1 - clamp(hingeProgress, 0, 1);

  const openPos = [
    -0.64 + px * 0.26,
    2.26 + py * 0.12 + zoomBack * 0.24,
    5.78 + zoomBack,
  ];
  const closedPos = [
    -0.24 + px * 0.26,
    2.98 + py * 0.12 + zoomBack * 0.22,
    5.56 + zoomBack * 0.90,
  ];
  const openTarget = [0.06, 0.82, -0.20];
  const closedTarget = [0.06, 0.16, -0.16];

  return {
    position: [
      openPos[0] + (closedPos[0] - openPos[0]) * closedMix,
      openPos[1] + (closedPos[1] - openPos[1]) * closedMix,
      openPos[2] + (closedPos[2] - openPos[2]) * closedMix,
    ],
    target: [
      openTarget[0] + (closedTarget[0] - openTarget[0]) * closedMix,
      openTarget[1] + (closedTarget[1] - openTarget[1]) * closedMix,
      openTarget[2] + (closedTarget[2] - openTarget[2]) * closedMix,
    ],
    up: [0, 1, 0],
    fov: fovDeg,
  };
}

export function dampFactor(lambda, dt) {
  return 1 - Math.exp(-Math.max(0, lambda) * Math.min(0.1, Math.max(0, dt)));
}
