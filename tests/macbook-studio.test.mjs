import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NoBlending,
  CustomBlending,
  ZeroFactor,
  OneFactor,
  BackSide,
  FrontSide,
  Box3,
  PerspectiveCamera,
  Raycaster,
  Matrix4,
  Vector3,
  Vector4,
} from 'three';
import {
  SCREEN_PX_WIDTH,
  SCREEN_PX_HEIGHT,
  SCREEN_WORLD_WIDTH,
  SCREEN_WORLD_HEIGHT,
  CSS3D_SCALE,
  CSS_PIXELS_PER_UNIT,
  formatCameraCssTransform,
  formatObjectCssTransform,
  isScreenFacingCamera,
  computeScreenFocusPose,
  computeDeskOverviewPose,
} from '../assets/js/macbook-studio-math.mjs';
import { createMacbookStudio } from '../assets/js/macbook-studio-model.mjs';
import { CURATED_BOOKS } from '../assets/js/macbook-studio-books.mjs';

function parseCssCameraMatrix(camCss, width, height) {
  const match = camCss.match(
    /^perspective\(([-+\d.eE]+)px\) translateZ\(([-+\d.eE]+)px\)matrix3d\(([^)]+)\)translate\(([-+\d.eE]+)px,([-+\d.eE]+)px\)$/
  );
  assert.ok(match, `Unexpected camera CSS transform: ${camCss}`);
  const fovPx = Number(match[1]);
  const tzPx = Number(match[2]);
  const c = match[3].split(',').map(Number);
  const tx = Number(match[4]);
  const ty = Number(match[5]);

  const halfW = width / 2;
  const halfH = height / 2;
  const originPos = new Matrix4().makeTranslation(halfW, halfH, 0);
  const originNeg = new Matrix4().makeTranslation(-halfW, -halfH, 0);
  const perspective = new Matrix4().set(
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, -1 / fovPx, 1
  );
  const translateZ = new Matrix4().makeTranslation(0, 0, tzPx);
  const camMat = new Matrix4().fromArray(c);
  const translateCenter = new Matrix4().makeTranslation(tx, ty, 0);

  return originPos
    .multiply(perspective)
    .multiply(translateZ)
    .multiply(camMat)
    .multiply(translateCenter)
    .multiply(originNeg);
}

function parseCssObjectMatrix(objCss) {
  const match = objCss.match(/^translate\(-50%,-50%\)matrix3d\(([^)]+)\)$/);
  assert.ok(match, `Unexpected object CSS transform: ${objCss}`);
  const o = match[1].split(',').map(Number);

  const cx = SCREEN_PX_WIDTH / 2;
  const cy = SCREEN_PX_HEIGHT / 2;
  const originPos = new Matrix4().makeTranslation(cx, cy, 0);
  const originNeg = new Matrix4().makeTranslation(-cx, -cy, 0);
  const translateNegHalf = new Matrix4().makeTranslation(-cx, -cy, 0);
  const objMat = new Matrix4().fromArray(o);

  return originPos
    .multiply(translateNegHalf)
    .multiply(objMat)
    .multiply(originNeg);
}

test('Studio laptop screen CSS3D resolution maps 1:1 to 16:10 world cutout dimensions', () => {
  assert.equal(SCREEN_PX_WIDTH / SCREEN_PX_HEIGHT, 1.6);
  assert.ok(Math.abs(SCREEN_WORLD_WIDTH / SCREEN_WORLD_HEIGHT - 1.6) < 1e-12);
  assert.equal(CSS3D_SCALE, 0.002);
  assert.equal(CSS_PIXELS_PER_UNIT, 500);
  assert.ok(Math.abs(SCREEN_PX_WIDTH * CSS3D_SCALE - SCREEN_WORLD_WIDTH) < 1e-12);
  assert.ok(Math.abs(SCREEN_PX_HEIGHT * CSS3D_SCALE - SCREEN_WORLD_HEIGHT) < 1e-12);
});

test('3D Studio model includes the east-wall landscape and keeps the desk wall clear', () => {
  const studio = createMacbookStudio({ shadow: true });
  assert.equal(studio.screenCutout.material.blending, NoBlending);
  assert.equal(studio.screenCutout.material.depthWrite, true);
  assert.equal(studio.screenCutout.material.depthTest, true);
  assert.equal(studio.screenCutout.material.side, FrontSide);
  assert.deepEqual(studio.screenCutout.position.toArray(), studio.screenAnchor.position.toArray());
  assert.deepEqual(studio.screenAnchor.scale.toArray(), [1, 1, 1]);
  assert.deepEqual(studio.interactiveTargets.laptop, [studio.macbookGroup]);

  // Verify complete enclosed 360° room zones, landscape wall frames, and decluttered oak tabletop
  assert.ok(studio.root.getObjectByName('studio-room-shell'), 'enclosed 4-wall room shell exists');
  assert.ok(studio.root.getObjectByName('studio-window'), 'sunlit architectural window exists');
  assert.ok(studio.root.getObjectByName('studio-bookshelf'), '5-tier oak bookshelf exists');
  assert.ok(studio.root.getObjectByName('studio-chair'), 'ergonomic studio chair exists');
  assert.ok(studio.root.getObjectByName('studio-sofa-lounge'), 'rear sofa & coffee table lounge exists');
  assert.ok(studio.root.getObjectByName('studio-rubiks-cube'), 'hyper-realistic 3x3x3 Rubik cube exists on desk');

  // Removed room decorations do not return to the model.
  for (const removedName of [
    'studio-blog-plaque',
    'studio-floor-tree',
    'studio-desk-cat',
    'studio-desk-portrait',
    'studio-desk-fern',
    'studio-crystal-prism',
    'studio-tea-mug',
    'studio-macropad',
    'studio-headphones',
    'studio-desk-shelf',
    'studio-math-sculpture',
    'studio-sketchbook',
  ]) {
    assert.equal(studio.root.getObjectByName(removedName), undefined, `${removedName} should be removed`);
  }

  let photoFrameCount = 0;
  studio.root.traverse(obj => {
    if (obj.name === 'studio-photo-frame') photoFrameCount += 1;
  });
  assert.equal(photoFrameCount, 1, `simplified studio walls keep a single landscape photo frame, found ${photoFrameCount}`);
  assert.ok(studio.roomBounds.maxX > 14 && studio.roomBounds.maxZ > 20, 'room interior bounds enclose full study room');

  studio.setHingeProgress(1);
  studio.root.updateMatrixWorld(true);
  const frame = studio.getScreenFrame();
  assert.equal(isScreenFacingCamera(frame.center, frame.normal, [0, 1.5, 4.0]), true);
  assert.equal(isScreenFacingCamera(frame.center, frame.normal, [0, 1.5, -4.0]), false);

  const focus = computeScreenFocusPose({
    screenCenter: frame.center,
    screenNormal: frame.normal,
    screenUp: frame.up,
    width: 1440,
    height: 900,
  });
  const dx = focus.position[0] - focus.target[0];
  const dy = focus.position[1] - focus.target[1];
  const dz = focus.position[2] - focus.target[2];
  const dist = Math.hypot(dx, dy, dz);
  const dot = (dx * frame.normal[0] + dy * frame.normal[1] + dz * frame.normal[2]) / dist;
  assert.ok(Math.abs(dot - 1) < 1e-9, 'focus camera looks strictly perpendicular to the studio display');

  studio.setAtmosphere({ evening: true, lampOn: true, focused: true });
  studio.dispose();
  studio.dispose();
});

