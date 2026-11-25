import { createRequire } from "node:module";
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import path from "node:path";
import { writeBundleHashes } from "./update-bundle-hashes.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const { build } = require("esbuild");
const dependencies = path.join(root, "node_modules");
const packages = [["@xterm/xterm", "6.0.0"], ["@xterm/addon-fit", "0.11.0"]];
let notices = "Locally bundled xterm.js Terminal renderer\nhttps://github.com/xtermjs/xterm.js\n\n";
for (const [name, expected] of packages) {
  const directory = path.join(dependencies, name);
  const { version } = JSON.parse(await readFile(path.join(directory, "package.json"), "utf8"));
  if (version !== expected) throw new Error("Review terminal safety and editor tests before changing " + name + " " + expected);
  notices += name + " " + version + "\n" + await readFile(path.join(directory, "LICENSE"), "utf8") + "\n";
}
await mkdir(path.join(root, "assets/vendor/xterm"), { recursive: true });
await mkdir(path.join(root, "assets/licenses"), { recursive: true });
await copyFile(path.join(dependencies, "@xterm/xterm/css/xterm.css"), path.join(root, "assets/vendor/xterm/xterm.css"));
await writeFile(path.join(root, "assets/licenses/xterm.txt"), notices);
const outfile = path.join(root, "assets/js/terminal-renderer.bundle.mjs");
await build({
  entryPoints: [path.join(root, "assets/js/terminal-renderer.mjs")], outfile,
  bundle: true, format: "esm", platform: "browser", target: ["es2022"],
  minify: true, legalComments: "eof",
  banner: { js: "/* Local @xterm/xterm 6.0.0 + @xterm/addon-fit 0.11.0; MIT notices: /assets/licenses/xterm.txt. */" }
});
const bytes = await readFile(outfile);
await writeBundleHashes();
console.log(JSON.stringify({ xterm: "6.0.0", fit: "0.11.0", bytes: bytes.length, gzipBytes: gzipSync(bytes).length }));
