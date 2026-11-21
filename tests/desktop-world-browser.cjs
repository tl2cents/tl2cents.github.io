// Wallpaper integration: run against the built local Jekyll preview.
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const { titles: expectedTitles, source, fullArtURL, thumbnailURL, retiredURL } = require("./wallpaper-catalog.cjs");
const url = process.env.WORLD_TEST_URL || "http://127.0.0.1:4003/retro/desktop/";
const scenes = Object.keys(expectedTitles);
const titles = Object.values(expectedTitles).map(title => title.zh);
const viewports = [[1920,1080],[1536,864],[1440,900],[1366,768],[1280,900],[1024,768],[900,1100],[820,1180],[768,1024],[760,900],[600,900],[430,932],[390,844],[320,568],[844,390],[667,375]];
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
    const errors = [];
    const requests = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => requests.push(request.url()));
    await page.goto(url);
    await page.waitForFunction(() => window.TangDesktopLock && window.TangWorld);
    await page.waitForFunction(() => TangSceneAtlas.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning);
    assert.equal(requests.filter(value => fullArtURL.test(value)).length, 1, "one complete artwork is fetched before opening the gallery");
    assert.equal(await page.evaluate(() => TangWorld.getState().era), "clouds");
    assert.equal(new URL(requests.find(value => fullArtURL.test(value))).pathname, source("clouds"));
    assert.equal(requests.filter(value => thumbnailURL.test(value)).length, 0, "gallery thumbnails remain lazy");
    assert.equal(await page.evaluate(() => document.querySelector(".scene-art-image") === TangSceneBootstrap.image), true, "runtime adopts the bootstrap image");
    assert.equal(await page.locator(".scene-art-image").count(), 1);
    assert.equal(requests.filter(value => /pixi-study\.bundle\.mjs/.test(value)).length, 0, "default clouds visit does not fetch the sunny engine");
    assert.equal(await page.locator("#world-animals,#world-secrets,#world-toast,#world-year,#world-seed").count(), 0);
    assert.equal(await page.evaluate(() => TangDesktopLock.isLocked()), true, 'Fresh desktop starts locked');
    await page.evaluate(() => TangDesktopLock.unlock());
    await page.locator('#scene-dock [data-open="world"]').click();
    assert.equal(await page.locator(".scene-destination[data-era]").count(), 8);
    assert.equal(await page.locator(".scene-destination small, #scene-preview-atmosphere").count(), 0, "wallpapers have titles without subtitles");
    assert.equal(await page.locator('#pixi-study-controls, .study-controls-hint, [data-study-action], #pixi-study-enabled, #pixi-study-status, #pixi-study-retry, script[src*="pixi-study-controls.js"]').count(), 0, "the sunny easter egg has no controls or hints");
    assert.equal(await page.locator('[data-era="bronze"]').count(), 0);
    for (const id of scenes) await page.locator('[data-era="' + id + '"]').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelectorAll('[data-thumbnail-loaded="ready"]').length === 8);
    assert.equal(new Set(requests.filter(value => thumbnailURL.test(value))).size, 8);
    assert.equal(requests.filter(value => fullArtURL.test(value)).length, 1, "the picker adds thumbnails without fetching unselected full artwork");
    assert.deepEqual(await page.locator(".scene-thumbnail img").evaluateAll(images => images.map(image => image.naturalWidth)), Array(8).fill(320));
    for (const id of scenes) {
      await page.locator('[data-era="' + id + '"]').click();
      await page.waitForFunction(id => TangWorld.getState().era === id && TangSceneAtlas.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning, id);
      assert.equal(await page.locator('[data-era="' + id + '"]').getAttribute("aria-pressed"), "true");
      assert.equal(await page.locator("#desktop").evaluate(node => node.classList.contains("world-glitching")), false);
      await page.evaluate(() => TangWorld.setLanguage("zh"));
      const title = await page.evaluate(id => TangSceneAtlas.definitions[id].title.zh, id);
      assert.equal(title, titles[scenes.indexOf(id)]);
      assert.match(title, /^\p{Script=Han}{2}$/u);
      assert.equal(await page.locator('[data-era="' + id + '"] b').innerText(), title);
      assert.equal((await page.locator('[data-era="' + id + '"]').textContent()).trim(), title, "Chinese card contains only its title");
      assert.match(await page.locator(".scene-art-image").getAttribute("src"), fullArtURL, "gallery selection must display the full wallpaper");
      await page.evaluate(() => TangWorld.setLanguage("en"));
      assert.equal((await page.locator('[data-era="' + id + '"]').textContent()).trim(), await page.evaluate(id => TangSceneAtlas.definitions[id].title.en, id), "English card contains only its title");
    }
    await page.locator('[data-close="world"]').click();
    await page.evaluate(() => TangWorld.recover());
    await page.waitForFunction(() => TangWorld.getState().era === "clouds" && TangSceneAtlas.getStatus().status === "ready" && !TangSceneAtlas.getStatus().transitioning);
    for (const [width,height] of viewports) {
      await page.setViewportSize({ width,height });
      await page.waitForFunction(({ mobile, landscape }) => {
        const state = TangSceneAtlas.getStatus();
        return state.status === "ready" && !state.transitioning && state.mobile === mobile && state.landscape === landscape;
      }, { mobile: width <= 760, landscape: width > height && height <= 500 });
      const layout = await page.evaluate(() => {
        const bounds = id => { const r=document.getElementById(id).getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom}; };
        const image=document.querySelector("#world-scene .scene-art-image"), r=image.getBoundingClientRect();
        return {desktop:bounds("desktop"),scene:bounds("world-scene"),art:{x:r.x,y:r.y,right:r.right,bottom:r.bottom,loaded:image.naturalWidth>0},width:document.documentElement.scrollWidth};
      });
      assert.equal(layout.scene.height,layout.desktop.height);
      assert.equal(layout.scene.width,layout.desktop.width);
      assert.ok(layout.art.loaded && layout.art.x<=layout.scene.x+1 && layout.art.y<=layout.scene.y+1 && layout.art.right>=layout.scene.x+layout.scene.width-1 && layout.art.bottom>=layout.scene.bottom-1);
      assert.ok(layout.width<=width,"no horizontal overflow at "+width);
      if (process.env.WORLD_SCREENSHOTS && [1440,390].includes(width)) await page.screenshot({path:path.join(process.env.WORLD_SCREENSHOTS,"wallpaper-"+width+".png")});
    }
    await page.reload();
    await page.waitForFunction(() => window.TangWorld && window.TangSceneAtlas);
    assert.equal(await page.evaluate(() => TangWorld.getState().era),"clouds");
    assert.equal(await page.evaluate(() => TangWorld.getLanguage()),"en");
    assert.deepEqual(requests.filter(value => retiredURL.test(value)), [], "active desktop never loads retired or archived art");
    assert.deepEqual(errors,[]);
    console.log("PASS: eight two-character title-only wallpapers, eight lazy 320px thumbnails, one adopted first image, no animation controls/hints, bilingual labels, restored clouds, no retired resources, and sixteen viewport layouts.");
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