test('Studio laptop starts open on entry by default and keeps an upright protective Tang / 唐 bilingual crest on the outer lid', () => {
  const studio = createMacbookStudio({ shadow: false, initialLanguage: 'en' });

  // 1. Open at ergonomic angle on initial entry by default (and supports explicit initialLidOpen: false)
  assert.equal(studio.closedAngle, Math.PI / 2);
  assert.ok(Math.abs(studio.lidGroup.rotation.x - studio.openReclineRad) < 1e-12, 'laptop starts open on entry by default');
  const closedInitStudio = createMacbookStudio({ shadow: false, initialLidOpen: false });
  assert.ok(Math.abs(closedInitStudio.lidGroup.rotation.x - Math.PI / 2) < 1e-12, 'initialLidOpen: false starts closed');
  closedInitStudio.dispose();

  // 2. Bespoke protective lid emblem & bilingual state switching
  const emblemGroup = studio.root.getObjectByName('studio-lid-emblem');
  const crestFace = studio.root.getObjectByName('studio-lid-crest-face');
  assert.ok(emblemGroup, 'bespoke protective lid emblem group exists');
  assert.ok(crestFace, 'artistic crest face mesh exists');
  assert.equal(studio.getLanguage(), 'en');
  studio.setLanguage('zh');
  assert.equal(studio.getLanguage(), 'zh');
  studio.setLanguage('en');
  assert.equal(studio.getLanguage(), 'en');

  const zhStudio = createMacbookStudio({ shadow: false, initialLanguage: 'zh' });
  assert.equal(zhStudio.getLanguage(), 'zh');
  zhStudio.dispose();

  // 3. Verify getOpenScreenFrame() returns the exact open target pose even while the lid is closed
  studio.setHingeProgress(0);
  const openFrameWhileClosed = studio.getOpenScreenFrame();
  assert.ok(Math.abs(studio.lidGroup.rotation.x - Math.PI / 2) < 1e-12, 'getOpenScreenFrame preserves closed hinge angle');

  // 4. Verify closed-lid crest orientation: faces +Y skyward, upright & un-mirrored to front viewer (+Z)
  studio.root.updateMatrixWorld(true);
  assert.equal(emblemGroup.rotation.z, 0);
  const closedCenter = new Vector3(0, 0, 0).applyMatrix4(crestFace.matrixWorld);
  const closedTop = new Vector3(0, 0.4, 0).applyMatrix4(crestFace.matrixWorld);
  const closedRight = new Vector3(0.4, 0, 0).applyMatrix4(crestFace.matrixWorld);
  const closedNormal = new Vector3(0, 0, 1).transformDirection(crestFace.matrixWorld);
  assert.ok(closedNormal.y > 0.999, `closed crest normal should point straight up (+Y), got ${closedNormal.toArray()}`);
  assert.ok(closedTop.z < closedCenter.z - 0.35, 'closed crest visual top points away from front viewer (-Z)');
  assert.ok(closedRight.x > closedCenter.x + 0.35, 'closed crest is un-mirrored (+X to the right)');

  // 5. Verify open-lid crest orientation: upright & un-mirrored when viewed from behind (-Z) in 360° Orbit
  studio.setHingeProgress(1);
  studio.root.updateMatrixWorld(true);
  assert.equal(emblemGroup.rotation.z, Math.PI);
  const openFrame = studio.getScreenFrame();
  for (let i = 0; i < 3; i += 1) {
    assert.ok(Math.abs(openFrameWhileClosed.center[i] - openFrame.center[i]) < 1e-12);
    assert.ok(Math.abs(openFrameWhileClosed.normal[i] - openFrame.normal[i]) < 1e-12);
  }

  const openCenter = new Vector3(0, 0, 0).applyMatrix4(crestFace.matrixWorld);
  const openTop = new Vector3(0, 0.4, 0).applyMatrix4(crestFace.matrixWorld);
  const openLeftCanvas = new Vector3(-0.4, 0, 0).applyMatrix4(crestFace.matrixWorld);
  const openNormal = new Vector3(0, 0, 1).transformDirection(crestFace.matrixWorld);
  assert.ok(openNormal.z < -0.9, `open crest normal should face rear viewer (-Z), got ${openNormal.toArray()}`);
  assert.ok(openTop.y > openCenter.y + 0.35, 'open crest visual top points upward (+Y)');
  assert.ok(openLeftCanvas.x > openCenter.x + 0.35, 'open crest is un-mirrored when viewed from behind (-Z)');

  // 6. Verify closed overview camera elevates smoothly to showcase the closed cover crest
  const closedPose = computeDeskOverviewPose({ width: 1440, height: 900, hingeProgress: 0 });
  const openPose = computeDeskOverviewPose({ width: 1440, height: 900, hingeProgress: 1 });
  assert.ok(closedPose.position[1] > openPose.position[1] + 0.5, 'closed overview elevates camera above lid');
  assert.ok(closedPose.target[1] < openPose.target[1] - 0.5, 'closed overview centers target on closed aluminum cover');

  studio.dispose();
});

