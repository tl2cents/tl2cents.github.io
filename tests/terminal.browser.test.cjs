const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
let chromium;
try { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright")); } catch (_) {}
// Browser smoke is explicit opt-in; default Node verification cannot launch one.
const browserEnabled = !!chromium && process.env.TERMINAL_BROWSER_TESTS === "1";
const root = path.join(__dirname, "..");
const shellRoot = process.env.TERMINAL_SHELL_ROOT || root;
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const shell = fs.readFileSync(path.join(shellRoot, "assets/js/retro.js"), "utf8");
const styles = ["retro.css", "scene-desktop.css"].map(file => fs.readFileSync(path.join(shellRoot, "assets/css/" + file), "utf8").replace(/^---[\s\S]*?---/, "").replace(/{% comment %}[\s\S]*?{% endcomment %}/g, "").replace(/{%[\s\S]*?%}|{{[\s\S]*?}}/g, "")).join("\n") + read("assets/vendor/xterm/xterm.css") + read("assets/css/terminal.css");
const fixtureURL = "https://terminal-fixture.invalid/";
const assets = new Map(["terminal-engine.js", "terminal-ui.js", "terminal-renderer.bundle.mjs"].map(name => [fixtureURL + "assets/js/" + name, read("assets/js/" + name)]));
const fixture = '<!doctype html><html data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,"><style>' + styles + '</style></head><body><div class="computer"><header class="desktop-menubar"><span>Tang OS</span><div class="start-control"><button id="start-button">Settings</button><div class="start-menu" id="start-menu" hidden><button>Settings</button></div></div></header><main class="desktop" id="desktop">' + read("_includes/crypto-workbench.html") + '<div id="desktop-announcement" class="sr-only"></div></main><footer class="taskbar scene-dock-wrap"><nav class="scene-dock"><button class="scene-app" data-open="workbench" aria-controls="window-workbench"><span data-desktop-name="workbench">Terminal</span></button></nav><div id="task-list" hidden></div></footer></div></body></html>';

async function launch(t) {
  const browser = await chromium.launch({ channel: process.env.TERMINAL_BROWSER_CHANNEL || "chrome", headless: true });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  const page = await context.newPage(), errors = [], unexpected = [], requests = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    const url = request.url(); requests.push(url);
    if (url !== fixtureURL && !assets.has(url)) unexpected.push(url);
  });
  await page.route("**/*", route => {
    const url = route.request().url();
    if (url === fixtureURL) return route.fulfill({ contentType: "text/html", body: fixture });
    if (assets.has(url)) return route.fulfill({ contentType: "text/javascript", body: assets.get(url) });
    return route.abort("blockedbyclient");
  });
  await page.goto(fixtureURL);
  await page.evaluate(() => {
    let language = "en";
    window.TangDesktopWorld = { getLanguage: () => language, setLanguage(value) {
      language = value; dispatchEvent(new CustomEvent("tang:world-language-changed", { detail: { language } }));
    } };
  });
  await page.addScriptTag({ content: shell });
  await page.addScriptTag({ url: fixtureURL + "assets/js/terminal-engine.js" });
  await page.addScriptTag({ url: fixtureURL + "assets/js/terminal-ui.js" });
  assert.equal(requests.some(url => url.endsWith(".bundle.mjs")), false, "renderer remains unloaded while hidden");
  await page.locator('[data-open="workbench"]').click();
  await page.waitForFunction(() => document.activeElement?.classList.contains("xterm-helper-textarea"));
  return { page, errors, unexpected, requests };
}
const screen = page => page.locator(".xterm-rows").evaluate(el => Array.from(el.children, row => row.textContent).join("\n"));
async function flush(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
async function run(page, line) {
  await page.keyboard.insertText(line); await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.getElementById("cli-terminal").getAttribute("aria-busy") === "false");
  await flush(page);
  return screen(page);
}
async function assertSandbox(page, errors, unexpected) {
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), []);
  assert.deepEqual(await page.evaluate(() => Object.keys(sessionStorage)), []);
  assert.deepEqual(unexpected, []); assert.deepEqual(errors, []);
}

