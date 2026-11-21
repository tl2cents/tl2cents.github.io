/* Optional live name/localization smoke test for the 5-app Tang OS desktop. */
const assert = require('node:assert/strict');
if (process.env.DESKTOP_BROWSER_TESTS !== '1') {
  console.log('SKIP: desktop browser checks require DESKTOP_BROWSER_TESTS=1.');
  process.exit(0);
}
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.WORLD_TEST_URL || 'http://127.0.0.1:4003/retro/desktop/';
const labels = {
  en: { welcome: 'Read Me', research: 'Research', personal: 'About Me', workbench: 'Terminal', world: 'Wallpapers' },
  zh: { welcome: 'Read Me', research: '研究', personal: '个人', workbench: '终端', world: '壁纸' }
};
const fixedOrder = ['world', 'welcome', 'research', 'personal', 'workbench'];
async function ready(page) {
  await page.waitForFunction(() => window.TangWorld && window.TangDesktopLock && window.TangTerminal);
}
async function checkNames(page, language) {
  assert.equal(await page.evaluate(() => TangWorld.getLanguage()), language);
  for (const [id, label] of Object.entries(labels[language])) {
    const names = page.locator('[data-desktop-name="' + id + '"]');
    const count = id === 'workbench' ? 3 : 2;
    assert.equal(await names.count(), count, 'Window and applicable launchers share one name: ' + id);
    assert.deepEqual(await names.allTextContents(), Array(count).fill(label));
    assert.ok((await names.evaluateAll(elements => elements.map(element => element.lang))).every(value => value === language));
    const task = page.locator('#scene-dock .scene-app[data-open="' + id + '"]');
    await page.evaluate(id => TangDesktop.openWindow(id, null, false), id);
    assert.equal(await task.locator('span').first().textContent(), label);
    assert.equal(await task.getAttribute('aria-expanded'), 'true');
    assert.equal(await page.locator('[data-close="' + id + '"]').getAttribute('aria-label'), language === 'zh' ? '关闭' + label : 'Close ' + label);
    await page.evaluate(id => TangDesktop.closeWindow(id), id);
  }
}
async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage(), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await ready(page);
    assert.equal(await page.evaluate(() => TangDesktopLock.isLocked()), true, 'A fresh desktop opens locked');
    await page.evaluate(() => TangDesktopLock.unlock());
    assert.equal(await page.locator('#world-language-toggle').textContent(), '中文');
    assert.equal(await page.locator('#scene-dock [data-desktop-name]').count(), 5);
    assert.equal(await page.locator('#window-games,#window-permutations,#window-resume,#window-pattern-lock').count(), 0);
    assert.equal(await page.locator('.os-window:not([hidden])').count(), 0, 'The scene is unobstructed on startup');
    await checkNames(page, 'en');
    await page.locator('#world-language-toggle').click();
    await checkNames(page, 'zh');
    assert.deepEqual(await page.locator('#scene-dock .scene-app[data-open]').evaluateAll(nodes => nodes.map(node => node.dataset.open)), fixedOrder);
    assert.deepEqual(errors, []);
    await context.close();
    console.log('PASS: English and Chinese labels, fixed Dock order, consistent Terminal names, and locked entry.');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