test('CSS3D 1440×900 screen projects to exact same 2D viewport pixels as WebGL screenCutout without raster downscaling', () => {
  const studio = createMacbookStudio({ shadow: false });
  studio.setHingeProgress(1);
  studio.root.updateMatrixWorld(true);
  const frame = studio.getScreenFrame();

  const viewports = [
    [1440, 900],
    [1920, 1080],
    [1280, 800],
  ];

  for (const [width, height] of viewports) {
    const overviewPose = computeDeskOverviewPose({ width, height, pointerX: 0.25, pointerY: -0.15 });
    const screenPose = computeScreenFocusPose({
      screenCenter: frame.center,
      screenNormal: frame.normal,
      screenUp: frame.up,
      width,
      height,
      lidWidth: frame.lidWidth,
      lidHeight: frame.lidHeight,
    });
    const orbitPose = {
      position: [2.15, 1.65, 3.45],
      target: [0, 0.76, -0.16],
      up: [0, 1, 0],
    };

    for (const pose of [overviewPose, screenPose, orbitPose]) {
      const cam = new PerspectiveCamera(33, width / height, 0.12, 40);
      cam.position.fromArray(pose.position);
      cam.up.fromArray(pose.up);
      cam.lookAt(...pose.target);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld(true);

      const camCss = formatCameraCssTransform(
        cam.projectionMatrix.elements[5],
        cam.matrixWorldInverse.elements,
        width,
        height
      );
      const objCss = formatObjectCssTransform(studio.screenAnchor.matrixWorld.elements);
      const totalCss = parseCssCameraMatrix(camCss, width, height).multiply(parseCssObjectMatrix(objCss));

      for (const [pxX, pxY] of [
        [0, 0],
        [SCREEN_PX_WIDTH, 0],
        [0, SCREEN_PX_HEIGHT],
        [SCREEN_PX_WIDTH, SCREEN_PX_HEIGHT],
        [SCREEN_PX_WIDTH / 2, SCREEN_PX_HEIGHT / 2],
      ]) {
        const cssVec = new Vector4(pxX, pxY, 0, 1).applyMatrix4(totalCss);
        assert.ok(cssVec.w > 0.4, `Expected near-unit perspective w for crisp rasterization, got ${cssVec.w}`);
        const cssViewportX = cssVec.x / cssVec.w;
        const cssViewportY = cssVec.y / cssVec.w;

        const localX = (pxX / SCREEN_PX_WIDTH - 0.5) * SCREEN_WORLD_WIDTH;
        const localY = (0.5 - pxY / SCREEN_PX_HEIGHT) * SCREEN_WORLD_HEIGHT;
        const worldPt = new Vector3(localX, localY, 0).applyMatrix4(studio.screenCutout.matrixWorld);
        const ndc = worldPt.project(cam);
        const webglViewportX = (ndc.x * 0.5 + 0.5) * width;
        const webglViewportY = (-ndc.y * 0.5 + 0.5) * height;

        const errPx = Math.hypot(cssViewportX - webglViewportX, cssViewportY - webglViewportY);
        assert.ok(errPx < 1e-5, `CSS3D vs WebGL corner (${pxX},${pxY}) mismatch: ${errPx}px`);
      }
    }
  }
  studio.dispose();
});

