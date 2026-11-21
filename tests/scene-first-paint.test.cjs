const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { definitions } = require("../assets/js/scene-atlas.js");
const { source, retiredURL } = require("./wallpaper-catalog.cjs");
let chromium;
try { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright")); } catch (_) {}
const root = path.join(__dirname, "..");
const index = fs.readFileSync(path.join(root, "retro/desktop/index.html"), "utf8");
const bootstrap = index.match(/<script>\s*([\s\S]*?)<\/script>/)[1].replace(/{{\s*'([^']+)'\s*\|\s*relative_url\s*\|\s*jsonify\s*}}/g, (_, value) => JSON.stringify(value));
const art = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><path fill="#629786" d="M0 0h640v400H0z"/></svg>';
const markup = fs.readFileSync(path.join(root, "_includes/retro-world.html"), "utf8").replace(/\{%[\s\S]*?%\}/g, "");
const styles = ["desktop-world.css", "scene-atlas.css"].map(file => fs.readFileSync(path.join(root, "assets/css", file), "utf8")).join("\n");
const fixture = `<!doctype html><html><head><meta charset="utf-8"><script>${bootstrap}</script><style>${styles}
*{box-sizing:border-box}body{margin:0;font-family:system-ui}[hidden]{display:none!important}
#desktop{position:relative;height:calc(100dvh - 56px);margin-top:56px}#world-language-toggle{position:fixed;top:8px;left:8px}
#window-world{position:fixed;left:5vw;top:70px;width:90vw;max-height:80dvh;overflow:auto;z-index:50}
</style><script defer src="/secondary.js"></script><script defer src="/assets/js/scene-atlas.js"></script><script defer src="/assets/js/desktop-world.js"></script></head><body><button id="world-language-toggle">中文</button><main id="desktop">${markup}<div id="world-mobile-stage" class="world-mobile-stage"></div></main></body></html>`;

async function launch(t, options = {}) {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  t.after(async () => { release(); await browser.close(); });
  const page = await browser.newPage({ viewport: options.viewport || { width: 391, height: 844 }, reducedMotion: "reduce" });
  await page.addInitScript(({ saved, current }) => {
    if (saved) localStorage.setItem("tang-os-world-v1", JSON.stringify(saved));
    if (current != null) localStorage.setItem("tang-wallpaper-v1", current);
  }, { saved: options.saved, current: options.current });
  const requests = [], errors = [];
  const retiredRequests = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    if (retiredURL.test(request.url())) retiredRequests.push(request.url());
  });
  await page.route("http://first-paint.local/**", async route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/") return route.fulfill({ contentType: "text/html", body: fixture });
    if (url.pathname === "/secondary.js") {
      if (options.gate !== false) await gate;
      return route.fulfill({ contentType: "text/javascript", body: "window.secondaryReady = true" });
    }
    if (/^\/assets\/images\/atlas-(refined|minimal)\//.test(url.pathname)) {
      requests.push(url.pathname);
      if (options.imageRoute) return options.imageRoute(route, url.pathname);
      // Keep network/restore regressions independent of the artwork delivery.
      // Actual WebP decoding and crops run in scene-atlas.test.cjs and live QA.
      return route.fulfill({ contentType: "image/svg+xml", body: art });
    }
    return route.fulfill({ path: path.join(root, url.pathname.slice(1)), headers: { "Cache-Control": "no-store" } });
  });
  await page.goto("http://first-paint.local/", { waitUntil: "commit" });
  t.after(() => assert.deepEqual(retiredRequests, [], "bootstrap and runtime never request retired artwork"));
  return { page, requests, errors, release };
}
const settled = page => page.waitForFunction(() => window.TangSceneAtlas?.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning);

