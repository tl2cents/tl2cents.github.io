const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { definitions } = require("../assets/js/scene-atlas.js");
const { titles: expectedTitles, redesigned, retained, directory, source, fullArtURL: fullArtPath, retiredURL } = require("./wallpaper-catalog.cjs");
let chromium;
try { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright")); } catch (_) {}
const root = path.join(__dirname, "..");
const fixtureOnly = process.env.SCENE_ATLAS_FIXTURES_ONLY === "1";
const retainedHashes = {
  "present.webp": "8fb48b3908f3fd2565f0428c637d40c950be1e79e5c14ac741c5ad8c52ac7598",
  "present-mobile.webp": "97177410d0655b722ce6c26a6e04a341577f6a058ad9defebba923481eaf42c9",
  "present-thumb.webp": "7724b50d3a228039000513d5f8d55e2db01209488c25bb760222ca1def85ae3f",
  "future.webp": "2fee87464de151bcf441a5c619285ca0072645dfb81e04a479f481a648d792a5",
  "future-mobile.webp": "28923f23ab1d7765f909b3d801075b5e52cc2527f1d49c3e2b3e253c399d7fed",
  "future-thumb.webp": "464a5c313b86049a6c79e979a4335d7e7840893213510527e178ad84afc3fcd8",
  "clouds.webp": "c18edcb6b3b83714ff949f12aebb25a85342b8da70411326d7f04f11aebcd28f",
  "clouds-mobile.webp": "1cdf0751c22da6d7bab5b629f1a360b7113cc309622a31098d9fd6ec02d309a9",
  "clouds-thumb.webp": "5847815879d7e16e50a5602cf8562d19bb8a748778ece6be253ed45f644e98af"
};
const markup = fs.readFileSync(path.join(root, "_includes/retro-world.html"), "utf8").replace(/\{%[\s\S]*?%\}/g, "");
const styles = ["desktop-world.css", "scene-atlas.css"].map(file => fs.readFileSync(path.join(root, "assets/css", file), "utf8")).join("\n");
const fixture = `<!doctype html><html data-theme="dark" data-motion="full"><head><meta charset="utf-8"><style>${styles}
  * { box-sizing:border-box } body { margin:0; font-family:system-ui } [hidden] { display:none!important }
  #world-language-toggle { position:fixed; top:8px; left:8px; }
  #desktop { position:relative; height:calc(100dvh - 56px); margin-top:56px; }
  #window-world { position:fixed; left:10vw; top:70px; width:80vw; max-height:80dvh; overflow:auto; z-index:50 }
  @media(max-width:760px) { #window-world { left:8px; width:calc(100vw - 16px) } }
  </style></head><body><button id="world-language-toggle">中文</button><main id="desktop">${markup}<div id="world-mobile-stage" class="world-mobile-stage"></div></main></body></html>`;
const art = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><path fill="#629786" d="M0 0h640v400H0z"/></svg>';

async function launch(t, options = {}) {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: options.viewport || { width: 1280, height: 850 }, reducedMotion: options.reducedMotion || "no-preference" });
  if (options.initialEra) await page.addInitScript(era => localStorage.setItem("tang-wallpaper-v1", era), options.initialEra);
  const requests = [];
  const retiredRequests = [];
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    if (retiredURL.test(request.url())) retiredRequests.push(request.url());
  });
  await page.route("http://atlas.local/**", async route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/") return route.fulfill({ contentType: "text/html", body: fixture });
    if (/^\/assets\/images\/atlas-(refined|minimal)\//.test(url.pathname)) {
      requests.push(url.pathname);
      if (options.imageRoute) return options.imageRoute(route, url.pathname);
      if (options.realArt) return route.fulfill({ path: path.join(root, url.pathname.slice(1)) });
    }
    return route.fulfill({ contentType: "image/svg+xml", body: art });
  });
  await page.goto("http://atlas.local/");
  if (options.bootstrap) await page.evaluate(() => document.documentElement.style.setProperty("--scene-bootstrap-image", 'url("http://atlas.local/assets/images/atlas-refined/clouds.webp")'));
  await page.addScriptTag({ path: path.join(root, "assets/js/scene-atlas.js") });
  await page.addScriptTag({ path: path.join(root, "assets/js/desktop-world.js") });
  t.after(() => assert.deepEqual(retiredRequests, [], "active wallpapers never request archived or retired artwork"));
  return { page, requests, errors };
}
const ready = page => page.waitForFunction(() => TangSceneAtlas.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning);