test('Calibrated volumetric shaders, hyper-realistic 3x3x3 Rubik cube & restrained prop interactions work cleanly', () => {
  const studio = createMacbookStudio({ shadow: true });

  // 1. Verify volumetric sunbeams, dust motes, banker's lamp, and hyper-realistic 3x3x3 Rubik's Cube
  for (const nodeName of [
    'studio-volumetric-beams',
    'studio-dust-motes',
    'studio-lamp',
    'studio-rubiks-cube',
    'studio-rubiks-core',
    'studio-rubiks-cubies',
    'studio-rubiks-turn-pivot',
    'studio-keyboard-keys',
  ]) {
    assert.ok(studio.root.getObjectByName(nodeName), `expected sculpted 3D node ${nodeName}`);
  }
  assert.equal(studio.keyboardKeyCount, 78, 'keyboard builds all 78 beveled keys including split inverted-T arrows');

  // Verify Rubik's Cube sits in the upper-right quadrant of the desk (`x > 1.8, z < -1.2`)
  assert.ok(studio.rubiksCubeGroup.position.x > 1.8, 'Rubik cube sits on right side of desk');
  assert.ok(studio.rubiksCubeGroup.position.z < -1.2, 'Rubik cube sits in upper quadrant of desk');

  const rubiksCube = studio.root.getObjectByName('studio-rubiks-cube');
  const turnPivot = studio.root.getObjectByName('studio-rubiks-turn-pivot');
  let cubieBodies = 0;
  let colorTiles = 0;
  rubiksCube.traverse(node => {
    if (node.isGroup && node.name.startsWith('cubie-')) {
      cubieBodies += 1;
      for (const child of node.children) {
        if (child.isGroup) colorTiles += 1;
      }
    }
  });
  assert.equal(cubieBodies, 26, '3x3x3 Rubik cube builds all 26 individual exterior ABS cubies');
  assert.equal(colorTiles, 54, '3x3x3 Rubik cube builds all 54 beveled WCA face tiles');

  // 2. Verify interactive item registry keeps ONLY lamp, rubiks, bookcase/books, and laptop
  const itemIds = studio.interactiveItems.map(entry => entry.id);
  assert.ok(itemIds.includes('lamp'), 'task lamp remains interactive');
  assert.ok(itemIds.includes('rubiks'), 'upper-right Rubik cube is interactive');
  assert.ok(itemIds.includes('laptop'), 'studio laptop remains interactive');
  assert.ok(itemIds.includes('bookcase'), 'bookcase remains interactive');
  for (const removedId of ['crystal', 'tea', 'cat', 'macropad', 'plant', 'sculpture', 'portrait']) {
    assert.equal(itemIds.includes(removedId), false, `extra desk prop interaction ${removedId} is removed`);
  }

  // 3. Exercise real 3D 90-degree Rubik's Cube layer twisting across multiple axes with zero grid drift
  studio.root.updateMatrixWorld(true);
  const beforeGrids = JSON.stringify(studio.getRubiksCubieGrids());
  const topWorldHit = new Vector3(0, 0.56, 0).applyMatrix4(rubiksCube.matrixWorld);
  assert.equal(studio.interact('rubiks', 1.0, { point: topWorldHit }), true, 'clicking top face starts 90-deg U-layer turn');
  assert.equal(studio.isRubiksTwisting(), true);
  studio.update({ time: 1.12, dt: 0.12 });
  assert.equal(turnPivot.children.length, 9, 'turnPivot actively rotates the 9 cubies of the clicked face');
  assert.ok(Math.abs(turnPivot.rotation.y) > 0.2, 'turnPivot rotates smoothly mid-animation');
  for (let i = 0; i < 12; i += 1) studio.update({ time: 1.2 + i * 0.05, dt: 0.05 });
  assert.equal(studio.isRubiksTwisting(), false, '90-deg magnetic snap completes cleanly');
  assert.equal(turnPivot.children.length, 0, 'cubies bake back into cubiesRoot after turn completes');
  const afterTopGrids = JSON.stringify(studio.getRubiksCubieGrids());
  assert.notEqual(afterTopGrids, beforeGrids, 'top face 90-deg twist permutes cubie grid coordinates');

  // Twist Right (+X) face and Front (+Z) face and verify all 26 cubies remain unique valid {-1,0,1}^3 cells
  const rightWorldHit = new Vector3(0.28, 0.28, 0).applyMatrix4(rubiksCube.matrixWorld);
  assert.equal(studio.interact('rubiks', 2.0, { point: rightWorldHit }), true);
  studio.update({ time: 2.5, dt: 0 }); // instant snap mode (`dt === 0`)
  assert.equal(studio.isRubiksTwisting(), false);
  const uniqueCells = new Set(studio.getRubiksCubieGrids().map(c => c.join(',')));
  assert.equal(uniqueCells.size, 26, 'all 26 cubies occupy distinct exact {-1,0,1}^3 grid coordinates after multi-axis turns');
  assert.equal(uniqueCells.has('0,0,0'), false, 'hollow center core remains unoccupied');

  // 4. Exercise lamp hover/click interaction and dynamic shader update ticks
  studio.setHoveredItem('lamp');
  assert.equal(studio.interact('lamp', 1.25), true);
  studio.setHoveredItem(null);
  assert.equal(studio.interact('unknown-prop', 1.0), false);

  const beams = studio.root.getObjectByName('studio-volumetric-beams');
  const dust = studio.root.getObjectByName('studio-dust-motes');

  studio.update({
    time: 2.4,
    dt: 1 / 60,
    dpr: 2,
    pointerWorld: new Vector3(-0.5, 0.45, 0.2),
    evening: false,
    lampOn: true,
    focusMix: 0,
  });
  assert.equal(beams.visible, true);
  assert.equal(dust.visible, true);

  // When camera enters full Screen focus (`focusMix = 1`), atmospheric additive shaders fade cleanly off the OS screen
  studio.update({
    time: 3.0,
    dt: 1 / 60,
    dpr: 2,
    pointerWorld: new Vector3(0, -10, 0),
    evening: true,
    lampOn: false,
    focusMix: 1,
  });
  assert.equal(beams.visible, false);
  assert.equal(dust.visible, false);

  studio.dispose();
});

test('2-Column Craftsman Bookcase builds 6 Literature & 6 Tech/Security multi-part 3D books with hover/select pull-out & jump links', () => {
  const studio = createMacbookStudio({ shadow: true });

  assert.equal(CURATED_BOOKS.length, 12);
  assert.equal(studio.books.length, 12);

  const litBooks = studio.books.filter(b => b.column === 'literature');
  const techBooks = studio.books.filter(b => b.column === 'tech');
  assert.equal(litBooks.length, 6, 'left bay holds 6 literature books');
  assert.equal(techBooks.length, 6, 'right bay holds 6 tech & security books');

  const expectedTitles = [
    '素履之往',
    '琼美卡随想录',
    '慢慢走，欣赏啊',
    '小王子',
    '法律的悖论',
    '活着',
    'The MoonMath Manual',
    'Applied Cryptography',
    'Introduction to Linear Algebra',
    'A Graduate Course in Applied Cryptography',
    'Security Engineering',
    'Serious Cryptography',
  ];
  assert.deepEqual(
    studio.books.map(b => b.title),
    expectedTitles
  );

  for (const book of studio.books) {
    assert.ok(book.url.startsWith('https://'), `book ${book.id} has verified https jump link`);
    assert.ok(book.author && book.publisher && book.year, `book ${book.id} has publication metadata`);
    assert.ok(studio.root.getObjectByName(`studio-book-${book.id}`), `3D group exists for ${book.id}`);
    assert.ok(book.hitMeshes.length >= 5, `multi-part 3D book ${book.id} has spine, boards, cover & page block`);
    assert.equal(studio.getBookById(`book:${book.id}`)?.id, book.id);
  }

  // Literature column sits in Left Bay (x < 0), Tech column sits in Right Bay (x > 0)
  for (const b of litBooks) assert.ok(b.restX < 0, `literature book ${b.id} in left bay`);
  for (const b of techBooks) assert.ok(b.restX > 0, `tech book ${b.id} in right bay`);

  // Verify subtle embedded lid logo uses paper-flush decal material without dark protruding shield mesh
  const crestFace = studio.root.getObjectByName('studio-lid-crest-face');
  assert.equal(crestFace.material.depthWrite, false, 'embedded lid inlay sits paper-flush without z-fighting');
  assert.equal(crestFace.material.polygonOffset, true);
  assert.equal(studio.lidEmblemGroup.children.length, 1, 'no bulky protruding shield rim mesh');

  // Verify hover pull-out and click/select showcase animation on books
  const moonmath = studio.getBookById('moonmath-manual');
  const initialZ = moonmath.group.position.z;

  assert.equal(studio.update({ time: 0, dt: 0.05 }), false, 'ambient effects leave shadow casters at rest');
  studio.setHoveredItem('book:moonmath-manual');
  assert.equal(studio.update({ time: 0, dt: 0.05 }), true, 'book movement refreshes shadows');
  for (let i = 1; i < 20; i += 1) studio.update({ time: i * 0.02, dt: 0.05 });
  assert.equal(studio.update({ time: 0.5, dt: 0.05 }), false, 'a settled book no longer refreshes shadows');
  const hoveredZ = moonmath.group.position.z;
  assert.ok(hoveredZ > initialZ + 0.15, 'hovering a book slides it slightly forward from the row');

  studio.setSelectedBook('moonmath-manual');
  for (let i = 0; i < 30; i += 1) studio.update({ time: 0.5 + i * 0.02, dt: 0.05 });
  assert.equal(studio.getSelectedBookId(), 'moonmath-manual');
  assert.ok(moonmath.group.position.z > hoveredZ + 0.45, 'selecting a book pulls it clear of adjacent volumes');
  assert.ok(moonmath.group.rotation.y < -0.4, 'selecting a book angles +X front cover & +Z spine toward viewer');

  const bookcasePose = studio.getBookcaseFocusPose();
  const bookPose = studio.getBookFocusPose('moonmath-manual');
  assert.equal(bookcasePose.position.length, 3);
  assert.equal(bookPose.position.length, 3);

  studio.setSelectedBook(null);
  studio.setHoveredItem(null);
  studio.dispose();
});

