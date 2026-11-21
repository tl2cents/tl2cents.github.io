/* Session-only virtual terminal: no host filesystem, shell, network or storage. */
(() => {
  "use strict";
  const LIMITS = Object.freeze({ bytes: 262144, total: 1048576, nodes: 256, line: 16384, history: 200, stages: 16, path: 1024 });
  const encoder = new TextEncoder(), decoder = new TextDecoder();
  const empty = () => new Uint8Array();
  const utf8 = value => encoder.encode(value);
  const text = value => decoder.decode(value);
  const fail = message => { throw new Error(message); };
  const bounded = data => { if (data.length > LIMITS.bytes) fail("byte limit exceeded (256 KiB)"); return data; };
  const concat = arrays => {
    const size = arrays.reduce((sum, data) => sum + data.length, 0);
    if (size > LIMITS.bytes) fail("byte limit exceeded (256 KiB)");
    const result = new Uint8Array(size); let offset = 0;
    for (const data of arrays) { result.set(data, offset); offset += data.length; }
    return result;
  };
  const hex = data => Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("");
  function fromHex(value) {
    if (!/^(?:[0-9a-f]{2})*$/i.test(value)) fail("expected an even number of hexadecimal digits");
    return bounded(Uint8Array.from(value.match(/../g) || [], byte => parseInt(byte, 16)));
  }
  function base64(data, singleLine = false) {
    let binary = "";
    for (const byte of data) binary += String.fromCharCode(byte);
    const encoded = btoa(binary);
    return utf8(singleLine ? encoded : encoded.replace(/.{1,64}/g, "$&\n"));
  }
  function fromBase64(data, singleLine = false) {
    const input = text(data);
    if (!singleLine && input && !input.slice(0, 1024).includes("\n")) fail("base64 input needs a newline; use -A for a single line");
    const value = input.replace(/[\t\r\n ]/g, "");
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) fail("invalid base64 input");
    const result = Uint8Array.from(atob(value), char => char.charCodeAt(0));
    if (text(base64(result, true)) !== value) fail("invalid base64 padding");
    return bounded(result);
  }
  function tokenize(line) {
    if (line.length > LIMITS.line) fail("command line limit exceeded (16384 characters)");
    const tokens = []; let word = "", started = false, quote = "", quoted = false;
    const flush = () => { if (started) tokens.push({ word }); word = ""; started = false; quoted = false; };
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === "\0") fail("NUL is not allowed in a command");
      if (quote === "'") { if (char === "'") quote = ""; else word += char; continue; }
      if (char === "\\") {
        if (++i >= line.length) fail("unfinished escape");
        const next = line[i];
        if (quote === '"' && !['"', "\\", "$", String.fromCharCode(96), "\n"].includes(next)) word += "\\";
        if (next !== "\n") word += next;
        started = true; quoted = true; continue;
      }
      if (quote === '"') {
        if (char === '"') quote = "";
        else if (char === "$" || char.charCodeAt(0) === 96) fail("shell expansion is unsupported; use single quotes for literal text");
        else word += char;
        continue;
      }
      if (char === "'" || char === '"') { quote = char; started = true; quoted = true; continue; }
      if (char === "\n" || char === "\r") fail("multiple command lines are unsupported; run one pipeline at a time");
      if (/\s/.test(char)) { flush(); continue; }
      if (char === "|" || char === ">") {
        if (char === ">" && started && !quoted && /^\d+$/.test(word)) fail("file descriptor redirection is unsupported");
        flush(); let op = char;
        if (char === ">" && line[i + 1] === ">") { op = ">>"; i++; }
        tokens.push({ op }); continue;
      }
      if (";&<()$*?[]{}".includes(char) || char.charCodeAt(0) === 96) fail("unsupported shell syntax: " + char + "; quote literal text");
      started = true; word += char;
    }
    if (quote) fail("unclosed quote");
    flush(); return tokens;
  }
  function parse(line) {
    const tokens = tokenize(line), stages = [];
    if (!tokens.length) return stages;
    let stage = { args: [], redirect: null };
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.word !== undefined) stage.args.push(token.word);
      else if (token.op === "|") {
        if (!stage.args.length) fail("empty pipeline command");
        stages.push(stage); stage = { args: [], redirect: null };
      } else {
        if (stage.redirect) fail("only one output redirection per command is supported");
        const target = tokens[++i];
        if (!target || target.word === undefined || !target.word) fail("redirection needs a filename");
        stage.redirect = { path: target.word, append: token.op === ">>" };
      }
    }
    if (!stage.args.length) fail("empty pipeline command");
    stages.push(stage);
    if (stages.length > LIMITS.stages) fail("pipeline limit exceeded (16 commands)");
    return stages;
  }
  function normalize(value, cwd) {
    if (!value || value.includes("\0")) fail("invalid path");
    if (value === "~" || value.startsWith("~/")) value = "/home/guest" + value.slice(1);
    const segments = (value.startsWith("/") ? value : cwd + "/" + value).split("/"), parts = [];
    for (const part of segments) { if (part === "..") parts.pop(); else if (part && part !== ".") parts.push(part); }
    const path = "/" + parts.join("/");
    if (path.length > LIMITS.path || parts.some(part => part.length > 255)) fail("path too long");
    return path;
  }
  const parent = path => path.slice(0, path.lastIndexOf("/")) || "/";
  const name = path => path.slice(path.lastIndexOf("/") + 1);
  const within = (path, dir) => path === dir || path.startsWith(dir === "/" ? "/" : dir + "/");
  const cloneFS = fs => new Map(Array.from(fs, ([path, node]) => [path, node === null ? null : node.slice()]));
  function checkLimits(fs) {
    if (fs.size > LIMITS.nodes) fail("filesystem limit exceeded (256 entries)");
    let total = 0;
    for (const node of fs.values()) if (node !== null) { bounded(node); total += node.length; }
    if (total > LIMITS.total) fail("filesystem limit exceeded (1 MiB)");
  }
  function read(ctx, value) {
    const path = normalize(value, ctx.cwd);
    if (!ctx.fs.has(path)) fail(value + ": no such file or directory");
    const data = ctx.fs.get(path);
    if (data === null) fail(value + ": is a directory");
    return data.slice();
  }
  function write(ctx, value, data, append = false) {
    const path = normalize(value, ctx.cwd), directory = parent(path);
    if (ctx.fs.get(path) === null) fail(value + ": is a directory");
    if (!ctx.fs.has(directory)) fail(value + ": parent directory does not exist");
    if (ctx.fs.get(directory) !== null) fail(value + ": parent is not a directory");
    data = append && ctx.fs.has(path) ? concat([ctx.fs.get(path), data]) : bounded(data).slice();
    ctx.fs.set(path, data); checkLimits(ctx.fs);
  }
  function options(args, allowed) {
    const flags = new Set(), paths = []; let ended = false;
    for (const arg of args) {
      if (!ended && arg === "--") { ended = true; continue; }
      if (!ended && arg.startsWith("-") && arg !== "-") {
        for (const flag of arg.slice(1)) { if (!allowed.includes(flag)) fail("unsupported option: " + arg); flags.add(flag); }
      } else paths.push(arg);
    }
    return { flags, paths };
  }
  const countArgs = (args, min, max, usage) => { if (args.length < min || args.length > max) fail("usage: " + usage); };
  const numeric = (value, min, max) => {
    if (!/^\d+$/.test(value) || Number(value) < min || Number(value) > max) fail("expected an integer from " + min + " to " + max);
    return Number(value);
  };
  function escaped(value) {
    const chunks = []; let plain = "";
    const flush = () => { if (plain) chunks.push(utf8(plain)); plain = ""; };
    for (let i = 0; i < value.length; i++) {
      if (value[i] !== "\\") { plain += value[i]; continue; }
      const char = value[++i], escapes = { n: "\n", r: "\r", t: "\t", "\\": "\\", a: "\x07", b: "\b", f: "\f", v: "\v" };
      if (char in escapes) plain += escapes[char];
      else if (char === "x") {
        const match = value.slice(i + 1).match(/^[0-9a-f]{1,2}/i);
        if (!match) fail("printf: invalid hexadecimal escape");
        flush(); chunks.push(Uint8Array.of(parseInt(match[0], 16))); i += match[0].length;
      } else if (char === "0") {
        const match = value.slice(i + 1).match(/^[0-7]{0,3}/)[0];
        flush(); chunks.push(Uint8Array.of(parseInt(match || "0", 8))); i += match.length;
      } else fail("printf: unsupported escape: \\" + (char || ""));
    }
    flush(); return concat(chunks);
  }
  function printf(args) {
    countArgs(args, 1, Infinity, "printf FORMAT [ARG ...]");
    const format = args[0]; let index = 1, consumed = false;
    const chunks = [];
    do {
      consumed = false; let result = "";
      for (let i = 0; i < format.length; i++) {
        if (format[i] !== "%") { result += format[i]; continue; }
        const specifier = format[++i];
        if (specifier === "%") result += "%";
        else if (specifier === "s" || specifier === "d") {
          const value = args[index++] ?? ""; consumed = true;
          if (specifier === "d" && value && (!/^[+-]?\d+$/.test(value) || !Number.isSafeInteger(Number(value)))) fail("printf: %d requires a safe integer");
          chunks.push(escaped(result)); result = "";
          chunks.push(utf8(specifier === "d" ? String(Number(value || 0)) : value));
        } else fail("printf: unsupported conversion: %" + (specifier || ""));
      }
      chunks.push(escaped(result));
      if (chunks.reduce((sum, chunk) => sum + chunk.length, 0) > LIMITS.bytes) fail("byte limit exceeded (256 KiB)");
    } while (consumed && index < args.length);
    return concat(chunks);
  }
  const THEMES = Object.freeze(["aura", "robbyrussell", "agnoster", "ys", "pure", "cloud"]);
  const THEME_NOTES = Object.freeze({
    aura: "Aura Frosted Glass (default)",
    robbyrussell: "Oh My Zsh classic arrow + git:(main)",
    agnoster: "Oh My Zsh Powerline segments",
    ys: "Oh My Zsh structured path header",
    pure: "Minimalist Zsh magenta chevron",
    cloud: "Breezy cloud & lightning prompt"
  });
  const HELP = [
    "Commands                         (type 'help <cmd>' for usage details)",
    "  Files     pwd   ls    cd    cat   mkdir   touch   cp   mv   rm",
    "  Text      echo  printf      head  tail    wc      grep",
    "  Crypto    openssl           (dgst · rand · base64 · enc)",
    "  Shell     help  history     clear theme"
  ].join("\n") + "\n";
  const USAGE = Object.freeze({
    pwd: "pwd", ls: "ls [-al1F] [PATH ...]", cd: "cd [PATH] (default: /home/guest)",
    cat: "cat [FILE ...] (- reads pipeline input)", echo: "echo [-n] [TEXT ...] (no escape expansion)",
    printf: "printf FORMAT [ARG ...] (%s, %d, %% and \\n \\r \\t \\\\ \\xHH \\0OOO)",
    clear: "clear (display only)", help: "help [COMMAND]", history: "history (last 200 commands, session only)",
    theme: "theme [list | aura | robbyrussell | agnoster | ys | pure | cloud]",
    mkdir: "mkdir [-p] PATH ...", touch: "touch FILE ...", cp: "cp [-rR] SOURCE DESTINATION",
    mv: "mv SOURCE DESTINATION", rm: "rm [-rfR] PATH ... (protected roots and current directory cannot be removed)",
    head: "head [-n LINES | -c BYTES] [FILE] (default: 10 lines)",
    tail: "tail [-n LINES | -c BYTES] [FILE] (default: 10 lines)",
    wc: "wc [-lwc] [FILE ...] (lines, words, bytes)",
    grep: "grep [-Finvc] PATTERN [FILE ...] (literal substring only; -F accepts regex punctuation literally)",
    openssl: [
      "openssl version",
      "openssl dgst [-sha256|-sha384|-sha512] [-hex|-binary] [-r] [-hmac KEY | -mac HMAC -macopt key:KEY|hexkey:HEX] [-out FILE] [FILE ...]",
      "openssl rand [-hex|-base64] [-out FILE] N (1..65536 bytes)",
      "openssl base64 [-e|-d] [-A] [-in FILE] [-out FILE]",
      "openssl enc -aes-256-cbc -K HEX -iv HEX [-e|-d] [-a|-base64] [-A] [-in FILE] [-out FILE]",
      "AES-CBC uses PKCS#7 padding, a 32-byte key and a 16-byte IV. It does not authenticate ciphertext.",
      "Only explicit -K/-iv encryption is supported; no passwords, certificates, TLS, RSA or AEAD enc.",
      "Crypto runs with Web Crypto. This is a browser OpenSSL command subset, not native OpenSSL.",
      "All file paths are virtual and session-only."
    ].join("\n")
  });
  const EXAMPLES = Object.freeze({
    pwd: ["pwd"],
    ls: ["ls -la", "ls -F /home/guest"],
    cd: ["cd /home/guest", "cd .."],
    cat: ["cat /home/guest/README.md", "printf 'hi\\n' | cat"],
    echo: ["echo hello world", "echo -n no-newline"],
    printf: ["printf 'hello\\nworld\\n' > notes.txt", "printf '%s: %d\\n' items 3"],
    clear: ["clear"],
    help: ["help", "help openssl"],
    history: ["history"],
    theme: ["theme list", "theme aura"],
    mkdir: ["mkdir -p projects/notes"],
    touch: ["touch draft.md notes.txt"],
    cp: ["cp notes.txt notes.bak", "cp -r dir_a dir_b"],
    mv: ["mv draft.txt draft.md"],
    rm: ["rm notes.bak", "rm -r old_dir"],
    head: ["head -n 5 notes.txt", "head -c 16 notes.txt"],
    tail: ["tail -n 5 notes.txt"],
    wc: ["wc -l notes.txt", "wc -c notes.txt"],
    grep: ["cat notes.txt | grep world", "grep -in pattern notes.txt"],
    openssl: [
      "printf abc | openssl dgst -sha256",
      "printf secret | openssl dgst -sha256 -hmac key",
      "openssl rand -hex 16",
      "printf hello | openssl base64 -A"
    ]
  });
  function cryptoAPI() {
    if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) fail("Web Crypto is unavailable; use a secure browser context");
    return globalThis.crypto;
  }
  function cryptoOptions(args, valueFlags, switches) {
    const values = {}, flags = new Set(), files = []; let ended = false;
    for (let i = 0; i < args.length; i++) {
      const arg = args[i];
      if (!ended && arg === "--") { ended = true; continue; }
      if (!ended && valueFlags.includes(arg)) {
        if (values[arg] !== undefined) fail("duplicate option: " + arg);
        if (++i === args.length) fail(arg + " requires a value");
        values[arg] = args[i];
      } else if (!ended && switches.includes(arg)) flags.add(arg);
      else if (!ended && arg.startsWith("-") && arg !== "-") fail("unsupported option: " + arg);
      else files.push(arg);
    }
    return { values, flags, files };
  }
  async function openssl(ctx, args, stdin) {
    const sub = args.shift();
    if (!sub || sub === "help" || sub === "-help") {
      countArgs(args, 0, 0, "openssl help");
      return utf8(USAGE.openssl + "\n");
    }
    if (!["version", "dgst", "rand", "base64", "enc"].includes(sub)) fail("openssl: unsupported command: " + sub + "; use help openssl");
    if (sub === "version") {
      countArgs(args, 0, 0, "openssl version");
      return utf8("Tang Terminal OpenSSL-compatible subset (Web Crypto)\nBrowser implementation, not native OpenSSL. Virtual files are session-only.\nUse help openssl for supported algorithms and flags.\n");
    }
    if (args.length === 1 && args[0] === "-help") return utf8(USAGE.openssl + "\n");
    if (sub === "dgst") {
      const { values: v, flags: f, files } = cryptoOptions(args, ["-hmac", "-mac", "-macopt", "-out"], ["-sha256", "-sha384", "-sha512", "-binary", "-hex", "-r"]);
      const hashes = ["sha256", "sha384", "sha512"].filter(hash => f.has("-" + hash));
      if (hashes.length > 1) fail("dgst: choose one digest");
      if (f.has("-binary") && (f.has("-hex") || f.has("-r"))) fail("dgst: -binary cannot be combined with -hex or -r");
      const hash = hashes[0] || "sha256", algorithm = "SHA-" + hash.slice(3);
      if (v["-hmac"] !== undefined && (v["-mac"] !== undefined || v["-macopt"] !== undefined)) fail("dgst: choose -hmac or -mac HMAC");
      if (v["-mac"] !== undefined && v["-mac"] !== "HMAC") fail("dgst: only HMAC is supported");
      if ((v["-mac"] !== undefined) !== (v["-macopt"] !== undefined)) fail("dgst: -mac HMAC requires one -macopt key:VALUE or hexkey:HEX");
      let keyBytes = v["-hmac"] !== undefined ? utf8(v["-hmac"]) : null;
      if (v["-macopt"] !== undefined) {
        const value = v["-macopt"];
        if (value.startsWith("hexkey:")) keyBytes = fromHex(value.slice(7));
        else if (value.startsWith("key:")) keyBytes = utf8(value.slice(4));
        else fail("dgst: supported -macopt values are key:VALUE and hexkey:HEX");
      }
      const api = cryptoAPI(), chunks = [];
      // Web Crypto rejects empty HMAC imports; a zero byte has the same padded key.
      const key = keyBytes !== null ? await api.subtle.importKey("raw", keyBytes.length ? keyBytes : Uint8Array.of(0), { name: "HMAC", hash: algorithm }, false, ["sign"]) : null;
      for (const file of files.length ? files : ["-"]) {
        ctx.check(); const data = file === "-" ? stdin : read(ctx, file);
        const result = new Uint8Array(await (key ? api.subtle.sign("HMAC", key, data) : api.subtle.digest(algorithm, data)));
        ctx.check();
        if (f.has("-binary")) chunks.push(result);
        else if (f.has("-r")) chunks.push(utf8(hex(result) + " *" + (file === "-" ? "stdin" : file) + "\n"));
        else chunks.push(utf8((key ? "HMAC-" : "") + "SHA" + hash.slice(3) + "(" + (file === "-" ? "stdin" : file) + ")= " + hex(result) + "\n"));
      }
      const output = concat(chunks);
      if (v["-out"] !== undefined && v["-out"] !== "-") { write(ctx, v["-out"], output); return empty(); }
      return output;
    }
    if (sub === "rand") {
      const { values: v, flags: f, files } = cryptoOptions(args, ["-out"], ["-hex", "-base64"]);
      countArgs(files, 1, 1, "openssl rand [-hex|-base64] [-out FILE] N");
      if (f.has("-hex") && f.has("-base64")) fail("rand: choose -hex or -base64");
      const data = cryptoAPI().getRandomValues(new Uint8Array(numeric(files[0], 1, 65536)));
      const output = f.has("-hex") ? utf8(hex(data) + "\n") : f.has("-base64") ? base64(data) : data;
      if (v["-out"] !== undefined && v["-out"] !== "-") { write(ctx, v["-out"], output); return empty(); }
      return output;
    }
    if (sub === "base64" || sub === "enc") {
      const cipher = sub === "enc";
      const { values: v, flags: f, files } = cryptoOptions(args, cipher ? ["-in", "-out", "-K", "-iv"] : ["-in", "-out"], cipher ? ["-aes-256-cbc", "-e", "-d", "-a", "-base64", "-A"] : ["-e", "-d", "-A"]);
      countArgs(files, 0, 0, "openssl " + sub + ": use -in FILE for file input");
      if (f.has("-e") && f.has("-d")) fail(sub + ": choose -e or -d");
      let data = v["-in"] !== undefined && v["-in"] !== "-" ? read(ctx, v["-in"]) : stdin;
      const decode = f.has("-d"), encoded = !cipher || f.has("-a") || f.has("-base64");
      if (decode && encoded) data = fromBase64(data, f.has("-A"));
      if (cipher) {
        if (!f.has("-aes-256-cbc")) fail("enc: only -aes-256-cbc is supported");
        if (v["-K"] === undefined || v["-iv"] === undefined) fail("enc: requires -K (64 hex digits) and -iv (32 hex digits)");
        const rawKey = fromHex(v["-K"]), iv = fromHex(v["-iv"]);
        if (rawKey.length !== 32 || iv.length !== 16) fail("enc: -K must be 32 bytes and -iv must be 16 bytes");
        const api = cryptoAPI(), action = decode ? "decrypt" : "encrypt";
        const key = await api.subtle.importKey("raw", rawKey, "AES-CBC", false, [action]);
        ctx.check();
        try { data = bounded(new Uint8Array(await api.subtle[action]({ name: "AES-CBC", iv }, key, data))); }
        catch (error) { if (error.name === "OperationError") fail("enc: decryption failed (invalid ciphertext, key, IV or padding)"); throw error; }
        ctx.check();
      }
      if (!decode && encoded) data = bounded(base64(data, f.has("-A")));
      if (v["-out"] !== undefined && v["-out"] !== "-") { write(ctx, v["-out"], data); return empty(); }
      return data;
    }
    fail("openssl: unsupported command: " + sub + "; use help openssl");
  }
  async function command(ctx, args, stdin) {
    const cmd = args.shift();
    if (cmd === "openssl") return openssl(ctx, args, stdin);
    if (cmd === "help") {
      countArgs(args, 0, 1, USAGE.help);
      if (args.length && !Object.hasOwn(USAGE, args[0])) fail("help: unknown command: " + args[0]);
      if (!args.length) return utf8(HELP);
      const target = args[0];
      const exList = EXAMPLES[target];
      const exBlock = exList?.length ? "\n\nExamples:\n" + exList.map(line => "  " + line).join("\n") : "";
      return utf8(USAGE[target] + exBlock + "\n");
    }
    if (cmd === "pwd" || cmd === "clear" || cmd === "history") {
      countArgs(args, 0, 0, USAGE[cmd]);
      if (cmd === "pwd") return utf8(ctx.cwd + "\n");
      if (cmd === "clear") { ctx.clear = true; return empty(); }
      return utf8(ctx.history.map((line, index) => String(index + 1).padStart(4) + "  " + line).join("\n") + (ctx.history.length ? "\n" : ""));
    }
    if (cmd === "theme") {
      countArgs(args, 0, 1, USAGE.theme);
      if (!args.length || args[0] === "list") {
        const lines = THEMES.map(id => (id === ctx.theme ? "  * " : "    ") + id.padEnd(14) + THEME_NOTES[id]);
        return utf8("Available Oh My Zsh themes:\n" + lines.join("\n") + "\n");
      }
      const rawTheme = args[0].toLowerCase();
      const next = rawTheme === "ios" ? "aura" : rawTheme;
      if (!THEMES.includes(next)) fail("theme: unknown style '" + args[0] + "'; use: " + THEMES.join(", "));
      ctx.theme = next;
      ctx.themeChanged = next;
      return utf8("Switched Oh My Zsh theme to " + next + ".\n");
    }
    if (cmd === "cd") {
      const { paths } = options(args, ""); countArgs(paths, 0, 1, USAGE.cd);
      const path = normalize(paths[0] || "/home/guest", ctx.cwd);
      if (!ctx.fs.has(path)) fail(paths[0] + ": no such directory");
      if (ctx.fs.get(path) !== null) fail(paths[0] + ": not a directory");
      ctx.cwd = path; return empty();
    }
    if (cmd === "echo") {
      const noNewline = args[0] === "-n";
      if (noNewline) args.shift();
      if (args[0]?.startsWith("-")) fail("echo: only -n is supported; use printf for text beginning with -");
      return utf8(args.join(" ") + (noNewline ? "" : "\n"));
    }
    if (cmd === "printf") return printf(args);
    if (cmd === "cat") {
      const { paths } = options(args, "");
      return concat((paths.length ? paths : ["-"]).map(path => path === "-" ? stdin : read(ctx, path)));
    }
    if (cmd === "ls") {
      const { flags, paths } = options(args, "al1F"); const chunks = [];
      for (const value of paths.length ? paths : ["."]) {
        const path = normalize(value, ctx.cwd);
        if (!ctx.fs.has(path)) fail(value + ": no such file or directory");
        const entries = ctx.fs.get(path) === null ? [...ctx.fs.keys()].filter(item => item !== path && parent(item) === path && (flags.has("a") || !name(item).startsWith("."))) : [path];
        entries.sort((a, b) => name(a) < name(b) ? -1 : name(a) > name(b) ? 1 : 0);
        if (paths.length > 1) chunks.push(value + ":\n");
        const rows = entries.map(item => {
          const node = ctx.fs.get(item), label = (item === path ? value : name(item)) + (flags.has("F") && node === null ? "/" : "");
          return flags.has("l") ? (node === null ? "d" : "-") + "rwx------ guest " + String(node?.length || 0).padStart(6) + " " + label : label;
        });
        if (flags.has("a") && ctx.fs.get(path) === null) rows.unshift(".", "..");
        if (rows.length) chunks.push(rows.join(flags.has("l") || flags.has("1") ? "\n" : "  ") + "\n");
      }
      return utf8(chunks.join(""));
    }
    if (cmd === "mkdir") {
      const { flags, paths } = options(args, "p"); countArgs(paths, 1, Infinity, USAGE.mkdir);
      for (const value of paths) {
        const path = normalize(value, ctx.cwd);
        if (ctx.fs.has(path)) { if (flags.has("p") && ctx.fs.get(path) === null) continue; fail(value + ": already exists"); }
        const targets = flags.has("p") ? path.split("/").slice(1).map((_, index, parts) => "/" + parts.slice(0, index + 1).join("/")) : [path];
        for (const target of targets) {
          if (ctx.fs.has(target)) { if (ctx.fs.get(target) !== null) fail(target + ": not a directory"); continue; }
          if (!ctx.fs.has(parent(target))) fail(value + ": parent directory does not exist");
          if (ctx.fs.get(parent(target)) !== null) fail(value + ": parent is not a directory");
          ctx.fs.set(target, null); checkLimits(ctx.fs);
        }
      }
      return empty();
    }
    if (cmd === "touch") {
      const { paths } = options(args, ""); countArgs(paths, 1, Infinity, USAGE.touch);
      for (const value of paths) if (!ctx.fs.has(normalize(value, ctx.cwd))) write(ctx, value, empty());
      return empty();
    }
    if (cmd === "cp" || cmd === "mv") {
      const { flags, paths } = options(args, cmd === "cp" ? "rR" : ""); countArgs(paths, 2, 2, USAGE[cmd]);
      const source = normalize(paths[0], ctx.cwd); let destination = normalize(paths[1], ctx.cwd);
      if (!ctx.fs.has(source)) fail(paths[0] + ": no such file or directory");
      if (ctx.fs.get(destination) === null) destination = normalize(name(source), destination);
      if (source === destination) fail("source and destination are the same");
      if (within(destination, source)) fail("cannot copy or move a directory into itself");
      if (cmd === "mv" && (["/", "/home", "/home/guest"].includes(source) || within(ctx.cwd, source))) fail("cannot move a protected or current directory");
      if (ctx.fs.get(source) === null && cmd === "cp" && !flags.has("r") && !flags.has("R")) fail("cp: use -r for directories");
      if (!ctx.fs.has(parent(destination)) || ctx.fs.get(parent(destination)) !== null) fail("destination parent is not a directory");
      if (ctx.fs.has(destination) && (ctx.fs.get(source) === null || ctx.fs.get(destination) === null)) fail("destination already exists or has a different type");
      const entries = [...ctx.fs.entries()].filter(([path]) => within(path, source));
      for (const [path, node] of entries) {
        const target = destination + path.slice(source.length);
        normalize(target, "/"); ctx.fs.set(target, node === null ? null : node.slice());
      }
      if (cmd === "mv") for (const [path] of entries) ctx.fs.delete(path);
      checkLimits(ctx.fs); return empty();
    }
    if (cmd === "rm") {
      const { flags, paths } = options(args, "rfR"); countArgs(paths, flags.has("f") ? 0 : 1, Infinity, USAGE.rm);
      for (const value of paths) {
        const path = normalize(value, ctx.cwd);
        if (["/", "/home", "/home/guest"].includes(path) || within(ctx.cwd, path)) fail(value + ": protected or current directory");
        if (!ctx.fs.has(path)) { if (flags.has("f")) continue; fail(value + ": no such file or directory"); }
        if (ctx.fs.get(path) === null && !flags.has("r") && !flags.has("R")) fail(value + ": is a directory (use -r)");
        for (const key of [...ctx.fs.keys()]) if (within(key, path)) ctx.fs.delete(key);
      }
      return empty();
    }
    if (cmd === "head" || cmd === "tail") {
      let count = 10, mode = "n", optionSeen = false, ended = false; const paths = [];
      for (let i = 0; i < args.length; i++) {
        if (!ended && args[i] === "--") { ended = true; continue; }
        if (!ended && ["-n", "-c"].includes(args[i])) {
          if (optionSeen) fail(cmd + ": choose one -n or -c option");
          mode = args[i].slice(1); optionSeen = true;
          count = numeric(args[++i] || "", 0, LIMITS.bytes);
        } else if (!ended && args[i].startsWith("-") && args[i] !== "-") fail("unsupported option: " + args[i]);
        else paths.push(args[i]);
      }
      countArgs(paths, 0, 1, USAGE[cmd]); const data = paths.length && paths[0] !== "-" ? read(ctx, paths[0]) : stdin;
      if (count === 0) return empty();
      if (mode === "c") return cmd === "head" ? data.slice(0, count) : data.slice(Math.max(0, data.length - count));
      if (cmd === "head") { let found = 0; for (let i = 0; i < data.length; i++) if (data[i] === 10 && ++found === count) return data.slice(0, i + 1); return data; }
      let found = 0;
      for (let i = data.length - (data[data.length - 1] === 10 ? 2 : 1); i >= 0; i--) if (data[i] === 10 && ++found === count) return data.slice(i + 1);
      return data;
    }
    if (cmd === "wc") {
      const { flags, paths } = options(args, "lwc"), totals = [0, 0, 0], rows = [];
      const chosen = ["l", "w", "c"].map(flag => !flags.size || flags.has(flag));
      const format = counts => counts.filter((_, index) => chosen[index]).join(" ");
      for (const path of paths.length ? paths : ["-"]) {
        const data = path === "-" ? stdin : read(ctx, path);
        const counts = [data.reduce((sum, byte) => sum + (byte === 10), 0), (text(data).match(/\S+/gu) || []).length, data.length];
        counts.forEach((number, index) => totals[index] += number);
        rows.push(format(counts) + (paths.length ? " " + path : ""));
      }
      if (paths.length > 1) rows.push(format(totals) + " total");
      return utf8(rows.join("\n") + "\n");
    }
    if (cmd === "grep") {
      const { flags, paths } = options(args, "Finvc"); countArgs(paths, 1, Infinity, USAGE.grep);
      let pattern = paths.shift();
      if (!flags.has("F") && /[.*+?\[\]{}()|^$\\]/.test(pattern)) fail("grep: regular expressions are unsupported; use -F for literal punctuation");
      if (pattern.includes("\n")) fail("grep: only single-line patterns are supported");
      if (flags.has("i")) pattern = pattern.toLowerCase();
      const rows = []; let matches = 0;
      for (const path of paths.length ? paths : ["-"]) {
        const data = text(path === "-" ? stdin : read(ctx, path));
        const lines = data ? data.split("\n") : []; if (data.endsWith("\n")) lines.pop();
        let found = 0;
        lines.forEach((line, index) => {
          const match = (flags.has("i") ? line.toLowerCase() : line).includes(pattern);
          if (match === !flags.has("v")) {
            found++;
            if (!flags.has("c")) rows.push((paths.length > 1 ? path + ":" : "") + (flags.has("n") ? String(index + 1) + ":" : "") + line);
          }
        });
        matches += found;
        if (flags.has("c")) rows.push((paths.length > 1 ? path + ":" : "") + found);
      }
      ctx.status = matches ? 0 : 1;
      return utf8(rows.join("\n") + (rows.length ? "\n" : ""));
    }
    fail(cmd + ": command not found; type help");
  }
  function createSession() {
    let fs = new Map([["/", null], ["/home", null], ["/home/guest", null], ["/tmp", null]]);
    let cwd = "/home/guest", history = [], running = null, activeTheme = "aura";
    return {
      get cwd() { return cwd; },
      get history() { return history.slice(); },
      get theme() { return activeTheme; },
      setTheme(next) {
        const mapped = next === "ios" ? "aura" : next;
        if (THEMES.includes(mapped)) activeTheme = mapped;
      },
      get busy() { return running !== null; },
      cancel() { if (running) { running.cancelled = true; running = null; } },
      async execute(line) {
        if (running) return { stdout: empty(), stderr: "terminal: a command is still running\n", status: 1, clear: false };
        const token = { cancelled: false }; running = token;
        if (line.trim()) { history.push(line.slice(0, LIMITS.line)); history = history.slice(-LIMITS.history); }
        const check = () => { if (token.cancelled) { const error = new Error("cancelled"); error.cancelled = true; throw error; } };
        const ctx = { fs: cloneFS(fs), cwd, history, check, clear: false, status: 0, theme: activeTheme, themeChanged: null };
        try {
          const stages = parse(line); let output = empty();
          for (const stage of stages) {
            check(); ctx.status = 0;
            output = bounded(await command(ctx, stage.args.slice(), output)); check();
            if (stage.redirect) { write(ctx, stage.redirect.path, output, stage.redirect.append); output = empty(); }
          }
          check(); fs = ctx.fs; cwd = ctx.cwd; activeTheme = ctx.theme;
          return { stdout: output, stderr: "", status: ctx.status, clear: ctx.clear, theme: ctx.themeChanged };
        } catch (error) {
          return { stdout: empty(), stderr: error.cancelled ? "" : "terminal: " + error.message + "\n", status: error.cancelled ? 130 : 1, clear: false, cancelled: !!error.cancelled };
        } finally { if (running === token) running = null; }
      }
    };
  }
  const api = Object.freeze({ createSession, parse, tokenize, normalize, utf8, text, hex, fromHex, LIMITS, THEMES });
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.TangTerminalEngine = api;
})();