test("eight wallpapers have two-Han names, stable IDs, motion and responsive crop positions", () => {
  assert.deepEqual(Object.keys(definitions), Object.keys(expectedTitles));
  assert.deepEqual(Object.fromEntries(Object.entries(definitions).map(([id, item]) => [id, item.title])), expectedTitles);
  assert.deepEqual(Object.keys(definitions).filter(id => definitions[id].artStyle === "pixel"), []);
  assert.deepEqual(Object.keys(definitions).filter(id => definitions[id].artStyle === "watercolor"), ["republic", "tang", "mingqing"]);
  for (const id of Object.keys(expectedTitles)) assert.equal(definitions[id].assetDirectory, directory(id));
  for (const id of redesigned) assert.equal(definitions[id].fx, "none", id + " remains static");
  for (const item of Object.values(definitions)) {
    assert.match(item.title.zh, /^\p{Script=Han}{2}$/u);
    assert.doesNotMatch(item.title.en, /Present|Future|Patina/);
    assert.match(item.accent, /^#[\da-f]{6}$/i);
    for (const key of ["position", "mobilePosition", "landscapePosition"]) assert.match(item[key], /^[0-9]+% [0-9]+%$/);
  }
  assert.deepEqual([...markup.matchAll(/class="scene-destination[^\"]*" data-era="([^\"]+)"/g)].map(match => match[1]), Object.keys(expectedTitles));
  assert.doesNotMatch(markup, /Patina Riverbank|铜绿河岸|纸墨街|灯下长街|青花水巷|极光雪原|星海初生|书巷|灯巷|书肆|灯影|Book Lane|Lantern Lane|Bookshop|Lantern Glow|<b>Present<|Future\?/);
  assert.doesNotMatch(markup, /<small\b|scene-preview|pixi-study-controls|study-controls-hint|data-study-action|pixi-study-enabled|pixi-study-status|pixi-study-retry/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, "retro/desktop/index.html"), "utf8"), /<script[^>]+pixi-study-controls\.js/);
});

test("the delivered catalog contains sixteen full variants and eight separate thumbnails", { skip: fixtureOnly }, () => {
  const activeFiles = Object.keys(expectedTitles).flatMap(id => ["", "-mobile", "-thumb"].map(variant => source(id, variant)));
  for (const file of activeFiles) assert.ok(fs.statSync(path.join(root, file.slice(1))).size > 0, file + " is delivered");
  assert.equal(activeFiles.filter(file => !file.endsWith("-thumb.webp")).length, 16);
  assert.equal(activeFiles.filter(file => file.endsWith("-thumb.webp")).length, 8);
  assert.deepEqual(fs.readdirSync(path.join(root, "assets/images/atlas-minimal")).filter(file => file.endsWith(".webp")).sort(), redesigned.flatMap(id => [id + ".webp", id + "-mobile.webp", id + "-thumb.webp"]).sort());
  for (const id of redesigned) for (const variant of ["", "-mobile", "-thumb"]) {
    assert.equal(fs.existsSync(path.join(root, "assets/images/atlas-refined", id + variant + ".webp")), false, "superseded artwork is outside the active site's assets");
  }
  for (const file of ["bronze.webp", "bronze-mobile.webp"]) {
    assert.equal(fs.existsSync(path.join(root, "assets/images/atlas", file)), false, "retired artwork leaves served assets");
  }
  const configuration = fs.readFileSync(path.join(root, "_config.yml"), "utf8");
  assert.match(configuration.match(/^exclude:\n((?:[ \t]+.*\n?)*)/m)?.[1] || "", /^\s+- docs\s*$/m, "the retired archive must remain excluded from Jekyll output");
  const approvedBridge = fs.readFileSync(path.join(root, "docs/atlas-minimal-source/mingqing.png"));
  assert.equal(createHash("sha256").update(approvedBridge).digest("hex"), "559ab856a3097324c8865f8c987317205f59f35af3c270a9102c618aaa74a910", "the user-selected warm turquoise bridge source must remain exact");
});

test("the three retained wallpapers remain byte-identical to the approved artwork", () => {
  assert.equal(Object.keys(retainedHashes).length, retained.length * 3);
  for (const [file, expected] of Object.entries(retainedHashes)) {
    const bytes = fs.readFileSync(path.join(root, "assets/images/atlas-refined", file));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected, file + " changed");
  }
});

