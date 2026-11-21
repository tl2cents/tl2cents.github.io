/* Acceptance checks against the actual built desktop, using its real WebGL engine.
   Set PLAYWRIGHT_MODULE for a bundled runtime. ffmpeg records optional video;
   PIXI_RECORD_VIDEO=0 skips recording and PIXI_VIDEO_ONLY=1 records only. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const { execFileSync } = require("node:child_process");
const runtime = process.env.PLAYWRIGHT_MODULE || "playwright";
const { chromium } = require(runtime);
const { canAppend, slope } = require("../assets/js/lock-pattern.js");
const { redesigned, source, fullArtURL: atlasURL, thumbnailURL, retiredURL } = require("./wallpaper-catalog.cjs");
const base = (process.env.PIXI_TEST_URL || "http://127.0.0.1:4003/retro/desktop/").replace(/\/?$/, "/");
const output = process.env.PIXI_TEST_OUTPUT || "/private/tmp/tanglee-pixi-study-acceptance";
const engineURL = /\/assets\/js\/pixi-study\.bundle\.mjs(?:\?|$)/;
fs.mkdirSync(output, { recursive: true });
const report = { url: base, checks: [], frames: [], layouts: [], expectedFailures: [], engine: null, video: null };

function winningPath(prefix = [], slopes = new Set()) {
  if (prefix.length === 9) return prefix;
  for (let point = 1; point <= 9; point++) {
    if (!canAppend(prefix, point).allowed) continue;
    const direction = prefix.length ? slope(prefix.at(-1), point) : null;
    if (direction && slopes.has(direction)) continue;
    const next = winningPath([...prefix, point], direction ? new Set([...slopes, direction]) : slopes);
    if (next) return next;
  }
}
const solution = winningPath();
const status = page => page.evaluate(() => TangPixiStudy.getStatus());
const waitRunning = page => page.waitForFunction(() => TangPixiStudy.getStatus().phase === "running" && TangPixiStudy.getStatus().active, null, { timeout: 25000 });
const waitInactive = page => page.waitForFunction(() => !TangPixiStudy.getStatus().active && TangPixiStudy.getStatus().phase !== "loading", null, { timeout: 10000 });
const readyArt = page => page.waitForFunction(() => TangSceneAtlas.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning, null, { timeout: 15000 });
const unlock = page => page.evaluate(points => TangDesktopLock.submitPattern(points), solution);
async function undisclosed(page) {
  assert.equal(await page.locator('#pixi-study-controls, .study-controls-hint, [data-study-action], #pixi-study-enabled, #pixi-study-status, #pixi-study-retry, script[src*="pixi-study-controls.js"]').count(), 0, "the scene must not advertise or expose animation controls");
  assert.doesNotMatch(await page.locator("#window-world").textContent(), /Interactive study|Animate wallpaper|Move the pointer|Desk lamp|Water ripple|A breeze|Retry animation|书房动效|启用动态壁纸|轻触台灯|水面涟漪|一阵微风|重试动效/);
}
async function openPicker(page) {
  await page.evaluate(() => TangDesktop.openWindow("world", null, false));
  await page.locator("#window-world").waitFor({ state: "visible" });
  await undisclosed(page);
}
async function closePicker(page) { await page.evaluate(() => TangDesktop.closeWindow("world")); }
async function difference(page, before, after, threshold = 2) {
  // Decode the actual screenshots through the browser, avoiding another image
  // package dependency. These detached canvases never replace the renderer.
  return page.evaluate(async ({ first, second, threshold }) => {
    const decode = async encoded => {
      const data = Uint8Array.from(atob(encoded), value => value.charCodeAt(0));
      const bitmap = await createImageBitmap(new Blob([data], { type: "image/png" }));
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(bitmap, 0, 0); bitmap.close();
      return context.getImageData(0, 0, canvas.width, canvas.height);
    };
    const [a, b] = await Promise.all([decode(first), decode(second)]);
    if (a.width !== b.width || a.height !== b.height) throw new Error("Screenshot dimensions differ");
    let changed = 0, totalDelta = 0;
    for (let i = 0; i < a.data.length; i += 4) {
      const delta = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
      if (delta > threshold) changed++;
      totalDelta += delta;
    }
    return { changedPixels: changed, pixels: a.width * a.height, meanMaxChannelDelta: totalDelta / (a.width * a.height) };
  }, { first: before.toString("base64"), second: after.toString("base64"), threshold });
}
async function gpuInfo(page) {
  return page.locator(".pixi-study-canvas").evaluate(canvas => {
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return null;
    const extension = gl.getExtension("WEBGL_debug_renderer_info");
    return { version: gl.getParameter(gl.VERSION), renderer: extension ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER), width: canvas.width, height: canvas.height, contextLost: gl.isContextLost() };
  });
}
async function nativeVisible(page) {
  assert.equal(await page.locator(".scene-art-image").last().evaluate(image => image.complete && image.naturalWidth > 0 && getComputedStyle(image).visibility !== "hidden" && Number(getComputedStyle(image).opacity) > 0), true);
}
async function freezeOrNative(page, label) {
  await waitInactive(page);
  const canvas = page.locator(".pixi-study-canvas");
  if (!(await canvas.count()) || !(await canvas.isVisible())) await nativeVisible(page);
  else {
    const before = await canvas.screenshot();
    await page.waitForTimeout(450);
    const after = await canvas.screenshot();
    const delta = await difference(page, before, after);
    assert.equal(delta.changedPixels, 0, label + " must freeze the visible canvas");
  }
  report.checks.push(label);
}
async function geometry(page, label) {
  const value = await page.evaluate(() => {
    const scene = document.getElementById("world-scene").getBoundingClientRect();
    const canvas = document.querySelector(".pixi-study-canvas").getBoundingClientRect();
    const image = document.querySelector(".scene-art-image"), style = getComputedStyle(image);
    return { scene: { x: scene.x, y: scene.y, width: scene.width, height: scene.height }, canvas: { x: canvas.x, y: canvas.y, width: canvas.width, height: canvas.height }, image: { source: image.currentSrc, position: style.objectPosition, naturalWidth: image.naturalWidth, naturalHeight: image.naturalHeight }, overflow: document.documentElement.scrollWidth > innerWidth };
  });
  for (const key of ["x", "y", "width", "height"]) assert.ok(Math.abs(value.canvas[key] - value.scene[key]) <= 1, label + " canvas covers scene " + key);
  assert.equal(value.overflow, false, label + " has no document overflow");
  assert.equal(await page.locator(".pixi-study-canvas").count(), 1);
  return value;
}
async function projectSourcePoint(page, x, y) {
  return page.locator(".scene-art-image").last().evaluate((image, point) => {
    const rect = image.getBoundingClientRect(), position = getComputedStyle(image).objectPosition.split(" ").map(parseFloat);
    const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
    return { x: rect.x + (rect.width - width) * position[0] / 100 + point.x * width, y: rect.y + (rect.height - height) * position[1] / 100 + point.y * height };
  }, { x, y });
}
async function boot(browser, options = {}) {
  const context = await browser.newContext({
    viewport: options.viewport || { width: 1280, height: 900 },
    colorScheme: options.theme || "light", reducedMotion: options.reduced || "no-preference", hasTouch: Boolean(options.touch)
  });
  await context.addInitScript(({ unlocked, era, noWebGL, savedOff }) => {
    if (unlocked) sessionStorage.setItem("tang-desktop-unlocked-v1", "1");
    if (era) localStorage.setItem("tang-wallpaper-v1", era);
    if (savedOff) localStorage.setItem("tang-pixi-study-v1", "off");
    if (noWebGL) {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (["webgl", "webgl2", "experimental-webgl"].includes(type)) return null;
        return original.call(this, type, ...args);
      };
    }
  }, { unlocked: options.unlocked || false, era: options.era || null, noWebGL: Boolean(options.noWebGL), savedOff: Boolean(options.savedOff) });
  const page = await context.newPage(), requests = [], errors = [], failedRequests = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => failedRequests.push({ url: request.url(), reason: request.failure()?.errorText }));
  if (options.route) await page.route("**/assets/js/pixi-study.bundle.mjs*", options.route);
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.TangPixiStudy && window.TangDesktopLock && window.TangSceneAtlas);
  await readyArt(page);
  await undisclosed(page);
  return { context, page, requests, errors, failedRequests };
}
function clean(state, label, permittedFailure = null) {
  assert.deepEqual(state.errors, [], label + " page errors");
  assert.deepEqual(state.requests.filter(url => retiredURL.test(url)), [], label + " never loads retired wallpaper resources");
  assert.deepEqual(state.requests.filter(url => /\/pixi-study-controls\.js(?:\?|$)/.test(url)), [], label + " never fetches the removed controls controller");
  const unexpected = state.failedRequests.filter(item => !permittedFailure?.test(item.url));
  assert.deepEqual(unexpected, [], label + " failed requests");
}