test("one default clouds image paints before secondary scripts and is adopted without a new request or DOM move", { skip: !chromium }, async t => {
  const { page, requests, errors, release } = await launch(t);
  await page.waitForFunction(() => window.TangSceneBootstrap?.status === "ready" && TangSceneBootstrap.image.isConnected);
  assert.equal(await page.evaluate(() => typeof window.TangSceneAtlas), "undefined");
  assert.equal(await page.locator(".scene-art-image").isVisible(), true);
  assert.deepEqual(requests, [source("clouds", "-mobile")]);
  await page.evaluate(() => {
    window.initialArt = TangSceneBootstrap.art;
    window.initialImage = TangSceneBootstrap.image;
    window.initialArtMutations = 0;
    new MutationObserver(records => { initialArtMutations += records.filter(record => record.type === "childList").length; }).observe(initialArt, { childList: true });
  });
  release();
  await settled(page);
  assert.equal(await page.evaluate(() => document.querySelector(".scene-art-image") === initialImage && document.querySelector(".scene-art") === initialArt), true);
  assert.equal(await page.evaluate(() => initialArtMutations), 0);
  assert.equal(await page.locator(".scene-art-image").getAttribute("fetchpriority"), "high");
  assert.notEqual(await page.locator(".scene-art-image").getAttribute("loading"), "lazy", "initial artwork must start eagerly");
  assert.equal(await page.evaluate(() => TangSceneAtlas.getStatus().source === TangSceneBootstrap.source), true);
  assert.equal(await page.locator(".scene-art-image").count(), 1);
  assert.equal(await page.locator('link[rel="preload"][as="image"]').count(), 1);
  assert.deepEqual(requests, [source("clouds", "-mobile")]);
  assert.deepEqual(errors, []);
});

test("bootstrap crop map matches every atlas scene for desktop, portrait and short landscape", { skip: !chromium }, async t => {
  const { page, release, errors } = await launch(t, { saved: { era: "future", year: 2126, seed: "restored" } });
  await page.waitForFunction(() => window.TangSceneBootstrap?.status === "ready" && TangSceneBootstrap.image.isConnected);
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /future-mobile\.webp$/);
  for (const viewport of [{ width: 1280, height: 850 }, { width: 391, height: 844 }, { width: 667, height: 375 }]) {
    await page.setViewportSize(viewport);
    for (const [id, definition] of Object.entries(definitions)) {
      const result = await page.evaluate(({ script, id }) => {
        localStorage.setItem("tang-os-world-v1", JSON.stringify({ era: id, year: id === "future" ? 2126 : 2020, seed: "crop-map" }));
        // The inline script starts one requested image. Re-running it here checks
        // its validated crop data without waiting on the deferred runtime.
        (0, eval)(script);
        const boot = TangSceneBootstrap;
        return { era: boot.era, position: boot.image.style.objectPosition, scale: Number(boot.image.style.getPropertyValue("--scene-art-scale")), source: boot.source, style: boot.image.dataset.style, rootStyle: document.documentElement.dataset.sceneStyle };
      }, { script: bootstrap, id });
      const landscape = viewport.width > viewport.height && viewport.height <= 500;
      const mobile = viewport.width <= 760;
      assert.equal(result.era, id);
      assert.equal(result.position, landscape ? definition.landscapePosition : mobile ? definition.mobilePosition : definition.position);
      assert.equal(result.scale, landscape ? definition.landscapeScale || 1 : 1);
      assert.equal(result.style, definition.artStyle, id + " first paint keeps its final artwork style");
      assert.equal(result.rootStyle, definition.artStyle);
      assert.equal(new URL(result.source).pathname, source(id, mobile ? "-mobile" : ""));
    }
  }
  release();
  assert.deepEqual(errors, []);
});

test("a delayed bootstrap image cannot replace a later selected scene", { skip: !chromium }, async t => {
  let releaseImage;
  const initial = new Promise(resolve => { releaseImage = resolve; });
  t.after(() => releaseImage());
  const { page, requests, errors } = await launch(t, { gate: false, imageRoute: async (route, file) => {
    if (file.endsWith("clouds-mobile.webp")) await initial;
    return route.fulfill({ contentType: "image/svg+xml", body: art, headers: { "Cache-Control": "no-store" } });
  } });
  await page.waitForFunction(() => window.TangWorld);
  await page.evaluate(() => TangWorld.travel("ice"));
  await settled(page);
  releaseImage();
  await page.waitForLoadState("networkidle");
  assert.equal(await page.evaluate(() => TangSceneAtlas.getStatus().era), "ice");
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /ice-mobile\.webp$/);
  assert.equal(requests.filter(file => file.endsWith("clouds-mobile.webp")).length, 1);
  assert.deepEqual(errors, []);
});

