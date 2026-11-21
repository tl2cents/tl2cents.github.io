import { createEditor, outputText, safeText } from "./terminal-editor.mjs";

const ERASE = "\r\x1b[2K", WRAP_ON = "\x1b[?7h";
const TERMINAL_FONT = '"SF Mono", "SFMono-Regular", "JetBrains Mono", Menlo, Monaco, Consolas, "TangArtSongti", "Songti SC", "STSong", "Noto Serif CJK SC", monospace';

const OH_MY_ZSH_PALETTES = Object.freeze({
  auraLight: {
    background: "#f6f8fc",
    foreground: "#1c2030",
    cursor: "#007aff",
    cursorAccent: "#ffffff",
    selectionBackground: "rgba(0, 122, 255, 0.18)",
    selectionInactiveBackground: "rgba(0, 122, 255, 0.10)",
    black: "#1c2030",
    red: "#e03131",
    green: "#159957",
    yellow: "#c47d0e",
    blue: "#007aff",
    magenta: "#7048e8",
    cyan: "#0c8599",
    white: "#e9edf5",
    brightBlack: "#748096",
    brightRed: "#ff3b30",
    brightGreen: "#22b567",
    brightYellow: "#d9822b",
    brightBlue: "#0a84ff",
    brightMagenta: "#845ef7",
    brightCyan: "#15aabf",
    brightWhite: "#ffffff"
  },
  auraDark: {
    background: "#131620",
    foreground: "#edf1f8",
    cursor: "#0a84ff",
    cursorAccent: "#131620",
    selectionBackground: "rgba(10, 132, 255, 0.30)",
    selectionInactiveBackground: "rgba(10, 132, 255, 0.16)",
    black: "#1e2230",
    red: "#ff5f56",
    green: "#30d158",
    yellow: "#ffd60a",
    blue: "#0a84ff",
    magenta: "#bf5af2",
    cyan: "#64d2ff",
    white: "#dde3ef",
    brightBlack: "#7d889d",
    brightRed: "#ff6961",
    brightGreen: "#4ae070",
    brightYellow: "#ffe047",
    brightBlue: "#409cff",
    brightMagenta: "#da8fff",
    brightCyan: "#82dcff",
    brightWhite: "#ffffff"
  },
  robbyrussell: {
    background: "#191c24",
    foreground: "#e8ecf4",
    cursor: "#5af78e",
    cursorAccent: "#191c24",
    selectionBackground: "rgba(87, 199, 255, 0.25)",
    selectionInactiveBackground: "rgba(87, 199, 255, 0.14)",
    black: "#212530",
    red: "#ff5c57",
    green: "#5af78e",
    yellow: "#f3f99d",
    blue: "#57c7ff",
    magenta: "#ff6ac1",
    cyan: "#9aedfe",
    white: "#f1f1f0",
    brightBlack: "#788196",
    brightRed: "#ff6e67",
    brightGreen: "#69ff94",
    brightYellow: "#ffffa5",
    brightBlue: "#6fcOff".replace("O", "0"),
    brightMagenta: "#ff92df",
    brightCyan: "#a4ffff",
    brightWhite: "#ffffff"
  },
  agnoster: {
    background: "#0f1923",
    foreground: "#d8e4ec",
    cursor: "#2aa198",
    cursorAccent: "#0f1923",
    selectionBackground: "rgba(38, 139, 210, 0.28)",
    selectionInactiveBackground: "rgba(38, 139, 210, 0.15)",
    black: "#073642",
    red: "#dc322f",
    green: "#859900",
    yellow: "#b58900",
    blue: "#268bd2",
    magenta: "#d33682",
    cyan: "#2aa198",
    white: "#eee8d5",
    brightBlack: "#657b83",
    brightRed: "#f0544c",
    brightGreen: "#9ec400",
    brightYellow: "#d8a600",
    brightBlue: "#4da3e4",
    brightMagenta: "#e26aa5",
    brightCyan: "#43c5ba",
    brightWhite: "#fdf6e3"
  },
  ys: {
    background: "#1a1b26",
    foreground: "#c0caf5",
    cursor: "#7aa2f7",
    cursorAccent: "#1a1b26",
    selectionBackground: "rgba(122, 162, 247, 0.26)",
    selectionInactiveBackground: "rgba(122, 162, 247, 0.15)",
    black: "#15161e",
    red: "#f7768e",
    green: "#9ece6a",
    yellow: "#e0af68",
    blue: "#7aa2f7",
    magenta: "#bb9af7",
    cyan: "#7dcfff",
    white: "#a9b1d6",
    brightBlack: "#565f89",
    brightRed: "#ff899d",
    brightGreen: "#afd67a",
    brightYellow: "#f0c27b",
    brightBlue: "#8db0ff",
    brightMagenta: "#c7a9ff",
    brightCyan: "#97dbff",
    brightWhite: "#e2e8ff"
  },
  pure: {
    background: "#191724",
    foreground: "#e0def4",
    cursor: "#c4a7e7",
    cursorAccent: "#191724",
    selectionBackground: "rgba(196, 167, 231, 0.24)",
    selectionInactiveBackground: "rgba(196, 167, 231, 0.14)",
    black: "#26233a",
    red: "#eb6f92",
    green: "#9ccfd8",
    yellow: "#f6c177",
    blue: "#31748f",
    magenta: "#c4a7e7",
    cyan: "#ebbcba",
    white: "#e0def4",
    brightBlack: "#6e6a86",
    brightRed: "#f28ba8",
    brightGreen: "#b4dfe6",
    brightYellow: "#f9d094",
    brightBlue: "#569fba",
    brightMagenta: "#d5bef2",
    brightCyan: "#f3cdc8",
    brightWhite: "#ffffff"
  },
  cloud: {
    background: "#1e2430",
    foreground: "#e5ecf6",
    cursor: "#88c0d0",
    cursorAccent: "#1e2430",
    selectionBackground: "rgba(136, 192, 208, 0.26)",
    selectionInactiveBackground: "rgba(136, 192, 208, 0.14)",
    black: "#2b3343",
    red: "#bf616a",
    green: "#a3be8c",
    yellow: "#ebcb8b",
    blue: "#81a1c1",
    magenta: "#b48ead",
    cyan: "#88c0d0",
    white: "#e5e9f0",
    brightBlack: "#7b88a1",
    brightRed: "#d57780",
    brightGreen: "#b5d19c",
    brightYellow: "#f5d89c",
    brightBlue: "#96b5d6",
    brightMagenta: "#c8a2c1",
    brightCyan: "#9fd6e6",
    brightWhite: "#f8fafc"
  }
});