async function defaultCloudsLifecycle(browser) {
  const state = await boot(browser), { page, requests, context } = state;
  try {
    assert.equal(await page.evaluate(() => localStorage.getItem("tang-wallpaper-v1")), null, "a fresh visit is not a saved wallpaper choice");
    assert.equal(await page.evaluate(() => TangWorld.getState().era), "clouds");
    assert.equal(await page.evaluate(() => TangSceneBootstrap.era), "clouds");
    assert.equal(await page.evaluate(() => document.querySelector(".scene-art-image") === TangSceneBootstrap.image), true);
    assert.deepEqual(requests.filter(url => atlasURL.test(url)).map(url => new URL(url).pathname), [source("clouds")]);
    assert.equal(requests.filter(url => engineURL.test(url)).length, 0);
    assert.equal(await unlock(page), true);
    await waitInactive(page);
    assert.equal(requests.filter(url => engineURL.test(url)).length, 0, "unlocking the default clouds wallpaper must not load Pixi");
    assert.equal(await page.locator(".pixi-study-canvas").count(), 0);
    await page.evaluate(() => TangWorld.select("present"));
    await readyArt(page); await waitRunning(page);
    assert.equal(requests.filter(url => engineURL.test(url)).length, 1, "explicit sunny selection loads the engine once");
    assert.equal(await page.evaluate(() => localStorage.getItem("tang-wallpaper-v1")), "present");
    const point = await projectSourcePoint(page, .72, .52), before = (await status(page)).lampOn;
    await page.mouse.click(point.x, point.y);
    await page.waitForFunction(previous => TangPixiStudy.getStatus().lampOn !== previous, before);
    await page.evaluate(() => TangWorld.recover());
    await readyArt(page); await waitInactive(page);
    assert.equal(await page.evaluate(() => TangWorld.getState().era), "clouds");
    assert.equal(await page.locator(".pixi-study-canvas").count(), 0);
    clean(state, "fresh clouds and explicit sunny selection");
    report.checks.push("fresh clouds paints one image without Pixi before or after unlock", "explicit sunny selection enables hidden lamp interaction", "recover returns to static clouds");
  } finally { await context.close(); }
}