test('configured book list determines shelf meshes, click targets and navigation', () => {
  const customStudio = createMacbookStudio({
    shadow: false,
    bookConfig: {
      books: [
        { id: 'xiao-wang-zi' },
        { id: 'su-lv-zhi-wang', publisher: 'Custom publisher', url: 'https://example.com/book' },
        { id: 'moonmath-manual' },
      ],
    },
  });
  const overridden = customStudio.getBookById('su-lv-zhi-wang');
  assert.equal(overridden.publisher, 'Custom publisher');
  assert.equal(overridden.url, 'https://example.com/book');
  const ids = ['xiao-wang-zi', 'su-lv-zhi-wang', 'moonmath-manual'];
  assert.deepEqual(customStudio.books.map(book => book.id), ids);
  assert.deepEqual(customStudio.interactiveItems.filter(item => item.id.startsWith('book:')).map(item => item.id), ids.map(id => `book:${id}`));
  assert.equal(customStudio.root.getObjectByName('studio-book-huo-zhe'), undefined);
  assert.ok(customStudio.books[0].restX < overridden.restX, 'left bay follows the configured order');
  customStudio.setSelectedBook(overridden.id);
  assert.equal(customStudio.getAdjacentBook(-1).id, 'xiao-wang-zi');
  assert.equal(customStudio.getAdjacentBook(1).id, 'moonmath-manual');
  customStudio.dispose();

  const emptyStudio = createMacbookStudio({ shadow: false, bookConfig: { books: [] } });
  assert.deepEqual(emptyStudio.books, []);
  assert.equal(emptyStudio.getAdjacentBook(), null);
  assert.ok(!emptyStudio.interactiveItems.some(item => item.id.startsWith('book:')));
  emptyStudio.dispose();
});

function computeSolidWorldBox(rootObj) {
  rootObj.updateWorldMatrix(true, true);
  const total = new Box3();
  const childBox = new Box3();
  rootObj.traverse(node => {
    if (!node.isMesh || !node.visible) return;
    if (
      node.name === 'studio-contact-shadow' ||
      node.name === 'studio-caustic-patch' ||
      node.name === 'studio-volumetric-beams'
    ) {
      return;
    }
    if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
    if (node.isInstancedMesh) {
      const instMat = new Matrix4();
      const worldMat = new Matrix4();
      for (let i = 0; i < node.count; i += 1) {
        node.getMatrixAt(i, instMat);
        worldMat.multiplyMatrices(node.matrixWorld, instMat);
        childBox.copy(node.geometry.boundingBox).applyMatrix4(worldMat);
        total.union(childBox);
      }
    } else {
      childBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
      total.union(childBox);
    }
  });
  return total;
}