test("initial art, gallery thumbnails, and all wallpapers preload eagerly, and future is explorable without resetting theme", { skip: !chromium }, async t => {
  const { page, requests, errors } = await launch(t);
  await ready(page);
  await page.evaluate(() => Promise.all([TangSceneAtlas.preloadThumbnails(), TangSceneAtlas.preloadWallpapers()]));
  assert.ok(requests.includes(source("clouds")));
  await page.waitForFunction(() => document.querySelectorAll('[data-thumbnail-loaded="ready"]').length === 8);
  assert.deepEqual(requests.filter(file => file.endsWith("-thumb.webp")).sort(), Object.keys(expectedTitles).map(id => source(id, "-thumb")).sort());
  assert.deepEqual([...new Set(requests.filter(file => fullArtPath.test(file)))].sort(), Object.keys(expectedTitles).map(id => source(id)).sort());
  await page.evaluate(() => TangWorld.travel("future"));
  await ready(page);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  assert.equal(await page.locator("html").getAttribute("data-scene"), "future");
  assert.equal(await page.locator(".world-animal, #world-secrets, #world-toast").count(), 0);
  assert.equal(await page.locator("#world-future-message").count(), 0);
  assert.equal(await page.locator("#desktop").evaluate(node => node.classList.contains("world-future") || node.classList.contains("world-glitching")), false);
  await page.evaluate(() => document.getElementById("window-world").hidden = false);
  await page.evaluate(() => TangWorld.setLanguage("zh"));
  assert.deepEqual(await page.locator(".scene-destination b").allTextContents(), Object.values(expectedTitles).map(title => title.zh));
  await page.locator('.scene-destination[data-era="ice"]').click();
  await ready(page);
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /\/atlas-minimal\/ice\.webp$/, "selecting a thumbnail shows full scene art");
  await page.evaluate(() => TangWorld.recover());
  await ready(page);
  assert.equal(await page.evaluate(() => TangWorld.getState().era), "clouds");
  assert.deepEqual(errors, []);
});

test("a late earlier response cannot replace the selected scene", { skip: !chromium }, async t => {
  let release;
  const delayed = new Promise(resolve => { release = resolve; });
  const { page, errors } = await launch(t, { imageRoute: async (route, file) => {
    if (file.endsWith("tang.webp")) await delayed;
    await route.fulfill({ contentType: "image/svg+xml", body: art });
  } });
  await ready(page);
  await page.evaluate(() => { TangWorld.travel("tang"); TangWorld.travel("ice"); });
  await ready(page);
  assert.equal(await page.evaluate(() => TangSceneAtlas.getStatus().era), "ice");
  release();
  await page.waitForLoadState("networkidle");
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /ice\.webp$/);
  assert.equal(await page.locator("html").getAttribute("data-scene-style"), "painted");
  assert.equal(await page.locator(".scene-art-image").evaluate(image => getComputedStyle(image).imageRendering), "auto");
  assert.deepEqual(errors, []);
});

test("mobile uses portrait art and shared viewport, with desktop fallback and retry", { skip: !chromium }, async t => {
  let failFuture = true;
  const { page, requests, errors } = await launch(t, { viewport: { width: 390, height: 844 }, imageRoute: async (route, file) => {
    if (file.endsWith("ice-mobile.webp") || (failFuture && /future/.test(file))) return route.abort();
    await route.fulfill({ contentType: "image/svg+xml", body: art });
  } });
  await ready(page);
  assert.ok(requests.includes(source("clouds", "-mobile")));
  assert.equal(await page.locator("#world-scene").evaluate(node => node.parentElement.id), "world-mobile-stage");
  const geometry = await page.locator("#world-scene").boundingBox();
  assert.equal(geometry.width, 390);
  assert.ok(geometry.height > 700);
  await page.evaluate(() => TangWorld.travel("ice"));
  await ready(page);
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /ice\.webp$/);
  await page.evaluate(() => TangWorld.travel("future"));
  await page.waitForFunction(() => TangSceneAtlas.getStatus().status === "fallback");
  assert.equal(await page.locator(".scene-art-fallback").count(), 1);
  assert.equal(await page.locator(".scene-art img").count(), 0);
  const fallbackBg = await page.locator(".scene-art-fallback").evaluate(node => getComputedStyle(node).backgroundImage);
  assert.match(fallbackBg, /radial-gradient/);
  assert.doesNotMatch(fallbackBg, /retro-city\.svg/);
  assert.match(await page.locator("#scene-load-status").textContent(), /Wallpaper unavailable/);
  failFuture = false;
  await page.evaluate(() => document.getElementById("scene-retry").click());
  await ready(page);
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /future-mobile\.webp$/);
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.waitForFunction(() => !TangSceneAtlas.getStatus().mobile && document.getElementById("world-scene").parentElement.id === "desktop-world");
  await ready(page);
  assert.equal(await page.locator("#world-scene").evaluate(node => node.parentElement.id), "desktop-world");
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /future\.webp$/);
  assert.deepEqual(errors, []);
});

