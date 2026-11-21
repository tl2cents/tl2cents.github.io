# Terminal

The desktop Terminal uses the official open-source xterm.js renderer with a browser command subset for a static GitHub Pages site. The command engine operates against an in-memory filesystem. It does not invoke a host shell or native OpenSSL, launch processes, send commands to a server, access host files, or persist session data.

The window retains the desktop's workbench identifier for navigation compatibility. Load terminal-engine.js before terminal-ui.js, both deferred. Load assets/vendor/xterm/xterm.css and then terminal.css after the desktop styles. The UI exports TangTerminal.focus() for the desktop window manager.

The small UI loader imports the fixed local terminal-renderer.bundle.mjs asset on first open. It creates xterm only while the panel has visible dimensions, fits the grid on resize, and preserves the same session and scrollback when the window is closed or minimized. No runtime CDN, attach addon, websocket or PTY is used. Theme changes follow the desktop's existing light/dark tokens.

Dependencies are pinned to @xterm/xterm 6.0.0 and @xterm/addon-fit 0.11.0. Build with npm run build:terminal after installing the lockfile dependencies. The build copies the official CSS without modifications and preserves MIT notices at assets/licenses/xterm.txt. The bundle is approximately 343 KiB uncompressed / 89 KiB gzip and is not loaded until Terminal is opened.

