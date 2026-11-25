import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function shortHash(relPaths) {
  const hash = createHash('sha256');
  for (const rel of relPaths) {
    try {
      hash.update(await readFile(path.join(root, rel)));
    } catch (_) {}
  }
  return hash.digest('hex').slice(0, 12);
}

export async function writeBundleHashes() {
  const [macbookStudio, pixiStudy, terminalRenderer] = await Promise.all([
    shortHash(['assets/js/macbook-studio.bundle.mjs']),
    shortHash(['assets/js/pixi-study-loader.js', 'assets/js/pixi-study.bundle.mjs']),
    shortHash(['assets/js/terminal-ui.js', 'assets/js/terminal-renderer.bundle.mjs', 'assets/vendor/xterm/xterm.css']),
  ]);
  const liquid = [
    `{%- assign studio_bundle_v = "${macbookStudio}" -%}`,
    `{%- assign pixi_bundle_v = "${pixiStudy}" -%}`,
    `{%- assign terminal_bundle_v = "${terminalRenderer}" -%}`,
    '',
  ].join('\n');
  await writeFile(path.join(root, '_includes/bundle-hashes.liquid'), liquid, 'utf8');
  return { macbookStudio, pixiStudy, terminalRenderer };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await writeBundleHashes();
}