test("ambient motion obeys explicit pause, OS reduction and page visibility", { skip: !chromium }, async t => {
  const { page, errors } = await launch(t, { initialEra: "present" });
  await ready(page);
  assert.equal(await page.locator("#world-scene").getAttribute("data-ambient"), "running");
  await page.evaluate(() => document.documentElement.dataset.motion = "reduced");
  await page.waitForFunction(() => document.getElementById("world-scene").dataset.ambient === "paused");
  assert.equal(await page.locator(".scene-ambience i").first().evaluate(node => getComputedStyle(node).animationName), "none");
  await page.evaluate(() => document.documentElement.dataset.motion = "full");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => document.getElementById("world-scene").dataset.ambient === "paused");
  assert.equal(await page.locator(".scene-ambience i").first().evaluate(node => getComputedStyle(node).animationName), "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
  assert.equal(await page.locator("#world-scene").getAttribute("data-ambient"), "paused");
  assert.equal(await page.locator(".scene-ambience i").first().evaluate(node => getComputedStyle(node).animationPlayState), "paused");
  await page.evaluate(() => TangWorld.travel("chaos"));
  await ready(page);
  assert.equal(await page.locator("#world-scene").getAttribute("data-ambient"), "paused");
  assert.deepEqual(errors, []);
});

test("scene changes crossfade at most two views and motion reduction settles immediately", { skip: !chromium }, async t => {
  const { page, errors } = await launch(t, { bootstrap: true });
  await ready(page);
  assert.equal(await page.locator(".scene-art-image").evaluate(image => image.getAnimations().length), 0, "Initial artwork must paint without a fade");
  assert.equal(await page.locator("#world-scene").evaluate(scene => getComputedStyle(scene).backgroundImage), "none");
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--scene-bootstrap-image")), "");
  await page.evaluate(() => {
    window.maxArtLayers = 0;
    new MutationObserver(() => { maxArtLayers = Math.max(maxArtLayers, document.querySelector(".scene-art").children.length); }).observe(document.querySelector(".scene-art"), { childList: true });
  });
  for (const id of ["tang", "ice", "future"]) {
    await page.evaluate(id => TangWorld.travel(id), id);
    await page.waitForFunction(id => TangSceneAtlas.getStatus().era === id && TangSceneAtlas.getStatus().status === "ready", id);
    assert.match(await page.locator(".scene-art-image").last().getAttribute("src"), new RegExp(id + "\\.webp$"));
    assert.equal(await page.locator(".scene-art-image").count(), 2);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  assert.equal(await page.locator(".scene-art-image").count(), 1);
  assert.equal(await page.locator(".scene-art-image").evaluate(image => image.getAnimations().length), 0);
  assert.equal(await page.evaluate(() => maxArtLayers), 2);
  assert.match(await page.locator(".scene-art-image").getAttribute("src"), /future\.webp$/);
  await page.evaluate(() => TangWorld.travel("chaos"));
  await ready(page);
  assert.equal(await page.locator(".scene-art-image").count(), 1);
  assert.equal(await page.locator(".scene-art-image").evaluate(image => image.getAnimations().length), 0);
  assert.deepEqual(errors, []);
});

test("all sixteen real artworks decode and retained landmarks stay visible at phone sizes", { skip: !chromium || fixtureOnly }, async t => {
  const { page, requests, errors } = await launch(t, { realArt: true, reducedMotion: "reduce", viewport: { width: 391, height: 844 } });
  const landmarks = { present: [73, 54], future: [78, 64], clouds: [32.6, 22.5] };
  await ready(page);
  assert.ok(requests.includes(source("clouds", "-mobile")));
  for (const [width, height] of [[391, 844], [320, 740], [844, 390], [667, 375]]) {
    await page.setViewportSize({ width, height });
    const landscape = width > height;
    await page.waitForFunction(profile => document.documentElement.dataset.sceneLayout === profile, landscape ? "landscape" : "mobile");
    for (const id of Object.keys(expectedTitles)) {
      const point = landmarks[id] || [50, 50];
      await page.evaluate(id => TangWorld.travel(id, null, "real-art-crops", false), id);
      await ready(page);
      const result = await page.evaluate(({ id, point }) => {
        const scene = document.getElementById("world-scene").getBoundingClientRect();
        const image = document.querySelector(".scene-art-image");
        const bounds = image.getBoundingClientRect();
        const position = getComputedStyle(image).objectPosition.split(" ").map(parseFloat);
        const scale = Math.max(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
        const dw = image.naturalWidth * scale, dh = image.naturalHeight * scale;
        const x = bounds.x + point[0] / 100 * dw + (bounds.width - dw) * position[0] / 100;
        const y = bounds.y + point[1] / 100 * dh + (bounds.height - dh) * position[1] / 100;
        const layout = TangSceneAtlas.getLayout();
        return { x, y, scene: { x: scene.x, y: scene.y, width: scene.width, height: scene.height }, loaded: image.naturalWidth > 0, source: image.src, layout };
      }, { id, point });
      assert.ok(result.loaded, id + " artwork decodes");
      if (landmarks[id]) {
        assert.ok(result.x > result.scene.x && result.x < result.scene.x + result.scene.width, id + " landmark remains inside horizontal crop at " + width);
        assert.ok(result.y > result.scene.y && result.y < height - (landscape ? 96 : 88), id + " landmark stays above the dock area at " + width + ": " + JSON.stringify(result));
      }
      assert.equal(result.layout.landscape, landscape);
      assert.equal(result.layout.mobile, width <= 760);
      assert.equal(new URL(result.source).pathname, source(id, width <= 760 ? "-mobile" : ""));
    }
  }
  assert.equal(new Set(requests.filter(file => fullArtPath.test(file))).size, 16, "All desktop and mobile artworks were exercised");
  assert.deepEqual(errors, []);
});

test("final scene focal points and the point star remain visible in phone portraits", { skip: !chromium || fixtureOnly }, async t => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "docs/atlas-minimal-manifest.json"), "utf8"));
  const subjects = {
    republic: [[900, 560], [820, 695]],
    tang: [[865, 358]],
    mingqing: [[697, 576], [885, 576], [791, 500]],
    // Empty ridges have no required object; their absence is checked visually.
    ice: [],
    chaos: [[794, 288]]
  };
  const { page, errors } = await launch(t, { realArt: true, reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  await ready(page);
  for (const [width, height] of [[390, 844], [320, 740], [320, 568]]) {
    await page.setViewportSize({ width, height });
    for (const [id, points] of Object.entries(subjects)) {
      const variants = manifest.assets.find(item => item.id === id).variants;
      const original = variants.find(item => item.file.endsWith("/" + id + ".webp"));
      const mobile = variants.find(item => item.file.endsWith("-mobile.webp"));
      await page.evaluate(id => TangWorld.select(id), id);
      await ready(page);
      const crop = await page.locator(".scene-art-image").evaluate((image, { points, original }) => {
        const rect = image.getBoundingClientRect(), position = getComputedStyle(image).objectPosition.split(" ").map(parseFloat);
        const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
        const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
        return { naturalWidth: image.naturalWidth, naturalHeight: image.naturalHeight, points: points.map(([x, y]) => ({ x: rect.x + x / original.width * width + (rect.width - width) * position[0] / 100, y: rect.y + y / original.height * height + (rect.height - height) * position[1] / 100 })) };
      }, { points, original });
      assert.equal(crop.naturalWidth, mobile.width);
      assert.equal(crop.naturalHeight, mobile.height, id + " keeps its own native aspect ratio");
      for (const point of crop.points) {
        assert.ok(point.x > 0 && point.x < width, `${id} subject stays inside ${width}×${height}: ${JSON.stringify(point)}`);
        assert.ok(point.y > 56 && point.y < height - 88, `${id} subject stays between the header and dock at ${width}×${height}: ${JSON.stringify(point)}`);
      }
    }
  }
  assert.deepEqual(errors, []);
});