The integration follows the official [addon guide](https://xtermjs.org/docs/guides/using-addons/), [terminal options](https://xtermjs.org/docs/api/terminal/interfaces/iterminaloptions/) and [security guidance](https://xtermjs.org/docs/guides/security/). The [xterm.js project](https://github.com/xtermjs/xterm.js) provides the actual grid, cursor, selection, accessibility surface, composition handling and scrollback.

## Commands

Run help for examples and limits, help COMMAND for a specific usage, and help openssl for cryptographic options.

| Command | Supported subset |
| --- | --- |
| pwd, cd | Print/change virtual working directory; cd defaults to /home/guest; tilde paths resolve to that home |
| ls | -a, -l, -1, -F; simple virtual mode/owner/byte-count listing |
| cat | One or more files; no arguments or a dash reads pipeline input |
| echo | Optional -n; literal arguments |
| printf | %s, %d (safe integers), %% and newline/tab/backslash, hex and octal byte escapes |
| mkdir, touch | mkdir -p; touch creates missing files without truncating existing files |
| cp, mv | One source/destination; cp -r/-R copies directories; existing file destinations can be overwritten |
| rm | -r/-R and -f; root, home and the current directory or its ancestors are protected |
| head, tail | -n lines or -c bytes; optional one file |
| wc | -l, -w, -c and optional multiple files |
| grep | Literal substring matching, -F, -i, -n, -v, -c; regex punctuation requires explicit -F |
| clear, history | Clear the visible transcript; inspect the last 200 commands |

Single and double quotes, backslash escaping, pipelines, and output redirection with > or >> work. Pipes and files carry raw bytes, so binary digest/encryption output is preserved. Text commands such as grep and word counting decode UTF-8. The UI shows a short hex preview for binary output; it never inserts command output as HTML.

Unimplemented options fail explicitly. There are no scripts, variables, expansion, globbing, command substitution, background jobs, input redirection, or interactive stdin. Stdin is empty unless supplied by a pipe. Run separate pipelines on separate submissions. This is not a complete POSIX shell.

File paths are lexically normalized, with no symlinks, permissions enforcement, mount points or host metadata. Path components are limited to 255 characters and full paths to 1,024 characters. File/stream size is limited to 256 KiB, total file storage to 1 MiB, filesystem entries to 256, command lines to 16,384 characters, and pipelines to 16 stages. Reloading the page clears the filesystem and history.

Each submitted line uses a private filesystem snapshot. A successful line commits its changes together; errors and cancellation discard them. Redirection writes the completed stage output. This differs from a native shell's early truncation and partial-write behavior. Pipeline stages share the line's virtual working directory.

## OpenSSL-compatible subset

Cryptography uses browser Web Crypto, with interoperable byte results for the supported algorithms. A secure browser context is required. Base64 processing uses built-in browser encoding primitives.

| Command | Supported options |
| --- | --- |
| openssl version | Identifies this browser implementation and its session-only limits |
| openssl dgst | SHA-256 (default), SHA-384, SHA-512; -hex, -binary, -r, -out; file arguments or pipeline input |
| HMAC through dgst | -hmac KEY or -mac HMAC with one -macopt key:KEY or hexkey:HEX; all three supported hashes |
| openssl rand | 1..65,536 cryptographically random bytes; raw output, -hex or -base64; optional -out |
| openssl base64 | Encode by default or -e; decode with -d; -A suppresses wrapping / accepts a single input line; -in and -out |
| openssl enc | -aes-256-cbc with a 32-byte -K hex key and 16-byte -iv hex IV; -e (default), -d, -a/-base64, -A, -in, -out |

AES-CBC applies PKCS#7 padding. CBC does not authenticate ciphertext: a successful decryption does not prove integrity. Password derivation, salt headers, certificates, TLS, RSA, signatures and other ciphers are outside this implementation. In particular, enc does not claim AES-GCM/AEAD support.

Base64 encoding wraps at 64 characters unless -A is present. Decoding without -A requires a newline in the first 1,024 bytes. Malformed/noncanonical base64 and incorrect key/IV lengths fail instead of being silently repaired. Supported -in/-out filenames refer only to virtual files; a dash selects the input/output stream.

Examples:

~~~sh
printf 'hello\nworld\n' > notes.txt
cat notes.txt | grep -n world
printf abc | openssl dgst -sha256
printf message | openssl dgst -sha512 -hmac secret
openssl rand -hex 16
printf hello | openssl base64 -A
printf aGVsbG8= | openssl base64 -d -A
~~~

An interoperable AES-CBC example with public example key material:

~~~sh
printf hello > plain.txt
openssl enc -aes-256-cbc -K 000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f -iv 000102030405060708090a0b0c0d0e0f -in plain.txt -out cipher.bin
openssl enc -aes-256-cbc -d -K 000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f -iv 000102030405060708090a0b0c0d0e0f -in cipher.bin -out recovered.txt
cat recovered.txt
~~~

Command semantics were checked against the official [dgst](https://docs.openssl.org/3.6/man1/openssl-dgst/), [enc](https://docs.openssl.org/3.6/man1/openssl-enc/) and [rand](https://docs.openssl.org/3.6/man1/openssl-rand/) documentation. The implementation intentionally exposes only the options above.

## Interaction and verification

Enter runs the command. Left/Right, Home/End, Backspace/Delete edit the current line; Ctrl+A/E also move to its ends. Up/Down browse history and restore the current draft. Ctrl+L clears the screen and scrollback. Ctrl+C cancels pending work; a selected region can still be copied with the browser's usual shortcut. Web Crypto promises cannot be stopped mid-calculation, but cancelled results and filesystem snapshots are discarded.

The editable command occupies one horizontally scrolling row, with small edge marks when text extends beyond the viewport. Submitted commands and output use ordinary terminal wrapping. There is no tab completion, reverse search, word movement or multiline shell editing. Grapheme-aware editing preserves CJK/IME and combining sequences; an exceptionally large grapheme is abbreviated in the editable viewport. Command storage remains bounded to 16,384 characters.

Paste always inserts text into the current command. Line breaks and tabs become spaces and never act as Enter. Review the edited command, then press Enter explicitly. Oversize input is rejected in full instead of executing a truncated command.

Only app-owned cursor/color/clear sequences are emitted as ANSI. User commands, virtual filenames, error messages and output escape all C0/C1 controls and bidi overrides before reaching xterm, preserving newlines as CRLF and tabs as spaces. OSC clipboard/title/link operations and window commands therefore cannot be supplied by command output. No link or clipboard addon is loaded; window manipulation options are disabled.

Scrollback is limited to 2,000 rows and text display to 65,536 characters per result before escaping. Binary output receives a short hex preview. Full output bytes remain available when redirected to a file. The UI inherits the desktop's semantic light/dark color tokens and window controls; xterm's composition textarea uses a 16-pixel font to avoid mobile focus zoom.

Run the Node-only checks:

~~~sh
node --test tests/terminal.test.cjs tests/terminal-editor.test.cjs tests/terminal-ui.test.cjs
~~~

They cover SHA/HMAC known vectors, AES-CBC against Node crypto and a NIST first-block vector, binary roundtrips, base64 formatting, virtual file operations, unsupported syntax/options, limits, session isolation, cancellation rollback, and production no-network/no-storage/no-evaluation checks. Pure editor tests and a mocked xterm API check Unicode editing, history, safe paste, lazy initialization, visible-only fitting, cancellation and output control-sequence safety. These checks do not launch a browser or server and do not replace a visual browser audit.

Run `TERMINAL_BROWSER_TESTS=1 node --test tests/terminal.browser.test.cjs` for
the optional browser checks. The fixture serves its listed assets through browser
interception without starting a local server.
