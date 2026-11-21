/* Pure bounded editor and terminal-text boundary. No DOM, shell or storage. */
const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
export const graphemes = value => segmenter ? Array.from(segmenter.segment(value), item => item.segment) : Array.from(value);

// Never pass user-controlled C0/C1, bidi controls or line separators to xterm's
// parser. Only the controller is allowed to create terminal escape sequences.
export function safeText(value, multiline = true) {
  let result = "";
  for (const char of String(value)) {
    const code = char.codePointAt(0);
    if (char === "\n" && multiline) result += "\r\n";
    else if (char === "\t") result += "    ";
    else if (code < 32 || (code >= 127 && code <= 159)) result += "\\x" + code.toString(16).padStart(2, "0");
    else if (code === 0x061c || (code >= 0x200e && code <= 0x200f) || (code >= 0x2028 && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069)) result += "\\u" + code.toString(16).padStart(4, "0");
    else result += char;
  }
  return result;
}
export function pasteText(value) {
  // A paste always edits the current line. It can never act as Enter, Ctrl+C,
  // cursor motion or a bracketed-paste delimiter.
  return safeText(String(value).replace(/\r\n|[\r\n\u2028\u2029\t]/g, " "), false);
}
export function outputText(bytes) {
  try {
    const value = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    if (value.includes("\0")) throw new Error("binary");
    const clipped = value.length > 65536 ? value.slice(0, 65536) + "\n[display truncated; redirect output to a file to keep it]" : value;
    return safeText(clipped);
  } catch (_) {
    const preview = Array.from(bytes.slice(0, 64), byte => byte.toString(16).padStart(2, "0")).join("");
    return "[binary: " + bytes.length + " bytes]\r\n" + preview + (bytes.length > 64 ? "..." : "") + "\r\nUse a pipe to openssl base64 or redirect to a file.";
  }
}
// A conservative upper bound keeps the editable viewport on one grid row,
// independently of the renderer's Unicode width version. xterm positions the
// cursor by replaying the visible prefix, so CJK/combining widths are not guessed.
export const cellBound = value => Array.from(value).reduce((sum, char) => sum + (char.codePointAt(0) < 127 ? 1 : 2), 0);
function shortPrompt(value, budget) {
  const clean = safeText(value, false);
  if (cellBound(clean) <= budget) return clean;
  return budget >= 10 ? "guest:… $ " : "$ ";
}
export function createEditor(maxLength = 16384) {
  let line = "", cursor = 0, historyIndex = null, draft = "";
  const boundaries = () => {
    let offset = 0; return [0, ...graphemes(line).map(part => (offset += part.length))];
  };
  const previous = () => boundaries().filter(offset => offset < cursor).at(-1) ?? 0;
  const next = () => boundaries().find(offset => offset > cursor) ?? line.length;
  return {
    get line() { return line; }, get cursor() { return cursor; },
    insert(value) {
      const clean = pasteText(value);
      if (line.length + clean.length > maxLength) return false;
      line = line.slice(0, cursor) + clean + line.slice(cursor); cursor += clean.length; return true;
    },
    move(direction) { cursor = direction < 0 ? previous() : next(); },
    home() { cursor = 0; }, end() { cursor = line.length; },
    backspace() { const start = previous(); line = line.slice(0, start) + line.slice(cursor); cursor = start; },
    delete() { line = line.slice(0, cursor) + line.slice(next()); },
    reset() { line = ""; cursor = 0; historyIndex = null; draft = ""; },
    history(direction, entries) {
      if (historyIndex === null) { historyIndex = entries.length; draft = line; }
      historyIndex = Math.max(0, Math.min(entries.length, historyIndex + direction));
      line = historyIndex === entries.length ? draft : entries[historyIndex];
      cursor = line.length;
    },
    view(prompt, columns) {
      const cols = Math.max(12, columns), label = shortPrompt(prompt, Math.max(2, Math.floor(cols / 3)));
      const budget = Math.max(4, cols - cellBound(label) - 4);
      const parts = graphemes(line);
      let offset = 0, position = 0;
      const tokens = parts.map(part => {
        offset += part.length; if (offset <= cursor) position++;
        const clean = safeText(part, false);
        return cellBound(clean) > budget ? "…" : clean;
      });
      let start = position, used = 0;
      while (start > 0 && used + cellBound(tokens[start - 1]) <= Math.floor(budget * 0.7)) used += cellBound(tokens[--start]);
      let end = position;
      while (end < tokens.length && used + cellBound(tokens[end]) <= budget) used += cellBound(tokens[end++]);
      // Use remaining room to the left when the cursor is at the end.
      while (start > 0 && used + cellBound(tokens[start - 1]) <= budget) used += cellBound(tokens[--start]);
      return {
        prompt: label,
        before: (start ? "‹" : "") + tokens.slice(start, position).join(""),
        after: tokens.slice(position, end).join("") + (end < tokens.length ? "›" : "")
      };
    }
  };
}