test("rotating a small phone changes composition without refetching the same asset", { skip: !chromium || fixtureOnly }, async t => {
  const { page, requests, errors } = await launch(t, { initialEra: "present", realArt: true, reducedMotion: "reduce", viewport: { width: 391, height: 844 } });
  await ready(page);
  await page.evaluate(() => Promise.all([TangSceneAtlas.preloadThumbnails(), TangSceneAtlas.preloadWallpapers()]));
  const count = requests.length;
  await page.setViewportSize({ width: 667, height: 375 });
  await page.waitForFunction(() => document.documentElement.dataset.sceneLayout === "landscape");
  await ready(page);
  assert.equal(requests.length, count);
  assert.equal(await page.locator(".scene-art-image").evaluate(image => getComputedStyle(image).objectPosition), "50% 52%");
  await page.evaluate(() => document.getElementById("window-world").hidden = false);
  assert.equal(await page.locator('.scene-destination[data-era="present"]').isVisible(), true);
  await page.setViewportSize({ width: 391, height: 844 });
  await page.waitForFunction(() => document.documentElement.dataset.sceneLayout === "mobile");
  assert.equal(await page.locator(".scene-art-image").evaluate(image => getComputedStyle(image).objectPosition), "77% 50%");
  assert.deepEqual(errors, []);
});
