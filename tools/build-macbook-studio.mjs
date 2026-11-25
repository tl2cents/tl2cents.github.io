import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { writeBundleHashes } from './update-bundle-hashes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dependencies = process.env.THREE_STUDY_DEPENDENCIES || path.join(root, 'node_modules');
const require = createRequire(import.meta.url);
const { build } = require(path.join(dependencies, 'esbuild'));
const three = path.join(dependencies, 'three');
const version = JSON.parse(await readFile(path.join(three, 'package.json'), 'utf8')).version;
if (version !== '0.186.1') throw new Error('Review rendering and GPU tests before changing the pinned Three.js 0.186.1 version.');

const outfile = path.join(root, 'assets/js/macbook-studio.bundle.mjs');
await build({
  entryPoints: [path.join(root, 'assets/js/macbook-studio-renderer.mjs')],
  outfile,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  minify: true,
  legalComments: 'eof',
  nodePaths: [dependencies],
  banner: { js: '/* Hybrid WebGL + CSS3D Tang OS Studio. Three.js 0.186.1, MIT; see /assets/licenses/three.txt. */' },
});
const bytes = await readFile(outfile);
await writeBundleHashes();
console.log(JSON.stringify({ three: version, bytes: bytes.length, gzipBytes: gzipSync(bytes).length }));
