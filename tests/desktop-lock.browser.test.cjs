const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { canAppend, slope, SLOPE_COLORS } = require("../assets/js/lock-pattern.js");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const root = path.resolve(__dirname, "..");
// Solutions exist only in test memory. Production modules contain a validator, not a stored answer.
function winningPaths() {
  const found = [];
  function search(prefix, slopes) {
    if (prefix.length === 9) { found.push(prefix); return; }
    for (let point = 1; point <= 9; point++) {
      if (!canAppend(prefix, point).allowed) continue;
      const direction = prefix.length ? slope(prefix.at(-1), point) : null;
      if (direction && slopes.has(direction)) continue;
      search([...prefix, point], direction ? new Set([...slopes, direction]) : slopes);
    }
  }
  search([], new Set()); return found;
}
const wins = winningPaths();
const include = fs.readFileSync(path.join(root, "_includes/desktop-lock.html"), "utf8");
const clean = value => value.replace(/\{\{ '([^']+)' \| relative_url \}\}/g, "$1").replace(/\{\{ blog_url \}\}/g, "https://blog.tang.cat/");
const fixture = `<!doctype html><html lang="en" data-desktop-locked="true"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>
try { document.documentElement.dataset.desktopLocked = String(sessionStorage.getItem('tang-desktop-locked-v1') === '1' || sessionStorage.getItem('tang-desktop-unlocked-v1') !== '1'); } catch(_) {}
document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
document.documentElement.dataset.motion = 'reduced';
</script><style>
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;font:14px/1.6 -apple-system,BlinkMacSystemFont,sans-serif;background:#879889 url('/art.webp') center/cover fixed}button,a{touch-action:manipulation}button{cursor:pointer}.icon-library{position:absolute;width:0;height:0;overflow:hidden}
:root{--shell-surface:#f9fafb;--shell-secondary:#edf0f2;--shell-text:#232b31;--shell-muted:#596770;--shell-border:#d5dce0;--shell-focus:#267064;--shell-selection:#e0ebe7}
:root[data-theme=dark]{--shell-surface:#20282d;--shell-secondary:#29343a;--shell-text:#e7ecef;--shell-muted:#a9b8c1;--shell-border:#3f4c55;--shell-focus:#b0d4c9;--shell-selection:#344a45}
.desktop-menubar{height:56px;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:0 22px;background:var(--shell-surface);color:var(--shell-text)}.desktop-menubar a{color:inherit;font-size:12px}.desktop-menubar nav{display:flex;gap:18px;align-items:center}#desktop{height:calc(100dvh - 56px)}
.taskbar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:10px;padding:10px;background:var(--shell-surface);border-radius:18px}.scene-app{min-height:44px;border:0;background:var(--shell-secondary);color:var(--shell-text);border-radius:10px;padding:9px 16px}
</style></head><body><div class="computer"><header class="desktop-menubar"><strong>Tang OS</strong><nav><a href="/">Academic</a><a href="https://blog.tang.cat/">Blog</a><button id="world-language-toggle">中文</button><div class="start-control"><button id="start-button">Settings</button></div></nav></header><main id="desktop"><button id="underlying-control">Underlying app</button></main><footer class="taskbar"><button class="scene-app" data-open="welcome">Read me</button><button data-desktop-relock>Lock screen</button></footer></div>${clean(include)}<script>
let locale = 'en'; window.openedApps = [];
window.TangDesktopWorld = {getLanguage:()=>locale,setLanguage:value=>{locale=value;dispatchEvent(new CustomEvent('tang:world-language-changed',{detail:{language:value}}));}};
window.TangDesktop = {getLanguage:()=>locale,openWindow(id){if(window.TangDesktopLock?.isLocked() || document.documentElement.dataset.desktopLocked === 'true') return;openedApps.push(id);}};
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>TangDesktop.openWindow(button.dataset.open)));
</script></body></html>`;
async function boot(page) {
  await page.route("http://lock.local/**", route => {
    const pathname = new URL(route.request().url()).pathname;
    if (pathname === "/art.webp") return route.fulfill({ contentType: "image/webp", path: path.join(root, "assets/images/atlas-refined/present.webp") });
    if (pathname === "/assets/images/lock-landscape.jpg") return route.fulfill({ contentType: "image/jpeg", path: path.join(root, "assets/images/lock-landscape.jpg") });
    return route.fulfill({ contentType: "text/html", body: fixture });
  });
  await page.goto("http://lock.local/");
  await page.addStyleTag({ path: path.join(root, "assets/css/desktop-lock.css") });
  const sprite = process.env.LOCK_ICON_SPRITE || path.join(root,"_includes/scene-icons.svg");
  if (fs.existsSync(sprite)) await page.locator("body").evaluate((body,markup)=>body.insertAdjacentHTML("afterbegin",markup),fs.readFileSync(sprite,"utf8"));
  for (const script of ["lock-pattern.js", "desktop-lock.js"]) await page.addScriptTag({ path: path.join(root, "assets/js", script) });
  await page.waitForFunction(()=>document.querySelector('.desktop-lock-person img').complete && document.querySelector('.desktop-lock-person img').naturalWidth>0);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
}
async function select(page, points, touch = false) {
  for (const point of points) {
    const locator = page.locator(`[data-pattern-lock="gate"] [data-lock-point="${point}"]`);
    const rect = await locator.boundingBox();
    assert.ok(rect.width >= 43 && rect.height >= 43);
    const x = rect.x + rect.width / 2, y = rect.y + rect.height / 2;
    assert.equal(await locator.evaluate((element, point) => element.contains(document.elementFromPoint(point.x,point.y)), {x,y}), true);
    if (touch) await page.touchscreen.tap(x,y); else await page.mouse.click(x,y);
  }
}
async function snapshot(page, name) {
  if (!process.env.LOCK_SCREENSHOTS) return;
  fs.mkdirSync(process.env.LOCK_SCREENSHOTS, { recursive: true });
  await page.screenshot({ path: path.join(process.env.LOCK_SCREENSHOTS, name + ".png") });
}
test("responsive gate, keyboard focus, recovery, bilingual component, session unlock, and relock", async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const viewport of [{width:1280,height:900},{width:390,height:844},{width:320,height:568},{width:844,height:390}]) for (const colorScheme of ["light","dark"]) {
      const context = await browser.newContext({viewport,colorScheme,hasTouch:true,reducedMotion:"reduce"});
      const page = await context.newPage(), errors=[]; page.on("pageerror",error=>errors.push(error.message));
      await boot(page);
      assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),true);
      assert.equal(await page.locator("#desktop").evaluate(element=>element.inert),true);
      assert.equal(await page.locator("#desktop-lock-title").textContent(),"Lili Tang");
      assert.equal(await page.locator(".desktop-lock-hint").isVisible(),false);
      assert.equal(await page.locator("#desktop-lock-gate .lock-help summary").count(),0,"no invisible help tab stop");
      assert.equal(await page.locator("#desktop-lock-gate .lock-point-number").first().evaluate(element=>getComputedStyle(element).display),"none");
      assert.equal(await page.locator("#desktop-lock-gate .lock-counts").evaluate(element=>getComputedStyle(element).clipPath),"inset(50%)");
      assert.equal(await page.locator("#desktop-lock-gate .lock-status").evaluate(element=>getComputedStyle(element).clipPath),"inset(50%)");
      assert.equal(await page.locator("#desktop-lock-gate .lock-board").evaluate(element=>element.getAttribute("aria-describedby").split(" ").every(id=>document.getElementById(id))),true);
      assert.equal(await page.locator("#desktop-lock-gate .lock-slopes li").count(),8);
      assert.equal(await page.locator("#desktop-lock-gate .lock-slopes li.is-used").count(),0);
      await page.locator("[data-lock-forgot]").click();
      assert.equal(await page.locator(".desktop-lock-hint").textContent(),"Use all nine dots. Give every line a different slope.");
      const hint=await page.locator(".desktop-lock-hint").boundingBox();
      assert.ok(hint.x>=0&&hint.y>=0&&hint.x+hint.width<=viewport.width&&hint.y+hint.height<=viewport.height,"forgotten-password hint fits the viewport");
      await snapshot(page,`${viewport.width}-${colorScheme}-hint`);
      await page.keyboard.press("Escape"); assert.equal(await page.locator(".desktop-lock-hint").isVisible(),false);
      await page.evaluate(()=>TangDesktop.openWindow("welcome"));
      assert.deepEqual(await page.evaluate(()=>openedApps),[]);
      await snapshot(page,`${viewport.width}-${colorScheme}-gate`);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
      const gate = page.locator("#desktop-lock-gate");
      assert.ok((await gate.locator('a').last().boundingBox()).y + (await gate.locator('a').last().boundingBox()).height <= viewport.height, "escape routes are visible without scrolling the initial gate");
      await gate.locator('a').last().focus(); await page.keyboard.press("Tab");
      assert.equal(await gate.locator("[data-lock-theme]").evaluate(element=>document.activeElement===element),true);
      await page.keyboard.press("Shift+Tab");
      assert.equal(await gate.locator('a').last().evaluate(element=>document.activeElement===element),true);
      assert.equal(await gate.locator('a').first().getAttribute("href"),"/");
      assert.equal(await gate.locator('a').last().getAttribute("href"),"https://blog.tang.cat/");
      await page.keyboard.press("Escape"); assert.equal(await gate.isVisible(),true);
      await select(page,[1,3],true);
      assert.deepEqual(await page.evaluate(()=>TangDesktopLock.getGatePoints()),[1]);
      assert.match(await gate.locator(".lock-status").textContent(),/point 2/);
      await gate.locator('[data-lock-action="undo"]').click();
      await select(page,[1,2,3],true);
      assert.match(await gate.locator(".lock-status").textContent(),/repeated/);
      assert.equal(await gate.locator('.lock-slopes [data-lock-slope="0"]').getAttribute("aria-label"),"Slope 0: repeated 2 times");
      assert.equal(await gate.locator('.lock-slopes li.is-used').count(),1,"a repeated direction never lights another indicator");
      const repeatedColors=await gate.locator('.lock-lines g line').evaluateAll(lines=>lines.map(line=>getComputedStyle(line).stroke));
      const indicatorColor=await gate.locator('.lock-slopes [data-lock-slope="0"]').evaluate(element=>getComputedStyle(element).backgroundColor);
      assert.ok(repeatedColors.every(color=>color===indicatorColor),"lines and lit indicator share the same fixed color");
      await gate.locator('[data-lock-action="check"]').click(); assert.equal(await gate.isVisible(),true);
      await gate.locator('[data-lock-action="reset"]').click();
      assert.equal(await page.evaluate(() => document.activeElement?.dataset.lockPoint), "1", "reset returns focus to the board instead of a disabled button");
      await gate.locator('[data-lock-point="1"]').focus();
      await page.keyboard.press("ArrowRight"); await page.keyboard.press("Enter");
      assert.deepEqual(await page.evaluate(()=>TangDesktopLock.getGatePoints()),[2]);
      await page.keyboard.press("Backspace"); assert.deepEqual(await page.evaluate(()=>TangDesktopLock.getGatePoints()),[]);
      const solution = wins[viewport.width % wins.length];
      await select(page,solution,true);
      assert.equal(await gate.locator('.lock-slopes li.is-used').count(),8);
      const palette=await gate.locator('.lock-lines g line').evaluateAll(lines=>lines.map(line=>({slope:line.dataset.lockSlope,color:line.style.getPropertyValue('--lock-slope-color')})));
      palette.forEach(segment=>assert.equal(segment.color,SLOPE_COLORS[segment.slope]));
      const before = await page.evaluate(()=>TangDesktopLock.getGatePoints());
      await gate.locator('[data-lock-language]').click();
      assert.equal(await page.locator("#desktop-lock-title").textContent(),"唐雳雳");
      await gate.locator('[data-lock-forgot]').click();
      assert.equal(await gate.locator('.desktop-lock-hint').textContent(),"连接全部九个点，让每条线的斜率都不同。");
      await gate.locator('[data-lock-forgot]').click();
      await gate.locator('[data-lock-theme]').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'),colorScheme==='dark'?'light':'dark');
      await gate.locator('[data-lock-theme]').click();
      assert.deepEqual(await page.evaluate(()=>TangDesktopLock.getGatePoints()),before);
      await gate.locator('[data-lock-action="check"]').click();
      assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),false);
      assert.equal(await page.locator("#desktop").evaluate(element=>element.inert),false);
      assert.equal(await gate.isVisible(),false);
      assert.deepEqual(await page.evaluate(()=>openedApps),[],"unlock leaves wallpaper and dock unobstructed");
      assert.equal(await page.evaluate(()=>sessionStorage.getItem('tang-desktop-unlocked-v1')),"1");
      await page.locator('[data-desktop-relock]').click();
      assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),true);
      assert.equal(await gate.locator('.desktop-lock-hint').isVisible(),false);
      assert.deepEqual(await page.evaluate(()=>TangDesktopLock.getGatePoints()),[]);
      assert.equal(await page.evaluate(()=>TangDesktopLock.submitPattern([1,2,3])),false);
      await boot(page);
      assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),true,"relock survives reload in this tab");
      assert.equal(await page.evaluate(points=>TangDesktopLock.submitPattern(points),wins[(viewport.width+1)%wins.length]),true);
      await boot(page);
      assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),false,"unlock survives reload in this tab");
      assert.equal(await page.evaluate(()=>localStorage.getItem('tang-desktop-unlocked-v1')),null,"unlock is never stored permanently");
      assert.deepEqual(errors,[]);
      await context.close();
    }
  } finally { await browser.close(); }
});
test("continuous pointer drawing has a live preview and clears it on release or cancellation", async () => {
  const browser = await chromium.launch({ channel:"chrome",headless:true });
  try {
    const page = await browser.newPage({viewport:{width:1280,height:900}}); await boot(page);
    const solution=wins[0], board=page.locator('[data-pattern-lock="gate"] .lock-board');
    const center=async point=>{const r=await page.locator(`[data-pattern-lock="gate"] [data-lock-point="${point}"]`).boundingBox();return{x:r.x+r.width/2,y:r.y+r.height/2};};
    const first=await center(solution[0]); await page.mouse.move(first.x,first.y); await page.mouse.down();
    for(const point of solution.slice(1)){const p=await center(point);await page.mouse.move(p.x,p.y,{steps:8});}
    assert.deepEqual(await page.evaluate(()=>TangDesktopLock.getGatePoints()),solution);
    assert.equal(await board.locator('.lock-preview').evaluate(element=>getComputedStyle(element).display!=='none'),true);
    await page.mouse.up(); assert.equal(await board.locator('.lock-preview').evaluate(element=>getComputedStyle(element).display),'none');
    await page.locator('[data-pattern-lock="gate"] [data-lock-action="reset"]').click();
    await page.mouse.move(first.x,first.y); await page.mouse.down();
    await board.dispatchEvent('pointercancel',{pointerId:1,pointerType:'mouse'});
    assert.equal(await board.locator('.lock-preview').evaluate(element=>getComputedStyle(element).display),'none');
    await page.mouse.up();
  } finally {await browser.close();}
});
test("unavailable session storage keeps recovery and in-memory unlocking usable", async () => {
  const browser = await chromium.launch({channel:"chrome",headless:true});
  try {
    const page = await browser.newPage();
    await page.addInitScript(()=>Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Storage disabled','SecurityError');}}));
    await boot(page); assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),true);
    assert.equal(await page.evaluate(points=>TangDesktopLock.submitPattern(points),wins[0]),true);
    assert.equal(await page.evaluate(()=>TangDesktopLock.isLocked()),false);
    await page.evaluate(()=>TangDesktopLock.relock());
    assert.equal(await page.locator('#desktop-lock-gate').isVisible(),true);
  } finally {await browser.close();}
});