test('3D Studio room, desk props, lounge furniture & 2-phase book pull-out pass strict world-space zero-collision & alpha cutout audit', () => {
  const studio = createMacbookStudio({ shadow: true });
  studio.setHingeProgress(1);
  studio.root.updateMatrixWorld(true);

  // 1. Atmospheric effects preserve CSS3D alpha=0 screen cutout (`ZeroFactor` / `OneFactor`)
  const beams = studio.root.getObjectByName('studio-volumetric-beams');
  const dust = studio.root.getObjectByName('studio-dust-motes');
  for (const fx of [beams.children[0], dust]) {
    assert.equal(fx.material.blending, CustomBlending, `${fx.name || 'fx'} uses CustomBlending`);
    assert.equal(fx.material.blendSrcAlpha, ZeroFactor, `${fx.name || 'fx'} writes zero source alpha`);
    assert.equal(fx.material.blendDstAlpha, OneFactor, `${fx.name || 'fx'} preserves destination cutout alpha`);
  }

  // 2. Room Furniture Envelope & Zero Inter-Zone Collision
  const bookcase = studio.root.getObjectByName('studio-bookshelf');
  const chair = studio.root.getObjectByName('studio-chair');
  const eastConsole = studio.root.getObjectByName('studio-east-credenza');
  const sofa = studio.root.getObjectByName('studio-sofa');
  assert.equal(studio.root.getObjectByName('studio-coffee-table'), undefined, 'small table behind the chair is removed');

  const bookcaseBox = computeSolidWorldBox(bookcase);
  const deskBox = computeSolidWorldBox(studio.deskGroup);
  const chairBox = computeSolidWorldBox(chair);
  const consoleBox = computeSolidWorldBox(eastConsole);
  const sofaBox = computeSolidWorldBox(sofa);

  assert.ok(bookcaseBox.min.z > -7.20, `bookcase minZ (${bookcaseBox.min.z.toFixed(2)}) stays inside North wall (-7.20)`);
  assert.ok(bookcaseBox.max.x < 16.00, `bookcase maxX (${bookcaseBox.max.x.toFixed(2)}) stays inside East wall (16.00)`);
  assert.ok(Math.abs(bookcaseBox.min.y - (-7.4)) < 0.05, 'bookcase sits flush on hardwood floor');
  assert.equal(bookcaseBox.intersectsBox(deskBox), false, 'bookcase does not collide with desk');
  assert.equal(bookcaseBox.intersectsBox(chairBox), false, 'bookcase does not collide with chair');
  assert.equal(bookcaseBox.intersectsBox(consoleBox), false, 'bookcase does not collide with East credenza');
  assert.equal(chairBox.intersectsBox(sofaBox), false, 'ergonomic chair does not collide with lounge sofa');
  assert.ok(sofaBox.min.z - chairBox.max.z > 2.0, 'open walkway between the desk chair and the sofa');

  // 3. Pairwise Zero-Collision across the curated Desktop-Surface Props (Laptop, Banker's Lamp, Rubik's Cube)
  const deskSurfaceNames = [
    'studio-laptop',
    'studio-lamp',
    'studio-rubiks-cube',
  ];
  const deskSurfaceBoxes = deskSurfaceNames.map(name => {
    const obj = studio.root.getObjectByName(name);
    assert.ok(obj, `found desktop prop ${name}`);
    return { name, box: computeSolidWorldBox(obj) };
  });

  for (let i = 0; i < deskSurfaceBoxes.length; i += 1) {
    for (let j = i + 1; j < deskSurfaceBoxes.length; j += 1) {
      const a = deskSurfaceBoxes[i];
      const b = deskSurfaceBoxes[j];
      assert.equal(
        a.box.intersectsBox(b.box),
        false,
        `desktop prop ${a.name} must not intersect ${b.name}`
      );
    }
  }

  // 5. Bookcase Books Zero-Collision (clutter removed) + 2-Phase Pull-Out Clearance + Turntable & Stepping
  assert.equal(studio.root.getObjectByName('studio-scholar-seal'), undefined, 'extra bookcase seal clutter is removed');
  const bookBoxes = studio.books.map(b => ({
    id: b.id,
    box: computeSolidWorldBox(b.group).expandByScalar(-0.002),
  }));
  for (let i = 0; i < bookBoxes.length; i += 1) {
    for (let j = i + 1; j < bookBoxes.length; j += 1) {
      assert.equal(
        bookBoxes[i].box.intersectsBox(bookBoxes[j].box),
        false,
        `shelf book ${bookBoxes[i].id} must not overlap ${bookBoxes[j].id}`
      );
    }
  }

  // Verify 2-phase pull-out clears immediate left & right neighbors at every animation frame
  const targetBook = studio.getBookById('applied-cryptography');
  const leftNeighbor = studio.getBookById('moonmath-manual');
  const rightNeighbor = studio.getBookById('intro-linear-algebra');
  studio.setSelectedBook('applied-cryptography');
  for (let frame = 0; frame < 36; frame += 1) {
    studio.update({ time: frame * 0.02, dt: 0.03 });
    const pulledBox = computeSolidWorldBox(targetBook.group).expandByScalar(-0.002);
    const leftBox = computeSolidWorldBox(leftNeighbor.group).expandByScalar(-0.002);
    const rightBox = computeSolidWorldBox(rightNeighbor.group).expandByScalar(-0.002);
    assert.equal(pulledBox.intersectsBox(leftBox), false, `frame ${frame}: pulled book clears left neighbor`);
    assert.equal(pulledBox.intersectsBox(rightBox), false, `frame ${frame}: pulled book clears right neighbor`);
  }

  // Verify 3D turntable inspect rotation & adjacent book cycling
  const baseYaw = targetBook.group.rotation.y;
  studio.rotateSelectedBook(-0.55, 0.22);
  for (let frame = 0; frame < 15; frame += 1) studio.update({ time: 1 + frame * 0.02, dt: 0.04 });
  assert.ok(targetBook.group.rotation.y < baseYaw - 0.3, 'dragging rotates selected 3D book to inspect front cover');
  assert.ok(targetBook.pivot.rotation.x > 0.08, 'vertical drag tilts selected 3D book around its center pivot');

  studio.resetSelectedBookInspect();
  for (let frame = 0; frame < 20; frame += 1) studio.update({ time: 2 + frame * 0.02, dt: 0.05 });
  assert.ok(Math.abs(targetBook.group.rotation.y - baseYaw) < 0.02, 'resetSelectedBookInspect restores showcase angle');

  assert.equal(studio.getAdjacentBook(1)?.id, 'intro-linear-algebra');
  assert.equal(studio.getAdjacentBook(-1)?.id, 'moonmath-manual');

  // Verify every book's focus camera pose stays comfortably within roomBounds
  for (const book of studio.books) {
    const pose = studio.getBookFocusPose(book.id);
    assert.ok(pose.position[0] > studio.roomBounds.minX && pose.position[0] < studio.roomBounds.maxX, `cam X in bounds for ${book.id}`);
    assert.ok(pose.position[2] > studio.roomBounds.minZ && pose.position[2] < studio.roomBounds.maxZ, `cam Z in bounds for ${book.id}`);
  }

  studio.dispose();
});

test('the ceiling light follows the room atmosphere independently of the desk lamp', () => {
  const studio = createMacbookStudio({ shadow: false });
  const pendant = studio.root.getObjectByName('studio-ceiling-pendant');
  const direct = pendant.getObjectByName('studio-ceiling-downlight');
  const spill = pendant.getObjectByName('studio-ceiling-spill');
  const bulb = pendant.getObjectByName('studio-ceiling-pendant-bulb');
  const shade = pendant.getObjectByName('studio-ceiling-pendant-shade');

  assert.ok(direct.target.position.y < direct.position.y, 'the main beam points below the shade');
  assert.ok(direct.position.distanceTo(bulb.position) < 1, 'light stays at the fixture opening');
  assert.equal(direct.decay, 2);
  assert.equal(spill.decay, 2);

  studio.setAtmosphere({ evening: true, lampOn: false });
  assert.ok(direct.intensity > spill.intensity && spill.intensity > 0);
  assert.ok(bulb.material.emissiveIntensity > shade.material.emissiveIntensity);
  assert.ok(shade.material.emissiveIntensity > 0);

  studio.setAtmosphere({ evening: false, lampOn: true });
  assert.equal(direct.intensity, 0);
  assert.equal(spill.intensity, 0);
  assert.equal(bulb.material.emissiveIntensity, 0);
  assert.equal(shade.material.emissiveIntensity, 0);
  studio.dispose();
});