const SUPPORTED_PRESETS = new Set(["aura", "robbyrussell", "agnoster", "ys", "pure", "cloud"]);
function normalizePreset(raw) {
  if (raw === "ios") return "aura";
  return SUPPORTED_PRESETS.has(raw) ? raw : "";
}

export function createTerminalController({
  Terminal,
  FitAddon,
  host,
  status,
  engine,
  readStyle,
  visible,
  requestFrame = requestAnimationFrame,
  onThemeChange
}) {
  const session = engine.createSession(), editor = createEditor(engine.LIMITS.line);
  let activePreset = normalizePreset(host?.dataset?.cliTheme);
  if (activePreset && typeof session.setTheme === "function") session.setTheme(activePreset);

  const term = new Terminal({
    cols: 80, rows: 24, fontFamily: TERMINAL_FONT,
    fontSize: 14, lineHeight: 1.35, fontWeight: 400, fontWeightBold: 600,
    drawBoldTextInBrightColors: false, letterSpacing: 0, cursorStyle: "block",
    cursorInactiveStyle: "outline", cursorBlink: false, scrollback: 2000,
    screenReaderMode: true, minimumContrastRatio: 4.5, allowProposedApi: false,
    allowTransparency: false, altClickMovesCursor: false, convertEol: false,
    ignoreBracketedPasteMode: false, scrollOnUserInput: true, smoothScrollDuration: 0,
    windowOptions: {}, linkHandler: { activate() {} }, logLevel: "off"
  });
  const fitAddon = new FitAddon();
  term.loadAddon(fitAddon);
  let busy = false, revision = 0, scheduled = false, disposed = false;
  const disposables = [];

  function shortDir() {
    return session.cwd.replace(/^\/home\/guest(?=\/|$)/, "~");
  }
  function baseDir() {
    const dir = shortDir();
    if (dir === "~" || dir === "/") return dir;
    const idx = dir.lastIndexOf("/");
    return idx >= 0 ? dir.slice(idx + 1) : dir;
  }

  function prompt() {
    const dir = shortDir();
    const base = baseDir();
    switch (activePreset) {
      case "aura": return " aura  " + dir + " ❯ ";
      case "robbyrussell": return "➜  " + base + " git:(main) ";
      case "agnoster": return " tang › " + dir + " › ";
      case "ys": return "# tang in " + dir + " $ ";
      case "pure": return dir + " (main) ❯ ";
      case "cloud": return "☁  " + base + " ⚡ ";
      default: return "guest:" + dir + " $ ";
    }
  }

  function styledPrompt(value) {
    // Only app-owned ANSI supplies hierarchy; the path is sanitized before use,
    // and printable character count stays 1:1 with `value` for exact cursor placement.
    const clean = safeText(value, false);
    if (activePreset === "aura" && clean.startsWith(" aura  ") && clean.endsWith(" ❯ ")) {
      return "\x1b[44;97;1m aura \x1b[0m \x1b[1;34m" + clean.slice(7, -3) + "\x1b[0m \x1b[1;32m❯\x1b[0m ";
    }
    if (activePreset === "robbyrussell" && clean.startsWith("➜  ") && clean.endsWith(" git:(main) ")) {
      return "\x1b[1;32m➜  \x1b[1;36m" + clean.slice(3, -12) + "\x1b[0m \x1b[1;34mgit:(\x1b[1;31mmain\x1b[1;34m)\x1b[0m ";
    }
    if (activePreset === "agnoster" && clean.startsWith(" tang › ") && clean.endsWith(" › ")) {
      return "\x1b[44;97;1m tang \x1b[46;34m›\x1b[46;30m " + clean.slice(8, -3) + " \x1b[0;36m›\x1b[0m ";
    }
    if (activePreset === "ys" && clean.startsWith("# tang in ") && clean.endsWith(" $ ")) {
      return "\x1b[1;34m#\x1b[0m \x1b[36mtang\x1b[0m \x1b[90min\x1b[0m \x1b[1;33m" + clean.slice(10, -3) + "\x1b[0m \x1b[1;31m$\x1b[0m ";
    }
    if (activePreset === "pure" && clean.endsWith(" (main) ❯ ")) {
      return "\x1b[1;34m" + clean.slice(0, -10) + "\x1b[0m \x1b[90m(main)\x1b[0m \x1b[1;35m❯\x1b[0m ";
    }
    if (activePreset === "cloud" && clean.startsWith("☁  ") && clean.endsWith(" ⚡ ")) {
      return "\x1b[1;36m☁  \x1b[1;32m" + clean.slice(3, -3) + "\x1b[0m \x1b[1;33m⚡\x1b[0m ";
    }
    if (clean.startsWith("guest:") && clean.endsWith(" $ ")) {
      return "\x1b[90mguest:\x1b[1;32m" + clean.slice(6, -3) + "\x1b[0;90m $ \x1b[0m";
    }
    return "\x1b[90m" + clean + "\x1b[0m";
  }

  function showStatus(value = "") { status.textContent = value; status.hidden = !value; }
  function render() {
    if (disposed || busy) return;
    const view = editor.view(prompt(), term.cols);
    const prefix = styledPrompt(view.prompt) + view.before;
    // Replaying the prefix lets xterm itself position the cursor correctly for
    // IME/CJK/combining text. No untrusted value can introduce ANSI.
    term.write(ERASE + "\x1b[?7l" + prefix + view.after + "\r" + prefix + WRAP_ON);
  }
  function writeOutput(value, error = false) {
    if (!value) return;
    term.write((error ? "\x1b[31m" : "") + value + (error ? "\x1b[0m" : "") + (value.endsWith("\r\n") ? "" : "\r\n"));
  }
  function clear() {
    term.write("\x1b[2J\x1b[H\x1b[3J");
    render();
  }
  async function submit() {
    if (busy) return;
    const line = editor.line, current = ++revision;
    term.write(ERASE + WRAP_ON + styledPrompt(prompt()) + safeText(line, false) + "\r\n");
    editor.reset(); showStatus();
    if (!line.trim()) { render(); return; }
    busy = true;
    host.setAttribute("aria-busy", "true");
    try {
      const result = await session.execute(line);
      if (current !== revision || result.cancelled || disposed) return;
      if (result.theme && normalizePreset(result.theme)) {
        activePreset = normalizePreset(result.theme);
        if (host?.dataset) host.dataset.cliTheme = activePreset;
        onThemeChange?.(activePreset);
        theme();
      }
      if (result.clear) term.write("\x1b[2J\x1b[H\x1b[3J");
      writeOutput(outputText(result.stdout));
      writeOutput(safeText(result.stderr), true);
    } catch (_) {
      if (current === revision && !disposed) writeOutput("terminal: unable to complete this command", true);
    } finally {
      if (current === revision && !disposed) {
        busy = false; host.setAttribute("aria-busy", "false"); render(); fit();
      }
    }
  }
  function cancel() {
    revision++; session.cancel();
    if (!busy) term.write(ERASE + WRAP_ON + styledPrompt(prompt()) + safeText(editor.line, false));
    term.write("^C\r\n");
    busy = false; editor.reset(); host.setAttribute("aria-busy", "false"); showStatus(); render(); fit();
  }
  function insert(data) {
    if (busy) return;
    if (!editor.insert(data)) showStatus("Input exceeds 16,384 characters.");
    else { showStatus(); render(); }
  }
  function input(data) {
    if (disposed) return;
    if (data === "\x03") { cancel(); return; }
    if (data === "\x0c") { clear(); return; }
    if (busy) return;
    const actions = {
      "\r": submit, "\n": submit, "\x7f": () => editor.backspace(), "\b": () => editor.backspace(),
      "\x1b[D": () => editor.move(-1), "\x1b[C": () => editor.move(1),
      "\x1b[A": () => editor.history(-1, session.history), "\x1b[B": () => editor.history(1, session.history),
      "\x1b[H": () => editor.home(), "\x1b[F": () => editor.end(),
      "\x1b[1~": () => editor.home(), "\x1b[4~": () => editor.end(),
      "\x1b[3~": () => editor.delete(), "\x01": () => editor.home(), "\x05": () => editor.end()
    };
    if (Object.hasOwn(actions, data)) { const result = actions[data](); if (data !== "\r" && data !== "\n") render(); return result; }
    else if (!data.startsWith("\x1b") && !/^[\x00-\x1f\x7f]$/.test(data)) insert(data);
  }
  const paste = event => {
    event.preventDefault(); event.stopImmediatePropagation();
    insert(event.clipboardData?.getData("text/plain") || "");
  };
  // Capture before xterm's own paste listener. Clipboard content cannot become
  // onData control sequences or submit pasted lines.
  host.addEventListener("paste", paste, true);
  term.open(host);
  term.textarea?.setAttribute("aria-label", "Terminal command");
  term.textarea?.setAttribute("aria-describedby", "cli-keyboard-help");
  term.textarea?.setAttribute("autocapitalize", "off");
  term.attachCustomKeyEventHandler(event => {
    if (event.key === "Escape") return false;
    if (event.type === "keydown" && ((event.ctrlKey && event.key.toLowerCase() === "c" && term.hasSelection()) || event.metaKey)) return false;
    return true;
  });
  disposables.push(term.onData(input));

  function theme() {
    const style = readStyle(), color = key => style.getPropertyValue(key).trim();
    if (activePreset && SUPPORTED_PRESETS.has(activePreset)) {
      const isDarkScheme = color("--cli-scheme") === "dark";
      const palette = activePreset === "aura"
        ? (isDarkScheme ? OH_MY_ZSH_PALETTES.auraDark : OH_MY_ZSH_PALETTES.auraLight)
        : OH_MY_ZSH_PALETTES[activePreset];
      term.options.theme = {
        ...palette,
        selectionForeground: palette.foreground
      };
      return;
    }
    const background = color("--cli-background") || color("--shell-surface") || "#f9fafb", foreground = color("--shell-text") || "#232b31";
    term.options.theme = {
      background, foreground, cursor: foreground, cursorAccent: background,
      selectionBackground: color("--shell-selection") || "#d5e3dd",
      selectionInactiveBackground: color("--shell-hover") || color("--shell-selection") || "#d5e3dd",
      selectionForeground: foreground, brightBlack: color("--shell-muted") || "#596770",
      green: color("--shell-focus") || "#267064", red: color("--cli-error") || "#a0342a"
    };
  }

  function setPreset(nextPreset) {
    const normalized = normalizePreset(nextPreset);
    if (disposed || !normalized) return false;
    activePreset = normalized;
    if (host?.dataset) host.dataset.cliTheme = activePreset;
    if (typeof session.setTheme === "function") session.setTheme(activePreset);
    theme();
    render();
    return true;
  }

  function fit() {
    if (disposed || busy || scheduled || !visible()) return;
    scheduled = true;
    requestFrame(() => {
      scheduled = false;
      if (disposed || busy || !visible()) return;
      // Erase the one-row editor before resizing so its old contents cannot
      // reflow into the transcript. All writes retain xterm's queue ordering.
      term.write(ERASE, () => {
        if (disposed || !visible()) return;
        fitAddon.fit(); render();
      });
    });
  }

  theme();
  if (activePreset) {
    term.write("\x1b[34m╭─\x1b[0m \x1b[1mTang Zsh\x1b[0m \x1b[90m· oh-my-zsh (\x1b[36m" + activePreset + "\x1b[90m) · type '\x1b[32mhelp\x1b[90m' or '\x1b[32mtheme\x1b[90m'\x1b[0m\r\n");
  } else {
    term.write("\x1b[90mType help for commands.\x1b[0m\r\n");
  }
  render(); fit();

  return {
    focus() { if (visible() && !disposed) { fit(); term.focus(); } },
    refresh() { theme(); fit(); },
    setPreset,
    getPreset() { return activePreset || "classic"; },
    dispose() { disposed = true; revision++; session.cancel(); host.removeEventListener("paste", paste, true); disposables.forEach(item => item.dispose()); term.dispose(); }
  };
}
