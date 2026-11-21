const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');

test('the fixed dock contains the 5 desktop apps and the right-hand portal chooser without games', () => {
  const index = read('retro/desktop/index.html');
  const taskbar = index.split('<footer class="taskbar scene-dock-wrap">')[1].split('</footer>')[0];
  const [dock, overlay] = taskbar.split('</nav>');
  const ids = [...dock.matchAll(/data-open="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(ids, ['world', 'welcome', 'research', 'personal', 'workbench']);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(dock.includes('aria-controls="window-' + id + '"'));
  assert.doesNotMatch(dock, /data-open="(?:games|permutations|pattern-lock|resume)"/);
  assert.match(dock, /id="dock-portal-button"/);
  assert.doesNotMatch(dock, /id="dock-portal-menu"/, 'the chooser must escape the scrolling Dock');
  assert.match(overlay, /id="dock-portal-menu"/);
  assert.match(overlay, /Academic Homepage/);
  assert.match(overlay, /Personal Blog/);
  assert.match(index, /<span class="os-brand">/);
  assert.doesNotMatch(index, /<a[^>]*class="os-brand"/);
});

test('retired dock ordering operations and storage cannot override the fixed order', () => {
  const shell = read('assets/js/scene-shell.js');
  assert.doesNotMatch(shell, /restoreOrder|shuffleOrder|tang-dock-order-v1|scene-dock-(?:shuffle|restore|status)/);
  assert.doesNotMatch(read('retro/desktop/index.html'), /id="scene-dock-(?:shuffle|restore|status)"/);
});
