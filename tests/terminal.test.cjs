const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
if (!globalThis.crypto?.subtle) Object.defineProperty(globalThis, "crypto", { value: crypto.webcrypto });
const engine = require("../assets/js/terminal-engine.js");
const { createSession, text, hex } = engine;
async function ok(session, line) {
  const result = await session.execute(line);
  assert.equal(result.status, 0, line + ": " + result.stderr);
  return result.stdout;
}
async function bad(session, line, pattern) {
  const result = await session.execute(line);
  assert.notEqual(result.status, 0, line);
  if (pattern) assert.match(result.stderr, pattern);
  return result;
}
test("quotes, escapes, literal syntax, pipes and redirection", async () => {
  const s = createSession();
  assert.equal(text(await ok(s, "pwd")), "/home/guest\n");
  await ok(s, "printf '%s\\n' 'a b' \"c d\" e\\ f > \"a file\"");
  assert.equal(text(await ok(s, 'cat "a file"')), "a b\nc d\ne f\n");
  await ok(s, "echo 'literal | > $HOME' >> 'a file'");
  assert.equal(text(await ok(s, 'cat "a file" | tail -n 1')), "literal | > $HOME\n");
  assert.equal(text(await ok(s, "printf '%s' ''")), "");
  assert.equal(text(await ok(s, "printf 'a|b>c'")), "a|b>c");
  assert.equal(text(await ok(s, "printf '%s' '\\n'")), "\\n");
  for (const line of ["echo 'oops", "echo ok |", "echo ok >", "echo ok && pwd", "echo $HOME", "echo *", "cat < file", "echo one; pwd", "echo one\necho two", "echo one 2>errors"]) await bad(s, line);
  await ok(s, 'printf "2">two');
  assert.equal(text(await ok(s, "cat two")), "2");
});
test("virtual filesystem operations, protected roots and isolated sessions", async () => {
  const s = createSession();
  await ok(s, "mkdir -p work/nested");
  await ok(s, "cd work/nested");
  await ok(s, "printf hello > message");
  await ok(s, "cp message ../copy");
  await ok(s, "mv ../copy ../moved");
  assert.equal(text(await ok(s, "cat ../moved")), "hello");
  await ok(s, "cd ~");
  await ok(s, "cp -r work duplicate");
  assert.equal(text(await ok(s, "cat duplicate/nested/message")), "hello");
  await ok(s, "touch duplicate/empty");
  await ok(s, "touch .hidden");
  assert.doesNotMatch(text(await ok(s, "ls")), /\.hidden/);
  assert.match(text(await ok(s, "ls -a")), /\.hidden/);
  await bad(s, "cp -r work work/child", /itself/);
  await bad(s, "rm work", /directory/);
  await ok(s, "rm -r work");
  await bad(s, "cat work/nested/message", /no such/);
  for (const value of ["/", "/home", "/home/guest", "."]) await bad(s, "rm -rf " + value, /protected/);
  await bad(s, "mv /home /tmp", /protected/);
  await bad(s, "cat /etc/passwd", /no such/);
  await bad(s, "touch missing/child", /parent/);
  await bad(createSession(), "cat duplicate/nested/message", /no such/);
  await ok(s, "cd ../../../../..");
  assert.equal(s.cwd, "/");
});
test("head, tail, wc and fixed grep", async () => {
  const s = createSession();
  await ok(s, "printf 'One\\n\\nthree\\nfour' > lines");
  assert.equal(text(await ok(s, "head -n 2 lines")), "One\n\n");
  assert.equal(text(await ok(s, "tail -n 2 lines")), "three\nfour");
  assert.equal(text(await ok(s, "tail -c 2 lines")), "ur");
  assert.equal(text(await ok(s, "head -n 0 lines")), "");
  assert.equal(text(await ok(s, "wc lines")), "3 3 15 lines\n");
  assert.equal(text(await ok(s, "grep -in one lines")), "1:One\n");
  assert.equal(text(await ok(s, "grep -vc three lines")), "3\n");
  assert.equal(text(await ok(s, "printf 'x.y' | grep -F '.'")), "x.y\n");
  await bad(s, "grep '.*' lines", /regular expressions/);
  const noMatch = await s.execute("grep absent lines");
  assert.equal(noMatch.status, 1); assert.equal(noMatch.stderr, "");
  assert.equal(text(await ok(s, "printf 'a\\nb\\n' | tail -n 1")), "b\n");
  assert.equal(text(await ok(s, "printf '你好' | wc -c")), "6\n");
});
test("SHA-256/384/512 independently known digests", async () => {
  const s = createSession();
  for (const algorithm of ["sha256", "sha384", "sha512"]) {
    const expected = crypto.createHash(algorithm).update("abc").digest("hex");
    assert.equal(hex(await ok(s, "printf abc | openssl dgst -" + algorithm + " -binary")), expected);
  }
  assert.equal(text(await ok(s, "printf abc | openssl dgst -sha256")), "SHA256(stdin)= ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\n");
  await ok(s, "printf abc > message");
  await ok(s, "openssl dgst -sha384 -binary -out digest message");
  assert.equal(hex(await ok(s, "cat digest")), crypto.createHash("sha384").update("abc").digest("hex"));
});
test("HMAC known vector, UTF-8 and empty keys", async () => {
  const s = createSession(), key = "0b".repeat(20);
  assert.equal(hex(await ok(s, "printf 'Hi There' | openssl dgst -sha256 -mac HMAC -macopt hexkey:" + key + " -binary")), "b0344c61d8db38535ca8afceaf0bf12b881dc200c9833da726e9376c2e32cff7");
  for (const algorithm of ["sha256", "sha384", "sha512"]) {
    for (const key of ["secret", "", "钥匙"]) {
      const expected = crypto.createHmac(algorithm, key).update("hello").digest("hex");
      assert.equal(hex(await ok(s, "printf hello | openssl dgst -" + algorithm + " -hmac '" + key + "' -binary")), expected);
    }
  }
});
test("binary-safe bytes, base64 wrapping and virtual input/output", async () => {
  const s = createSession();
  await ok(s, "printf '\\x00\\xff\\x80A\\n' > bytes");
  assert.equal(hex(await ok(s, "cat bytes")), "00ff80410a");
  assert.equal(text(await ok(s, "openssl base64 -A -in bytes")), "AP+AQQo=");
  await ok(s, "openssl base64 -in bytes -out encoded");
  await ok(s, "openssl base64 -d -in encoded -out decoded");
  assert.equal(hex(await ok(s, "cat decoded")), "00ff80410a");
  assert.equal(hex(await ok(s, "cat bytes | openssl base64 -A | openssl base64 -d -A")), "00ff80410a");
  await bad(s, "printf AP+AQQo= | openssl base64 -d", /newline/);
  await bad(s, "printf !!!! | openssl base64 -d -A", /invalid/);
  await bad(s, "printf Zh== | openssl base64 -d -A", /padding/);
  const wrapped = text(await ok(s, "openssl rand -base64 100"));
  assert.equal(wrapped.split("\n")[0].length, 64);
  assert.equal(Buffer.from(wrapped, "base64").length, 100);
  assert.equal(text(await ok(s, "openssl rand -hex 16")).length, 33);
  assert.equal((await ok(s, "openssl rand 32")).length, 32);
});
test("AES-256-CBC matches Node PKCS#7 and NIST first-block vector", async () => {
  const s = createSession(), key = "603deb1015ca71be2b73aef0857d77811f352c073b6108d72d9810a30914dff4";
  const iv = "000102030405060708090a0b0c0d0e0f", opts = " -aes-256-cbc -K " + key + " -iv " + iv;
  const source = Buffer.from("6bc1bee22e409f96e93d7e117393172a", "hex");
  await ok(s, "printf " + source.toString("base64") + " | openssl base64 -d -A > input");
  const cipher = crypto.createCipheriv("aes-256-cbc", Buffer.from(key, "hex"), Buffer.from(iv, "hex"));
  const expected = Buffer.concat([cipher.update(source), cipher.final()]);
  const encrypted = await ok(s, "openssl enc" + opts + " -in input");
  assert.equal(hex(encrypted), expected.toString("hex"));
  assert.equal(hex(encrypted).slice(0, 32), "f58c4c04d6e5f1ba779eabfb5f7bfbd6");
  await ok(s, "openssl enc" + opts + " -in input -a -A -out cipher");
  await ok(s, "openssl enc" + opts + " -d -a -A -in cipher -out recovered");
  assert.equal(hex(await ok(s, "cat recovered")), source.toString("hex"));
  assert.equal(text(await ok(s, "printf hello | openssl enc" + opts + " | openssl enc" + opts + " -d")), "hello");
  assert.equal(text(await ok(s, "printf '' | openssl enc" + opts + " | openssl enc" + opts + " -d")), "");
  await bad(s, "printf broken | openssl enc" + opts + " -d", /decryption failed/);
});
test("unsupported commands, flags, crypto modes and malformed inputs fail", async () => {
  const s = createSession();
  for (const line of ["curl example.com", "sudo ls", "ls --recursive", "cat -n", "echo -e hi", "head -f", "openssl s_client", "openssl unknown -help", "openssl help --bogus", "openssl dgst -md5", "openssl dgst -mac CMAC -macopt key:hi", "openssl rand -hex -base64 4", "openssl rand 65537", "openssl enc -aes-256-gcm", "openssl enc -aes-256-cbc -pass pass:hello", "openssl enc -aes-256-cbc -K xyz -iv aa", "openssl dgst -out", "openssl base64 -e -d"]) await bad(s, line);
  const helpText = text(await ok(s, "help"));
  assert.match(helpText, /^Commands\b/m);
  assert.doesNotMatch(helpText, /\bExamples?:?/i, "bare help omits concrete command examples");
  const helpOpenssl = text(await ok(s, "help openssl"));
  assert.match(helpOpenssl, /^openssl dgst/m);
  assert.match(helpOpenssl, /^Examples:$/m);
  assert.match(helpOpenssl, /openssl rand -hex 16/);
  const helpGrep = text(await ok(s, "help grep"));
  assert.match(helpGrep, /^Examples:$/m);
  assert.match(helpGrep, /grep -in pattern/);
  assert.doesNotMatch(helpText, /Single\/double quotes|reloading clears them|Host commands/);
  assert.match(text(await ok(s, "openssl version")), /not native OpenSSL/);
  await bad(s, "help constructor", /unknown command/);
});
test("theme command lists and selects Aura and Oh-My-Zsh presets cleanly", async () => {
  const s = createSession();
  const listOut = text(await ok(s, "theme list"));
  assert.doesNotMatch(listOut, /\bios\b/i);
  for (const name of ["aura", "robbyrussell", "agnoster", "ys", "pure", "cloud"]) {
    assert.match(listOut, new RegExp("\\b" + name + "\\b"));
  }
  for (const preset of ["aura", "robbyrussell", "agnoster", "ys", "pure", "cloud"]) {
    const res = await s.execute("theme " + preset);
    assert.equal(res.status, 0);
    assert.equal(res.theme, preset);
    assert.match(text(res.stdout), new RegExp(preset));
  }
  await bad(s, "theme nonexistent", /unknown style/);
});
test("failed and cancelled commands cannot commit pending files or state", async () => {
  const s = createSession();
  await bad(s, "echo hi > should-not-exist | unknown");
  await bad(s, "cat should-not-exist", /no such/);
  await ok(s, "echo original > output");
  const pending = s.execute("printf abc | openssl dgst -sha512 -out output");
  s.cancel(); assert.equal((await pending).status, 130);
  assert.equal(text(await ok(s, "cat output")), "original\n");
  const old = s.execute("mkdir cancelled | openssl dgst");
  s.cancel();
  const fresh = s.execute("echo fresh > fresh");
  assert.equal((await old).status, 130);
  assert.equal((await fresh).status, 0);
  await bad(s, "ls cancelled", /no such/);
  assert.equal(text(await ok(s, "cat fresh")), "fresh\n");
});
test("bounded files, filesystem, history and syntax", async () => {
  const s = createSession();
  await bad(s, "echo " + "x".repeat(16384), /line limit/);
  await bad(s, Array(17).fill("cat").join(" | "), /pipeline limit/);
  await bad(s, "touch " + "x".repeat(256), /path too long/);
  await bad(s, "touch " + Array.from({ length: 253 }, (_, i) => "f" + i).join(" "), /256 entries/);
  assert.equal(text(await ok(s, "ls")), "");
  await ok(s, "openssl rand -out big 65536");
  await ok(s, "cat big big big big > maximum");
  await bad(s, "cat big >> maximum", /byte limit/);
  assert.equal(text(await ok(s, "wc -c maximum")), "262144 maximum\n");
  await ok(s, "cp maximum another");
  await ok(s, "cp maximum third");
  await bad(s, "cp maximum fourth", /1 MiB/);
  for (let i = 0; i < 205; i++) await ok(s, "echo " + i);
  assert.equal(s.history.length, 200); assert.equal(s.history[0], "echo 5");
});
test("an already-started crypto promise cannot commit after cancellation", async () => {
  const s = createSession();
  await ok(s, "echo original > result");
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  let release, started = false;
  Object.defineProperty(globalThis, "crypto", { configurable: true, value: {
    getRandomValues: crypto.webcrypto.getRandomValues.bind(crypto.webcrypto),
    subtle: { digest() { started = true; return new Promise(resolve => { release = resolve; }); } }
  } });
  try {
    const pending = s.execute("openssl dgst -binary -out result");
    assert.equal(started, true); s.cancel();
    await ok(s, "echo new > newer");
    release(new Uint8Array(32).buffer);
    assert.equal((await pending).status, 130);
    assert.equal(text(await ok(s, "cat result")), "original\n");
    assert.equal(text(await ok(s, "cat newer")), "new\n");
  } finally { Object.defineProperty(globalThis, "crypto", descriptor); }
});
test("production code has no network, host shell, evaluation or persistence", () => {
  for (const file of ["terminal-engine.js", "terminal-ui.js"]) {
    const source = fs.readFileSync(path.join(__dirname, "../assets/js", file), "utf8");
    assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|eval|Function|localStorage|sessionStorage|indexedDB|showOpenFilePicker|require)\s*(?:\(|\.|\[)/);
    assert.doesNotMatch(source, /\b(?:innerHTML|outerHTML|insertAdjacentHTML|document\.write|child_process)\b/);
  }
});