test("xterm grid runs real commands and crypto using only local static assets", { skip: !browserEnabled }, async t => {
  const { page, errors, unexpected, requests } = await launch(t);
  assert.equal(await page.locator("#cli-terminal form, #cli-terminal button").count(), 0);
  assert.match(await run(page, "pwd"), /\/home\/guest/);
  await run(page, "printf 'hello\\nworld\\n' > message");
  assert.match(await run(page, "cat message | grep world"), /world/);
  assert.match(await run(page, "printf abc | openssl dgst -sha256"), /ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad/);
  assert.match(await run(page, "printf '\\x00\\xff' | openssl base64 -A"), /AP8=/);
  const options = " -aes-256-cbc -K " + "01".repeat(32) + " -iv " + "02".repeat(16);
  await run(page, "printf 'roundtrip' | openssl enc" + options + " -out encrypted");
  assert.match(await run(page, "openssl enc" + options + " -d -in encrypted"), /roundtrip/);
  assert.match(await run(page, "openssl enc -aes-256-gcm"), /unsupported option/);
  assert.match(await run(page, "printf '\\x1b]52;c;SECRET\\x07'"), /\\x1b\]52;c;SECRET\\x07/);
  assert.equal(await page.title(), "", "terminal output cannot change the page title");
  assert.equal(requests.filter(url => url.endsWith(".bundle.mjs")).length, 1);
  await assertSandbox(page, errors, unexpected);
});

test("editing, captured paste and cancellation preserve the virtual session", { skip: !browserEnabled }, async t => {
  const { page, errors, unexpected, requests } = await launch(t);
  await page.keyboard.insertText("echo ac"); await page.keyboard.press("ArrowLeft");
  assert.match(await run(page, "b"), /abc/);
  await page.locator(".xterm-helper-textarea").evaluate(el => {
    const data = new DataTransfer(); data.setData("text/plain", "echo first\nmkdir unintended\n");
    el.dispatchEvent(new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: data }));
  });
  assert.equal(await page.locator("#cli-terminal").getAttribute("aria-busy"), "false");
  await page.keyboard.press("Enter"); await flush(page);
  assert.match(await run(page, "ls unintended"), /no such file/);
  await run(page, "echo original > result");
  await page.evaluate(() => {
    const original = crypto.subtle.digest.bind(crypto.subtle);
    window.restoreDigest = () => { crypto.subtle.digest = original; };
    crypto.subtle.digest = (...args) => new Promise(resolve => {
      window.releaseDigest = async () => resolve(await original(...args));
    });
  });
  await page.keyboard.insertText("printf abc | openssl dgst -sha512 -out result");
  await page.keyboard.press("Enter"); await page.waitForFunction(() => typeof releaseDigest === "function");
  await page.keyboard.press("Control+c");
  assert.equal(await page.locator("#cli-terminal").getAttribute("aria-busy"), "false");
  await page.evaluate(async () => { await releaseDigest(); restoreDigest(); });
  assert.match(await run(page, "cat result"), /original/);
  await page.keyboard.press("Control+l"); await flush(page);
  assert.doesNotMatch(await screen(page), /original/);
  await page.locator('[data-close="workbench"]').click();
  await page.locator('[data-open="workbench"]').click();
  await page.waitForFunction(() => document.activeElement?.classList.contains("xterm-helper-textarea"));
  assert.match(await run(page, "cat result"), /original/);
  assert.equal(requests.filter(url => url.endsWith(".bundle.mjs")).length, 1);
  await assertSandbox(page, errors, unexpected);
});

test("grid fits light/dark desktop and narrow or short viewports", { skip: !browserEnabled }, async t => {
  const { page, errors, unexpected } = await launch(t);
  const colors = new Map();
  for (const [width, height] of [[1280, 900], [390, 844], [320, 568], [844, 390]]) {
    await page.setViewportSize({ width, height });
    for (const theme of ["light", "dark"]) {
      await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
      for (const language of ["en", "zh"]) {
        await page.evaluate(language => TangDesktopWorld.setLanguage(language), language); await flush(page);
        const metrics = await page.locator("#cli-terminal").evaluate(el => {
          const r = el.getBoundingClientRect(), grid = el.querySelector(".xterm-screen").getBoundingClientRect();
          return { fits: grid.width <= r.width + 1 && grid.height <= r.height + 1,
            color: getComputedStyle(el).color, font: parseFloat(getComputedStyle(el.querySelector("textarea")).fontSize) };
        });
        assert.equal(metrics.fits, true, theme + " grid fits " + width + "x" + height);
        assert.ok(metrics.font >= 16); colors.set(theme, metrics.color);
      }
    }
  }
  assert.notEqual(colors.get("light"), colors.get("dark"));
  await assertSandbox(page, errors, unexpected);
});