test('the west window opens onto a camera-aware photo and keeps the glass as the zoom target', () => {
  const studio = createMacbookStudio({ shadow: false });
  const window = studio.root.getObjectByName('studio-window');
  const westWall = studio.root.getObjectByName('studio-west-wall');
  const vista = studio.root.getObjectByName('studio-window-vista');
  const glass = studio.root.getObjectByName('studio-window-glass');
  studio.root.updateMatrixWorld(true);

  // A straight sight line through the pane misses the wall; the same line
  // just beyond the frame still intersects the wall.
  const outward = new Vector3(0, 0, -1).transformDirection(window.matrixWorld);
  const throughWindow = new Raycaster(window.localToWorld(new Vector3(0, 0, 3)), outward);
  const besideWindow = new Raycaster(window.localToWorld(new Vector3(7, 0, 3)), outward);
  assert.equal(throughWindow.intersectObject(westWall).length, 0);
  assert.ok(besideWindow.intersectObject(westWall).length > 0);
  assert.equal(vista.material.side, BackSide);
  assert.ok(vista.geometry.parameters.radius > 40);
  const shader = {
    vertexShader: '#include <common>\n#include <begin_vertex>',
    fragmentShader: '#include <common>\n#include <map_fragment>',
    uniforms: {},
  };
  vista.material.onBeforeCompile(shader);
  const sampledEye = shader.uniforms.studioVistaEye.value;
  assert.match(shader.fragmentShader, /projectVista\(sightline, depth\)/);

  const camera = new PerspectiveCamera();
  function viewAt(x, y, z) {
    camera.position.copy(window.localToWorld(new Vector3(x, y, z)));
    camera.updateMatrixWorld();
    vista.onBeforeRender(null, null, camera);
    assert.ok(sampledEye.distanceTo(new Vector3(x, y, z)) < 1e-9);
    glass.onBeforeRender(null, null, camera);
    return glass.material.opacity;
  }

  const headOnGlassOpacity = viewAt(0, 0, 12);
  assert.ok(viewAt(14, 3, 12) > headOnGlassOpacity);
  assert.equal(throughWindow.intersectObject(vista).length, 0, 'the panorama does not intercept window clicks');

  studio.setAtmosphere({ evening: true });
  assert.ok(Math.abs(viewAt(0, 0, 12) - 0.08) < 1e-9);
  studio.dispose();
});

test('Ergonomic mesh chair, bouclé sofa with sewn pillows, airy voile curtains (double-click draw) and grainy particle atmosphere', () => {
  const studio = createMacbookStudio({ shadow: true });

  // 1. Premium ergonomic chair parts
  for (const name of [
    'studio-chair',
    'studio-chair-seat',
    'studio-chair-spine',
    'studio-chair-back-frame',
    'studio-chair-mesh-back',
    'studio-chair-lumbar',
    'studio-chair-base',
    'studio-chair-mechanism',
    'studio-chair-tension-knob',
    'studio-chair-seat-frame',
    'studio-chair-yoke',
  ]) {
    assert.ok(studio.root.getObjectByName(name), `ergonomic chair part ${name} exists`);
  }
  let armPads = 0;
  let armPosts = 0;
  studio.chairGroup.traverse(o => {
    if (o.name === 'studio-chair-arm-pad') armPads += 1;
    if (o.name === 'studio-chair-arm-post') armPosts += 1;
  });
  assert.equal(armPads, 2, 'two adjustable arm pads');
  assert.equal(armPosts, 2, 'two arm posts');
  // Reference proportions (Aeron-class size B): ~72 cm wide, ~100 cm tall
  const chairSize = computeSolidWorldBox(studio.chairGroup).getSize(new Vector3());
  assert.ok(chairSize.y > 9.6 && chairSize.y < 10.8, `chair height ${chairSize.y.toFixed(2)} ≈ 1 m`);
  assert.ok(Math.max(chairSize.x, chairSize.z) < 8.2, 'chair footprint stays realistic');
  const chairBox = computeSolidWorldBox(studio.chairGroup);
  assert.equal(studio.chairGroup.position.x, 0, 'chair is centered behind the desk');
  assert.equal(studio.chairGroup.rotation.y, Math.PI, 'chair faces the desk squarely');
  const deskBox = computeSolidWorldBox(studio.deskGroup);
  assert.equal(chairBox.intersectsBox(deskBox), false, 'chair stays clear of the desk');
  assert.ok(Math.abs(chairBox.min.y - (-7.4)) < 0.1, 'chair casters rest on the rug/floor');

  // 2. Sofa pillows + knit throw, window pitcher removed
  let pillows = 0;
  studio.root.traverse(o => { if (o.name === 'studio-throw-pillow') pillows += 1; });
  assert.equal(pillows, 4, 'sofa carries four sewn throw pillows');
  assert.ok(studio.root.getObjectByName('studio-knit-throw'), 'draped knit throw exists');

  // 3. Grainy particle atmosphere: window light-shaft dust + ambient specks
  const windowDust = studio.root.getObjectByName('studio-window-dust');
  const ambientDust = studio.root.getObjectByName('studio-ambient-dust');
  assert.ok(windowDust && windowDust.geometry.attributes.position.count >= 300);
  assert.ok(ambientDust && ambientDust.geometry.attributes.position.count >= 200);

  // 4. Curtains: registered for interaction, draw closed smoothly, dim the sunlight, and reopen
  const itemIds = studio.interactiveItems.map(i => i.id);
  assert.ok(itemIds.includes('curtain'), 'curtains are interactive');
  assert.equal(studio.curtainPanels.length, 2);
  const panel = studio.curtainPanels[1];
  panel.mesh.geometry.computeBoundingBox();
  const openMinX = panel.mesh.geometry.boundingBox.min.x;
  assert.equal(studio.getCurtainClosure(), 0);
  assert.equal(studio.getSunlightFactor(), 1);

  studio.setAtmosphere({ evening: false });
  assert.equal(studio.interact('curtain'), true);
  for (let i = 0; i < 30; i += 1) studio.update({ time: i * 0.05, dt: 0.05 });
  assert.ok(studio.getCurtainClosure() > 0.4 && studio.getCurtainClosure() < 1, 'curtains glide closed over time');
  for (let i = 0; i < 80; i += 1) studio.update({ time: 2 + i * 0.05, dt: 0.05 });
  assert.equal(studio.getCurtainClosure(), 1);
  assert.ok(studio.getSunlightFactor() < 0.35, 'drawn curtains filter the daylight');
  panel.mesh.geometry.computeBoundingBox();
  assert.ok(panel.mesh.geometry.boundingBox.min.x < openMinX - 4, 'panel spans across the glass when closed');

  studio.toggleCurtains();
  studio.update({ time: 9, dt: 0 });
  assert.equal(studio.getCurtainClosure(), 0, 'curtains reopen');

  studio.dispose();
});