test("failed bootstrap art follows the existing fallback and remains retryable", { skip: !chromium }, async t => {
  let fail = true;
  const { page, errors, release } = await launch(t, { imageRoute: async (route, file) => {
    if (fail) return route.abort();
    return route.fulfill({ contentType: "image/svg+xml", body: art, headers: { "Cache-Control": "no-store" } });
  } });
  await page.waitForFunction(() => window.TangSceneBootstrap?.status === "error");
  release();
  await page.waitForFunction(() => window.TangSceneAtlas?.getStatus().status === "fallback");
  assert.equal(await page.locator(".scene-art-fallback").count(), 1);
  assert.equal(await page.locator(".scene-art-image").count(), 0);
  fail = false;
  await page.evaluate(() => document.getElementById("scene-retry").click());
  await settled(page);
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /clouds-mobile\.webp$/);
  assert.deepEqual(errors, []);
});

test("invalid saved scene cannot become an asset path", { skip: !chromium }, async t => {
  const { page, requests, release, errors } = await launch(t, { saved: { era: "../private", year: 2020, seed: "invalid" } });
  await page.waitForFunction(() => window.TangSceneBootstrap?.status === "ready");
  assert.equal(await page.evaluate(() => TangSceneBootstrap.era), "clouds");
  release();
  await settled(page);
  assert.deepEqual(requests, [source("clouds", "-mobile")]);
  assert.deepEqual(errors, []);
});

test("retired bronze preferences settle on the same single clouds image before legacy future migration", { skip: !chromium }, async t => {
  const cases = [
    { label: "current bronze", current: "bronze" },
    { label: "current bronze overrides old future", current: "bronze", saved: { era: "future", year: 9999, seed: "old" } },
    { label: "legacy bronze", saved: { era: "bronze", year: -1200, seed: "old" } },
    { label: "legacy bronze with future year", saved: { era: "bronze", year: 9999, seed: "old" } },
    { label: "invalid current and legacy bronze with future year", current: "missing", saved: { era: "bronze", year: 9999, seed: "old" } }
  ];
  for (const entry of cases) await t.test(entry.label, async t => {
    const { page, requests, release, errors } = await launch(t, entry);
    await page.waitForFunction(() => window.TangSceneBootstrap?.status === "ready" && TangSceneBootstrap.image.isConnected);
    assert.equal(await page.evaluate(() => TangSceneBootstrap.era), "clouds");
    await page.evaluate(() => { window.restoredInitialImage = TangSceneBootstrap.image; });
    release();
    await settled(page);
    assert.equal(await page.evaluate(() => TangWorld.getState().era), "clouds");
    assert.equal(await page.evaluate(() => TangSceneAtlas.getStatus().era), "clouds");
    assert.equal(await page.evaluate(() => document.querySelector(".scene-art-image") === restoredInitialImage), true);
    assert.deepEqual(requests, [source("clouds", "-mobile")]);
    assert.equal(await page.locator('[data-era="bronze"]').count(), 0);
    assert.deepEqual(errors, []);
  });
});

test("saved scene IDs including clouds remain stable and current preferences outrank legacy state", { skip: !chromium }, async t => {
  const cases = [
    { current: "present", saved: { era: "future", year: 9999, seed: "old" }, expected: "present" },
    { current: "future", saved: { era: "bronze", year: 9999, seed: "old" }, expected: "future" },
    { current: "ice", saved: { era: "bronze", year: 9999, seed: "old" }, expected: "ice" },
    { current: "clouds", saved: { era: "future", year: 9999, seed: "old" }, expected: "clouds" },
    { saved: { era: "present", year: 9999, seed: "old" }, expected: "future" }
  ];
  for (const entry of cases) await t.test(entry.current || "legacy future-year migration", async t => {
    const { page, requests, release, errors } = await launch(t, entry);
    await page.waitForFunction(() => window.TangSceneBootstrap?.status === "ready" && TangSceneBootstrap.image.isConnected);
    assert.equal(await page.evaluate(() => TangSceneBootstrap.era), entry.expected);
    release();
    await settled(page);
    assert.equal(await page.evaluate(() => TangWorld.getState().era), entry.expected);
    assert.deepEqual(requests, [source(entry.expected, "-mobile")]);
    assert.deepEqual(errors, []);
  });
});