async function mainLifecycle(browser) {
  const state = await boot(browser, { era: "present" }), { page, context, requests } = state;
  try {
    await page.waitForTimeout(400);
    assert.equal(await page.evaluate(() => TangDesktopLock.isLocked()), true);
    assert.equal(requests.filter(url => engineURL.test(url)).length, 0, "fresh locked visit must not fetch engine");
    assert.equal(await page.locator(".pixi-study-canvas").count(), 0);
    await page.evaluate(() => { window.acceptanceInitialImage = TangSceneBootstrap.image; });
    assert.equal(await unlock(page), true);
    await waitRunning(page);
    assert.equal(requests.filter(url => engineURL.test(url)).length, 1);
    assert.equal(requests.filter(url => atlasURL.test(url)).length, 1, "unlock must reuse the one initial atlas image");
    assert.equal(requests.filter(url => thumbnailURL.test(url)).length, 0, "unlock must not trigger the hidden gallery");
    assert.match(await page.locator(".scene-art-image").getAttribute("src"), atlasURL, "the renderer must use full artwork, never a thumbnail");
    assert.equal(await page.evaluate(() => document.querySelector(".scene-art-image") === acceptanceInitialImage), true);
    report.engine = await gpuInfo(page);
    assert.ok(report.engine && !report.engine.contextLost, "must execute real WebGL, not a mocked renderer");
    assert.equal(await page.locator("#world-scene").getAttribute("data-pixi-study"), "running");
    assert.equal(await page.locator(".scene-ambience").evaluate(el => {
      const style = getComputedStyle(el);
      return !el.children.length || style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0;
    }), true, "original CSS ambience must not animate over Pixi");
    const canvas = page.locator(".pixi-study-canvas");
    const first = await canvas.screenshot({ path: path.join(output, "running-a.png") });
    await page.waitForTimeout(1100);
    const second = await canvas.screenshot({ path: path.join(output, "running-b.png") });
    const delta = await difference(page, first, second);
    assert.ok(delta.changedPixels > 50, "real GPU frames must visibly change: " + JSON.stringify(delta));
    report.frames.push({ mode: "actual WebGL animation", ...delta });
    report.checks.push("locked lazy load", "one initial atlas image reused", "actual animated WebGL frames");

    const lampPoint = await projectSourcePoint(page, .72, .52);
    const beforeLamp = (await status(page)).lampOn;
    await page.mouse.click(lampPoint.x, lampPoint.y);
    await page.waitForFunction(previous => TangPixiStudy.getStatus().lampOn !== previous, beforeLamp);
    await page.evaluate(() => TangDesktop.openWindow("workbench", null, false));
    assert.equal(await page.evaluate(point => Boolean(document.elementFromPoint(point.x, point.y)?.closest("[data-window]")), lampPoint), true, "test window covers the lamp");
    const coveredLamp = (await status(page)).lampOn;
    await page.mouse.click(lampPoint.x, lampPoint.y);
    await page.waitForTimeout(120);
    assert.equal((await status(page)).lampOn, coveredLamp, "window input must not reach wallpaper");
    await page.evaluate(() => TangDesktop.closeWindow("workbench"));
    report.checks.push("lamp direct pointer input", "no pointer interaction through app window");

    await openPicker(page);
    for (const language of ["zh", "en"]) {
      await page.evaluate(language => TangWorld.setLanguage(language), language);
      await undisclosed(page);
    }
    await closePicker(page);
    await waitRunning(page);
    report.checks.push("no animation panel, hints or effect buttons in either language");

    // The retained preference API is a technical fixture control. It has no UI.
    await page.evaluate(() => TangPixiStudy.setEnabled(false));
    await freezeOrNative(page, "retained disabled preference stops rendering");
    const still = await page.locator("#world-scene").screenshot({ path: path.join(output, "original-still.png") });
    const alignment = await difference(page, first, still, 16);
    assert.ok(alignment.changedPixels / alignment.pixels < .3 && alignment.meanMaxChannelDelta < 12, "desktop canvas retains the original image composition: " + JSON.stringify(alignment));
    report.frames.push({ mode: "desktop original-image alignment", ...alignment });
    await page.evaluate(() => TangPixiStudy.setEnabled(true));
    await waitRunning(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await freezeOrNative(page, "OS reduced motion stops rendering");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await waitRunning(page);
    // Headless Chrome keeps tabs visible. This injects only the platform
    // visibility signal; the WebGL renderer and ticker remain the real code.
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
      Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await freezeOrNative(page, "injected hidden-document signal stops rendering");
    await page.evaluate(() => {
      delete document.hidden; delete document.visibilityState;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await waitRunning(page);
    await page.evaluate(() => TangDesktopLock.relock());
    await freezeOrNative(page, "relock stops rendering");
    assert.equal(await page.evaluate(() => TangPixiStudy.interact("lamp")), false);
    assert.equal(await unlock(page), true);
    await waitRunning(page);
    await geometry(page, "unlock after same-viewport lock-height change");

    for (const id of ["republic", "tang", "mingqing", "ice", "chaos", "future", "clouds"]) {
      await page.evaluate(id => TangWorld.select(id), id);
      await readyArt(page); await waitInactive(page);
      assert.equal(await page.locator(".pixi-study-canvas").count(), 0, id + " releases the sunny canvas");
      assert.equal(await page.evaluate(() => TangPixiStudy.interact("lamp")), false, id + " has no sunny interaction");
      await undisclosed(page);
      if (redesigned.includes(id)) {
        assert.equal(await page.locator(".scene-ambience i").count(), 0, id + " has no generated particles");
        assert.equal(await page.locator(".scene-art-image").evaluate(image => getComputedStyle(image).imageRendering), "auto", id + " uses smooth image rendering");
        const first = await page.locator("#world-scene").screenshot();
        await page.waitForTimeout(350);
        const second = await page.locator("#world-scene").screenshot();
        assert.equal((await difference(page, first, second)).changedPixels, 0, id + " is static after switching from the sunny scene");
      }
    }
    const cloudsBefore = await page.locator("#world-scene").screenshot();
    await page.waitForTimeout(450);
    const cloudsAfter = await page.locator("#world-scene").screenshot();
    assert.equal((await difference(page, cloudsBefore, cloudsAfter)).changedPixels, 0, "clouds stays static after its transition");
    await page.evaluate(() => TangWorld.select("present"));
    await readyArt(page); await waitRunning(page);
    report.checks.push("all seven other scenes release the sunny renderer", "all five redesigned scenes remain static without pixels or particles", "clouds remains static", "sunny renderer returns after crossfade");

    await page.evaluate(() => {
      window.acceptanceMaxCanvas = document.querySelectorAll(".pixi-study-canvas").length;
      window.acceptanceCanvasObserver = new MutationObserver(() => {
        acceptanceMaxCanvas = Math.max(acceptanceMaxCanvas, document.querySelectorAll(".pixi-study-canvas").length);
      });
      acceptanceCanvasObserver.observe(document.getElementById("desktop"), { childList: true, subtree: true });
      TangWorld.select("tang"); TangWorld.select("present"); TangWorld.select("ice"); TangWorld.select("present");
    });
    await readyArt(page); await waitRunning(page);
    assert.ok(await page.evaluate(() => acceptanceMaxCanvas <= 1), "rapid scene changes never attach multiple canvases");
    await page.evaluate(() => { acceptanceCanvasObserver.disconnect(); });
    report.checks.push("rapid scene changes keep at most one canvas");
    for (const [width, height] of [[1280, 900], [390, 844], [320, 568], [844, 390]]) {
      await page.setViewportSize({ width, height }); await readyArt(page); await waitRunning(page);
      for (const theme of ["light", "dark"]) {
        await page.locator("#start-button").click();
        await page.locator('[data-theme-choice="' + theme + '"]').click();
        await page.keyboard.press("Escape");
        const bounds = await geometry(page, width + "/" + theme);
        const available = (await status(page)).availableActions;
        if (available.includes("water")) {
          const a = await projectSourcePoint(page, .245, .359), b = await projectSourcePoint(page, .55, .463);
          const visibleWidth = Math.min(b.x, bounds.scene.x + bounds.scene.width) - Math.max(a.x, bounds.scene.x);
          const visibleHeight = Math.min(b.y, bounds.scene.y + bounds.scene.height) - Math.max(a.y, bounds.scene.y);
          assert.ok(visibleWidth > 0 && visibleHeight > 0, "water action is not offered outside the native visible crop");
        }
        await openPicker(page);
        await closePicker(page);
        report.layouts.push({ viewport: [width, height], theme, availableActions: available, ...bounds });
        if (theme === "light") {
          const animated = await page.locator(".pixi-study-canvas").screenshot();
          await page.evaluate(() => TangPixiStudy.setEnabled(false));
          await waitInactive(page); await nativeVisible(page);
          const original = await page.locator("#world-scene").screenshot();
          const crop = await difference(page, animated, original, 16);
          assert.ok(crop.changedPixels / crop.pixels < .3 && crop.meanMaxChannelDelta < 12, width + " canvas crop matches native cover image: " + JSON.stringify(crop));
          report.frames.push({ mode: width + " native cover alignment", ...crop });
          await page.evaluate(() => TangPixiStudy.setEnabled(true));
          await waitRunning(page);
        }
      }
      await page.screenshot({ path: path.join(output, "scene-" + width + ".png") });
    }
    clean(state, "main lifecycle");
  } finally { await context.close(); }
}

async function coldGatesAndRace(browser) {
  for (const options of [{ unlocked: true, era: "ice" }, { unlocked: true, era: "clouds" }, { unlocked: true, era: "present", reduced: "reduce" }, { unlocked: true, era: "present", savedOff: true }]) {
    const state = await boot(browser, options);
    try {
      await pageDelay(state.page, 300);
      assert.equal(state.requests.filter(url => engineURL.test(url)).length, 0, "other scene, reduced motion or saved-off preference must not fetch engine");
      assert.equal(await state.page.locator(".pixi-study-canvas").count(), 0);
      if (options.savedOff) {
        assert.equal((await status(state.page)).enabled, false);
        assert.equal(await state.page.evaluate(() => localStorage.getItem("tang-pixi-study-v1")), "off");
        await nativeVisible(state.page);
      }
      clean(state, "cold gate");
    } finally { await state.context.close(); }
  }
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const state = await boot(browser, { unlocked: true, era: "present", route: async route => { await gate; await route.continue(); } });
  try {
    await state.page.waitForFunction(() => TangPixiStudy.getStatus().phase === "loading");
    await state.page.evaluate(() => { TangWorld.select("ice"); TangDesktopLock.relock(); });
    release();
    await readyArt(state.page); await state.page.waitForTimeout(350);
    assert.equal((await status(state.page)).active, false);
    assert.equal(await state.page.locator(".pixi-study-canvas").count(), 0, "late import must not attach canvas behind lock/another scene");
    assert.equal(await unlock(state.page), true);
    await state.page.evaluate(() => TangWorld.select("present"));
    await readyArt(state.page); await waitRunning(state.page);
    assert.equal(await state.page.locator(".pixi-study-canvas").count(), 1);
    clean(state, "delayed import cancellation");
  } finally { release(); await state.context.close(); }
  report.checks.push("other-scene and reduced-motion visits do not load engine", "saved-off preference is honored without exposing a switch", "switch-away and relock during delayed import cannot resurrect renderer");
}
async function pageDelay(page, ms) { await page.waitForTimeout(ms); }

async function directTouch(browser) {
  const state = await boot(browser, { unlocked: true, era: "present", viewport: { width: 390, height: 844 }, touch: true });
  try {
    const { page } = state;
    await waitRunning(page);
    const point = await projectSourcePoint(page, .72, .52), before = (await status(page)).lampOn;
    await page.touchscreen.tap(point.x, point.y);
    await page.waitForFunction(previous => TangPixiStudy.getStatus().lampOn !== previous, before);
    await openPicker(page);
    await closePicker(page);
    const next = (await status(page)).lampOn;
    await page.touchscreen.tap(point.x, point.y);
    await page.waitForFunction(previous => TangPixiStudy.getStatus().lampOn !== previous, next);
    assert.equal(await page.locator("#window-world").isVisible(), false);
    await undisclosed(page);
    clean(state, "direct mobile touch");
    report.checks.push("direct mobile lamp taps work without controls or hints");
  } finally { await state.context.close(); }
}

async function recoverFailures(browser) {
  let blocked = true, imports = 0;
  const state = await boot(browser, { unlocked: true, era: "present", route: route => { imports++; return blocked ? route.abort("failed") : route.continue(); } });
  const { page, context } = state;
  try {
    await page.waitForFunction(() => TangPixiStudy.getStatus().phase === "fallback");
    await nativeVisible(page);
    assert.equal(imports, 1);
    await page.waitForTimeout(350);
    assert.equal(imports, 1, "failed import has no automatic retry loop");
    blocked = false;
    await undisclosed(page);
    assert.equal(await page.evaluate(() => TangPixiStudy.retry()), true);
    await waitRunning(page);
    assert.equal(imports, 2, "manual retry fetches again despite browser failed-import caching");
    const loss = await page.locator(".pixi-study-canvas").evaluate(canvas => {
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl"), extension = gl.getExtension("WEBGL_lose_context");
      if (!extension) return false;
      extension.loseContext(); return true;
    });
    assert.equal(loss, true, "Chrome must expose a real context-loss test extension");
    await page.waitForFunction(() => TangPixiStudy.getStatus().phase === "fallback");
    await nativeVisible(page);
    await undisclosed(page);
    assert.equal(await page.evaluate(() => TangPixiStudy.retry()), true);
    await waitRunning(page);
    assert.equal(await page.locator(".pixi-study-canvas").count(), 1);
    clean(state, "failure recovery", engineURL);
    report.expectedFailures.push(...state.failedRequests);
    report.checks.push("silent offline bundle fallback", "technical retry API overcomes failed-module cache", "real WebGL context loss and technical API recovery");
  } finally { await context.close(); }
}

async function unsupportedWebGL(browser) {
  // Only this new page denies WebGL context creation. The preceding normal
  // pages must still prove successful rendering with the actual GPU.
  const state = await boot(browser, { unlocked: true, era: "present", noWebGL: true });
  try {
    const { page } = state;
    await page.waitForFunction(() => TangPixiStudy.getStatus().phase === "fallback");
    assert.equal((await status(page)).reason, "unsupported");
    assert.equal((await status(page)).active, false);
    assert.equal(await page.locator(".pixi-study-canvas").count(), 0);
    await nativeVisible(page);
    assert.equal(await page.evaluate(() => Boolean(document.createElement("canvas").getContext("2d"))), true, "2D canvas remains available");
    const attempts = state.requests.filter(url => engineURL.test(url)).length;
    await page.waitForTimeout(300);
    assert.equal(state.requests.filter(url => engineURL.test(url)).length, attempts, "unsupported WebGL has no retry loop");
    await openPicker(page);
    await undisclosed(page);
    clean(state, "isolated unsupported WebGL");
    report.checks.push("isolated WebGL context denial preserves native image and 2D canvas");
  } finally { await state.context.close(); }
}

async function recordPreview(browser) {
  const state = await boot(browser, { unlocked: true, era: "present" });
  const { page, context } = state;
  const client = await context.newCDPSession(page), frames = [];
  let recordingStarted = 0, recordingSeconds = 0;
  client.on("Page.screencastFrame", event => {
    frames.push({ data: event.data, timestamp: event.metadata.timestamp });
    client.send("Page.screencastFrameAck", { sessionId: event.sessionId }).catch(() => {});
  });
  try {
    await waitRunning(page);
    recordingStarted = performance.now();
    await client.send("Page.startScreencast", { format: "jpeg", quality: 90, maxWidth: 1280, maxHeight: 900, everyNthFrame: 2 });
    await page.waitForTimeout(1200);
    await page.mouse.move(300, 230);
    await page.mouse.move(1040, 380, { steps: 24 });
    await page.waitForTimeout(700);
    const lamp = await projectSourcePoint(page, .72, .52);
    await page.mouse.click(lamp.x, lamp.y);
    await page.waitForTimeout(1000);
    const water = await projectSourcePoint(page, .4, .4);
    await page.mouse.click(water.x, water.y);
    await page.waitForTimeout(1400);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await freezeOrNative(page, "preview ends on original still");
    await page.waitForTimeout(Math.max(1100, 8000 - (performance.now() - recordingStarted)));
    recordingSeconds = (performance.now() - recordingStarted) / 1000;
    clean(state, "recorded preview");
  } finally {
    await client.send("Page.stopScreencast").catch(() => {});
    await client.detach(); await context.close();
  }
  assert.ok(frames.length > 12, "record actual browser frames");
  const manifest = [];
  frames.forEach((frame, index) => {
    const file = "preview-frame-" + String(index).padStart(4, "0") + ".jpg";
    fs.writeFileSync(path.join(output, file), Buffer.from(frame.data, "base64"));
    manifest.push("file '" + file + "'");
    const duration = index + 1 < frames.length ? Math.max(.001, frames[index + 1].timestamp - frame.timestamp) : Math.max(.1, recordingSeconds - (frame.timestamp - frames[0].timestamp));
    manifest.push("duration " + duration.toFixed(4));
  });
  // The browser stops emitting when the still image no longer changes. Hold
  // that real last frame for the remaining recorded time, then close concat.
  manifest.push("file 'preview-frame-" + String(frames.length - 1).padStart(4, "0") + ".jpg'");
  const manifestPath = path.join(output, "preview-frames.txt");
  fs.writeFileSync(manifestPath, manifest.join("\n"));
  report.video = path.join(output, "pixi-study-preview.webm");
  execFileSync(process.env.FFMPEG_PATH || "ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", manifestPath, "-c:v", "libvpx-vp9", "-crf", "30", "-b:v", "0", "-pix_fmt", "yuv420p", report.video]);
  report.videoSeconds = recordingSeconds;
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    if (process.env.PIXI_VIDEO_ONLY !== "1") {
      await defaultCloudsLifecycle(browser);
      await mainLifecycle(browser);
      await coldGatesAndRace(browser);
      await directTouch(browser);
      await recoverFailures(browser);
      await unsupportedWebGL(browser);
    }
    if (process.env.PIXI_RECORD_VIDEO !== "0") await recordPreview(browser);
    const response = await (await browser.newContext()).request.get(new URL("../assets/js/pixi-study.bundle.mjs", base).href);
    assert.equal(response.ok(), true);
    const bundle = await response.body();
    report.payload = { engineBytes: bundle.length, gzipBytes: zlib.gzipSync(bundle).length };
    fs.writeFileSync(path.join(output, "report.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