test('Hands-on Rubik mode: close-up pose, drag-to-turn slices, view-relative notation, undo, scramble & solve', () => {
  const studio = createMacbookStudio({ shadow: false });
  studio.root.updateMatrixWorld(true);

  const pose = studio.getRubiksFocusPose();
  const center = new Vector3().fromArray(pose.target);
  const dist = new Vector3().fromArray(pose.position).distanceTo(center);
  assert.ok(dist > 1.2 && dist < 2.4, `close-up camera distance ${dist.toFixed(2)} frames the cube`);

  studio.rubiksReset();
  assert.equal(studio.isRubiksSolved(), true, 'reset restores a solved cube');
  assert.equal(studio.getRubiksMoveCount(), 0);

  // Drag across the top face toward world +X: turns a vertical slice, not the top layer
  const cube = studio.root.getObjectByName('studio-rubiks-cube');
  const assembly = cube.getObjectByName('studio-rubiks-spinner').children[0];
  assembly.updateWorldMatrix(true, false);
  const startLocal = new Vector3(0.186, 0.29, 0.186);
  const start = startLocal.clone().applyMatrix4(assembly.matrixWorld);
  const normal = studio.rubiksFaceNormalWorldAt(start, new Vector3());
  assert.ok(normal.y > 0.99, 'top face normal points up');
  const endLocal = new Vector3(0.186, 0.29, -0.15);
  const end = endLocal.clone().applyMatrix4(assembly.matrixWorld);
  assert.equal(studio.rubiksTwistFromDrag(start, end, null), true, 'dragging a sticker turns its slice');
  studio.update({ time: 1, dt: 0 });
  assert.equal(studio.isRubiksSolved(), false);
  assert.equal(studio.getRubiksMoveCount(), 1);

  // Undo returns to solved
  assert.equal(studio.rubiksUndo(), true);
  studio.update({ time: 1.1, dt: 0 });
  assert.equal(studio.isRubiksSolved(), true, 'undo reverts the drag turn');

  // View-relative notation: R then R' cancels; four R turns return to solved
  for (let i = 0; i < 4; i += 1) studio.rubiksTwistNotation('R', false, null);
  studio.update({ time: 2, dt: 0 });
  assert.equal(studio.isRubiksSolved(), true, 'R4 = identity');
  studio.rubiksTwistNotation('U', false, null);
  studio.rubiksTwistNotation('U', true, null);
  studio.update({ time: 2.1, dt: 0 });
  assert.equal(studio.isRubiksSolved(), true, "U U' = identity");

  // Scramble then solve
  assert.equal(studio.rubiksScramble(18), true);
  studio.update({ time: 3, dt: 0 });
  assert.equal(studio.isRubiksSolved(), false, 'scramble mixes the cube');
  const cells = new Set(studio.getRubiksCubieGrids().map(c => c.join(',')));
  assert.equal(cells.size, 26);
  studio.rubiksReset();
  assert.equal(studio.isRubiksSolved(), true);

  studio.dispose();
});

test('Animated Rubik solve: inverse playback with cancellation, progress, turntable showcase & celebration', () => {
  const studio = createMacbookStudio({ shadow: false });
  // Initial decorative scramble is solvable by animated playback
  assert.equal(studio.isRubiksSolved(), false);
  assert.equal(studio.rubiksSolve(), true);
  const p0 = studio.getRubiksSolveProgress();
  assert.equal(p0.solving, true);
  assert.ok(p0.total >= 4 && p0.total <= 12, `plan length ${p0.total}`);
  assert.equal(studio.rubiksTwistNotation('R', false, null), false, 'input locked while solving');

  const spinner = studio.root.getObjectByName('studio-rubiks-spinner');
  let frames = 0;
  let sawSparkles = false;
  while ((studio.isRubiksTwisting() || studio.getRubiksSolveProgress().solving) && frames < 2000) {
    studio.update({ time: frames / 60, dt: 1 / 60 });
    if (studio.getRubiksSolveProgress().solving && frames === 20) {
      assert.ok(spinner.rotation.y > 0.1, 'turntable showcases the cube while solving');
      assert.ok(studio.getRubiksSolveProgress().done >= 1, 'progress advances');
    }
    if (studio.root.getObjectByName('studio-rubiks-sparkles').visible) sawSparkles = true;
    frames += 1;
  }
  assert.ok(frames < 2000, 'solve animation finishes');
  assert.equal(studio.isRubiksSolved(), true, 'cube ends solved');
  assert.equal(sawSparkles, true, 'celebration sparkles play');
  assert.ok(Math.abs(spinner.rotation.y) < 1e-9, 'turntable eases back home');

  // Scramble + user turns + redundant R R' → solver cancels and still solves
  studio.rubiksScramble(16);
  studio.update({ time: 50, dt: 0 });
  studio.rubiksTwistNotation('R', false, null);
  studio.rubiksTwistNotation('R', true, null);
  studio.rubiksTwistNotation('U', false, null);
  studio.update({ time: 51, dt: 0 });
  assert.equal(studio.rubiksSolve(), true);
  assert.ok(studio.getRubiksSolveProgress().total <= 17, "R R' cancelled in the plan");
  studio.update({ time: 52, dt: 0 });
  studio.update({ time: 53, dt: 0 });
  assert.equal(studio.isRubiksSolved(), true);
  studio.dispose();
});
