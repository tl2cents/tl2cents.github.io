const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
if (!globalThis.crypto?.subtle) Object.defineProperty(globalThis, "crypto", { value: crypto.webcrypto });
const engine = require("../assets/js/terminal-engine.js");
const { createLazyTerminal } = require("../assets/js/terminal-ui.js");
const controllerModule = import("../assets/js/terminal-controller.mjs");
// Pure injected xterm API mock. No browser, canvas, local server or navigation.
async function harness(overrides = {}) {
  let term, fits = 0, visible = true;
  const commands = [], listeners = {};
  const host = {
    attributes: {}, setAttribute(key, value) { this.attributes[key] = value; },
    addEventListener(name, handler) { listeners[name] = handler; },
    removeEventListener(name) { delete listeners[name]; }
  };
  const status = { hidden: true, textContent: "" };
  class MockTerminal {
    constructor(options) { term = this; this.options = options; this.cols = 80; this.writes = []; this.textarea = { setAttribute() {} }; }
    loadAddon() {} open() { this.opened = true; }
    write(value, callback) { this.writes.push(value); callback?.(); }
    onData(handler) { this.data = handler; return { dispose() {} }; }
    attachCustomKeyEventHandler(handler) { this.key = handler; }
    hasSelection() { return !!this.selection; }
    focus() { this.focused = true; } dispose() { this.disposed = true; }
  }
  class MockFit { fit() { fits++; } }
  const realSession = engine.createSession();
  const wrapped = { LIMITS: engine.LIMITS, createSession: () => ({
    get cwd() { return realSession.cwd; }, get history() { return realSession.history; },
    execute(line) { commands.push(line); return overrides.execute ? overrides.execute(line) : realSession.execute(line); },
    cancel() { realSession.cancel(); overrides.cancel?.(); }
  }) };
  const { createTerminalController } = await controllerModule;
  const controller = createTerminalController({
    Terminal: MockTerminal, FitAddon: MockFit, host, status, engine: wrapped,
    visible: () => visible, readStyle: () => ({ getPropertyValue: key => key === "--shell-text" ? "#ededed" : "" }),
    requestFrame: callback => callback()
  });
  return {
    term, host, status, commands, controller,
    get fits() { return fits; }, hide() { visible = false; }, show() { visible = true; },
    paste(value) { let prevented = false; listeners.paste({ clipboardData: { getData: () => value }, preventDefault() { prevented = true; }, stopImmediatePropagation() {} }); return prevented; },
    async run(line) { term.data(line); await term.data("\r"); },
    output() { return term.writes.join(""); }
  };
}
test("real controller wiring uses xterm grid, editable input, history and theme", async () => {
  const h = await harness();
  assert.equal(h.term.opened, true); assert.equal(h.term.options.cursorStyle, "block");
  assert.equal(h.term.options.fontSize, 14); assert.equal(h.term.options.lineHeight, 1.35);
  assert.equal(h.term.options.drawBoldTextInBrightColors, false);
  assert.equal(h.term.options.scrollback, 2000); assert.equal(h.term.options.screenReaderMode, true);
  assert.equal(h.term.options.allowProposedApi, false); assert.deepEqual(h.term.options.windowOptions, {});
  assert.equal(h.term.options.theme.foreground, "#ededed");
  h.term.data("echo ac"); h.term.data("\x1b[D"); h.term.data("b"); await h.term.data("\r");
  assert.equal(h.commands[0], "echo abc");
  h.term.data("draft"); h.term.data("\x1b[A"); h.term.data("\x1b[B"); await h.term.data("\r");
  assert.equal(h.commands[1], "draft");
  await h.run("mkdir work"); await h.run("cd work");
  assert.match(h.output().replace(/\x1b\[[0-9;?]*[A-Za-z]/g, ""), /guest:~\/work/);
  assert.match(h.output(), /\x1b\[90mguest:\x1b\[1;32m~\/work\x1b\[0;90m \$ \x1b\[0m/);
  h.controller.focus(); assert.equal(h.term.focused, true);
  const fits = h.fits; h.hide(); h.controller.refresh(); assert.equal(h.fits, fits);
  h.show(); h.controller.focus(); assert.ok(h.fits > fits);
});
test("paste never executes, injected output escapes never reach xterm, and clear preserves files", async () => {
  const h = await harness();
  assert.equal(h.paste("echo first\necho second\r"), true); assert.deepEqual(h.commands, []);
  await h.term.data("\r"); assert.equal(h.commands[0], "echo first echo second ");
  await h.run("printf '\\x1b]52;c;secret\\x07' > escape");
  await h.run("cat escape");
  assert.doesNotMatch(h.output(), /\x1b\]52/); assert.match(h.output(), /\\x1b\]52;c;secret\\x07/);
  await h.run("clear"); assert.match(h.output(), /\x1b\[3J/);
  await h.run("cat escape"); assert.match(h.output(), /\\x1b\]52/);
  h.term.selection = true;
  assert.equal(h.term.key({ type: "keydown", key: "c", ctrlKey: true }), false);
  assert.equal(h.term.key({ type: "keydown", key: "Escape" }), false);
  assert.equal(h.term.key({ type: "keydown", key: "v", metaKey: true }), false);
});
test("Ctrl+C discards stale crypto results and returns the editor to service", async () => {
  let release, cancelled = false;
  const h = await harness({ execute: () => new Promise(resolve => { release = resolve; }), cancel: () => { cancelled = true; } });
  h.term.data("openssl dgst"); const pending = h.term.data("\r");
  assert.equal(h.host.attributes["aria-busy"], "true");
  h.term.data("\x03"); assert.equal(cancelled, true);
  assert.equal(h.host.attributes["aria-busy"], "false");
  const before = h.output();
  release({ stdout: new TextEncoder().encode("STALE"), stderr: "", clear: false });
  await pending; assert.equal(h.output(), before);
  h.term.data("new draft"); assert.match(h.output(), /new draft/);
});
test("lazy loader does not fetch or initialize while hidden and preserves its instance", async () => {
  const panel = { hidden: true }, host = { clientWidth: 600, clientHeight: 400 }, status = {};
  let loads = 0, creates = 0, focuses = 0, refreshes = 0, release;
  const loader = createLazyTerminal({ panel, host, status, engine, load: () => {
    loads++; return new Promise(resolve => { release = resolve; });
  } });
  await loader.focus(); assert.equal(loads, 0);
  panel.hidden = false;
  const first = loader.focus(), duplicate = loader.focus(); assert.equal(loads, 1);
  panel.hidden = true;
  release({ create() { creates++; return { focus() { focuses++; }, refresh() { refreshes++; } }; } });
  await Promise.all([first, duplicate]); assert.equal(creates, 0);
  panel.hidden = false; await loader.focus(); assert.equal(creates, 1); assert.equal(focuses, 1);
  panel.hidden = true; await loader.focus(); panel.hidden = false; await loader.focus();
  assert.equal(creates, 1); assert.equal(loads, 1); assert.equal(focuses, 2);
  loader.refresh(); assert.equal(refreshes, 1);
});
test("zero dimensions and load failures cannot create an unusable terminal", async () => {
  const panel = { hidden: false }, host = { clientWidth: 0, clientHeight: 0 }, status = {};
  let loads = 0;
  const loader = createLazyTerminal({ panel, host, status, engine, load: async () => { loads++; throw new Error("failed"); } });
  await loader.focus(); assert.equal(loads, 0);
  host.clientWidth = 600; host.clientHeight = 400;
  await loader.focus(); assert.equal(loader.initialized, false); assert.match(status.textContent, /could not load/);
  await loader.focus(); assert.equal(loads, 2);
});
test("markup, pinned build and local assets replace the form-like terminal", () => {
  const html = fs.readFileSync(require.resolve("../_includes/crypto-workbench.html"), "utf8");
  const css = fs.readFileSync(require.resolve("../assets/css/terminal.css"), "utf8");
  const pkg = require("../package.json");
  assert.doesNotMatch(html, /<(?:form|input)\b|cli-submit|cli-output/);
  assert.match(html, /id="window-workbench"/); assert.match(html, /id="cli-terminal"/);
  assert.match(css, /xterm-helper-textarea.*font-size: 16px/);
  assert.equal(pkg.dependencies["@xterm/xterm"], "6.0.0");
  assert.equal(pkg.dependencies["@xterm/addon-fit"], "0.11.0");
  assert.ok(fs.statSync(require.resolve("../assets/js/terminal-renderer.bundle.mjs")).size > 100000);
  assert.match(fs.readFileSync(require.resolve("../assets/licenses/xterm.txt"), "utf8"), /MIT|Permission is hereby granted/);
  for (const name of ["terminal-controller.mjs", "terminal-editor.mjs", "terminal-renderer.mjs"]) {
    const source = fs.readFileSync(require.resolve("../assets/js/" + name), "utf8");
    assert.doesNotMatch(source, /\b(?:fetch|WebSocket|XMLHttpRequest|eval|Function|localStorage|sessionStorage|indexedDB)\s*(?:\(|\.|\[)|innerHTML/);
  }
});
test("top-right zsh dropdown, default Aura style, switchable Oh-My-Zsh themes, and blog/Songti typography stacks work end-to-end", async () => {
  const html = fs.readFileSync(require.resolve("../_includes/crypto-workbench.html"), "utf8");
  const shellCss = fs.readFileSync(require.resolve("../assets/css/macos-shell.css"), "utf8");
  const termCss = fs.readFileSync(require.resolve("../assets/css/terminal.css"), "utf8");

  assert.doesNotMatch(html, /cli-theme-bar|Prompt Style|\biOS\b/);
  assert.match(html, /id="window-workbench"[^>]*data-cli-theme="aura"/);
  assert.match(html, /id="cli-shell-trigger"[^>]*aria-haspopup="menu"/);
  assert.match(html, /id="cli-shell-menu"/);
  for (const preset of ["aura", "robbyrussell", "agnoster", "ys", "pure", "cloud"]) {
    assert.match(html, new RegExp('data-cli-theme-choice="' + preset + '"'));
  }
  assert.match(shellCss, /Sitka Text/);
  assert.match(shellCss, /Songti SC/);
  assert.match(termCss, /Songti SC/);

  const selectedViaCli = [];
  const { createTerminalController } = await controllerModule;
  let term;
  const host = {
    dataset: { cliTheme: "aura" },
    attributes: {},
    setAttribute(k, v) { this.attributes[k] = v; },
    addEventListener() {},
    removeEventListener() {},
  };
  class MockTerm {
    constructor(opts) { term = this; this.options = opts; this.cols = 80; this.writes = []; this.textarea = { setAttribute() {} }; }
    loadAddon() {} open() {}
    write(v, cb) { this.writes.push(v); cb?.(); }
    onData(fn) { this.data = fn; return { dispose() {} }; }
    attachCustomKeyEventHandler() {}
    hasSelection() { return false; }
    focus() {} dispose() {}
  }
  class MockFit { fit() {} }

  const ctrl = createTerminalController({
    Terminal: MockTerm,
    FitAddon: MockFit,
    host,
    status: { hidden: true, textContent: "" },
    engine,
    visible: () => true,
    onThemeChange: next => selectedViaCli.push(next),
    readStyle: () => ({ getPropertyValue: () => "" }),
    requestFrame: cb => cb(),
  });

  assert.equal(ctrl.getPreset(), "aura");
  assert.equal(term.options.theme.cursor, "#007aff");
  assert.match(term.writes.join("").replace(/\x1b\[[0-9;?]*[A-Za-z]/g, ""), / aura  ~ ❯ /);

  for (const [preset, expectedPrompt] of [
    ["robbyrussell", /➜  ~ git:\(main\) /],
    ["agnoster", / tang › ~ › /],
    ["ys", /# tang in ~ \$ /],
    ["pure", /~ \(main\) ❯ /],
    ["cloud", /☁  ~ ⚡ /],
  ]) {
    ctrl.setPreset(preset);
    assert.equal(ctrl.getPreset(), preset);
    const plain = term.writes.slice(-4).join("").replace(/\x1b\[[0-9;?]*[A-Za-z]/g, "");
    assert.match(plain, expectedPrompt);
  }

  term.data("theme agnoster");
  await term.data("\r");
  assert.equal(ctrl.getPreset(), "agnoster");
  assert.deepEqual(selectedViaCli, ["agnoster"]);
});
