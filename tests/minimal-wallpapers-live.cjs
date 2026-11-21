// Capture the five redesigned wallpapers in the unchanged desktop shell.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const { titles, redesigned, source, retiredURL } = require("./wallpaper-catalog.cjs");
const url = process.env.WORLD_TEST_URL || "http://127.0.0.1:4003/retro/desktop/";
const output = process.env.MINIMAL_TEST_OUTPUT || "/private/tmp/tanglee-minimal-wallpapers-qa";
const ready = page => page.waitForFunction(() => TangSceneAtlas.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning);
fs.mkdirSync(output, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const report = { url, captures: [], galleries: [], errors: [], obsoleteRequests: [] };
  const verifiedSources = new Set();
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
    await context.addInitScript(() => sessionStorage.setItem("tang-desktop-unlocked-v1", "1"));
    const page = await context.newPage();
    page.on("pageerror", error => report.errors.push(error.message));
    page.on("request", request => { if (retiredURL.test(request.url())) report.obsoleteRequests.push(request.url()); });
    await page.goto(url);
    await page.waitForFunction(() => window.TangWorld && window.TangSceneAtlas && window.TangPixiStudy);
    await ready(page);
    assert.equal(await page.evaluate(() => TangWorld.getState().era), "clouds");
    assert.equal(await page.locator(".pixi-study-canvas").count(), 0);
    await page.evaluate(() => TangWorld.setLanguage("zh"));
    for (const [width, height] of [[1280, 900], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const theme of ["light", "dark"]) {
        await page.locator("#start-button").click();
        await page.locator('[data-theme-choice="' + theme + '"]').click();
        await page.keyboard.press("Escape");
        await page.evaluate(() => { TangWorld.recover(); TangDesktop.openWindow("world", null, false); });
        await ready(page);
        for (const id of Object.keys(titles)) await page.locator('[data-era="' + id + '"]').scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.querySelectorAll('[data-thumbnail-loaded="ready"]').length === 8);
        assert.deepEqual(await page.locator(".scene-destination b").allTextContents(), Object.values(titles).map(title => title.zh));
        assert.equal(await page.locator('[data-era="clouds"]').getAttribute("aria-pressed"), "true");
        await page.locator("#era-destinations").scrollIntoViewIfNeeded();
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const galleryFile = `gallery-clouds-${width}-${theme}.png`;
        await page.screenshot({ path: path.join(output, galleryFile) });
        report.galleries.push({ viewport: [width, height], theme, selected: "clouds", choices: Object.keys(titles), file: galleryFile });
        await page.evaluate(() => TangDesktop.closeWindow("world"));
        for (const id of redesigned) {
          await page.evaluate(id => TangWorld.select(id), id);
          await ready(page);
          await page.waitForFunction(mobile => TangSceneAtlas.getStatus().mobile === mobile, width <= 760);
          await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
          const state = await page.evaluate(() => {
            const image = document.querySelector(".scene-art-image");
            const scene = document.getElementById("world-scene").getBoundingClientRect();
            const bounds = image.getBoundingClientRect();
            const header = document.querySelector(".desktop-menubar").getBoundingClientRect();
            return { source: image.currentSrc, position: getComputedStyle(image).objectPosition, rendering: getComputedStyle(image).imageRendering, loaded: image.complete && image.naturalWidth > 0, scene: { width: scene.width, height: scene.height }, cover: bounds.x <= scene.x + 1 && bounds.y <= scene.y + 1 && bounds.right >= scene.right - 1 && bounds.bottom >= scene.bottom - 1, overflow: document.documentElement.scrollWidth > innerWidth, scrollY, headerTop: header.top, headerHeight: header.height, viewportHeight: innerHeight, documentHeight: document.documentElement.scrollHeight, theme: document.documentElement.dataset.theme };
          });
          assert.equal(new URL(state.source).pathname, source(id, width <= 760 ? "-mobile" : ""));
          if (!verifiedSources.has(state.source)) {
            const response = await context.request.get(state.source);
            assert.equal(response.ok(), true);
            const expected = fs.readFileSync(path.join(__dirname, "..", new URL(state.source).pathname.slice(1)));
            assert.equal(createHash("sha256").update(await response.body()).digest("hex"), createHash("sha256").update(expected).digest("hex"), "the preview serves the final committed artwork");
            verifiedSources.add(state.source);
          }
          assert.equal(state.loaded && state.cover, true);
          assert.equal(state.rendering, "auto");
          assert.equal(state.overflow, false);
          assert.equal(state.scrollY, 0, "captures retain the normal unscrolled viewport");
          assert.equal(state.headerTop, 0, "the header remains fully visible");
          assert.equal(state.theme, theme);
          assert.equal(await page.locator(".pixi-study-canvas, .scene-ambience i, #pixi-study-controls, [data-study-action]").count(), 0);
          const file = `${id}-${width}-${theme}.png`;
          await page.screenshot({ path: path.join(output, file) });
          report.captures.push({ id, viewport: [width, height], theme, file, ...state });
        }
      }
    }
    assert.deepEqual(report.errors, []);
    assert.deepEqual(report.obsoleteRequests, []);
    assert.equal(report.captures.length, 20);
    assert.equal(report.galleries.length, 4);
    fs.writeFileSync(path.join(output, "minimal-report.json"), JSON.stringify(report, null, 2));
    console.log(`PASS: ${report.captures.length} desktop/mobile light/dark captures and ${report.galleries.length} eight-choice default-clouds galleries; final served bytes, smooth rendering, no particles, sunny canvas, hints or overflow. ${output}`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
