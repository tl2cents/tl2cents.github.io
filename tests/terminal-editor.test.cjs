const test = require("node:test");
const assert = require("node:assert/strict");
const api = import("../assets/js/terminal-editor.mjs");

test("grapheme editing handles ASCII, CJK, combining marks and emoji", async () => {
  const { createEditor } = await api, editor = createEditor();
  editor.insert("a你e\u0301👩‍💻z");
  editor.move(-1); editor.backspace();
  assert.equal(editor.line, "a你e\u0301z");
  editor.move(-1); editor.delete();
  assert.equal(editor.line, "a你z");
  editor.home(); editor.delete(); assert.equal(editor.line, "你z");
  editor.end(); editor.backspace(); assert.equal(editor.line, "你");
  editor.insert("好"); assert.equal(editor.line, "你好");
});
test("history restores drafts and long commands remain bounded on one row", async () => {
  const { createEditor, cellBound } = await api, editor = createEditor();
  editor.insert("draft");
  editor.history(-1, ["pwd", "echo hi"]); assert.equal(editor.line, "echo hi");
  editor.history(-1, ["pwd", "echo hi"]); assert.equal(editor.line, "pwd");
  editor.history(1, ["pwd", "echo hi"]); editor.history(1, ["pwd", "echo hi"]);
  assert.equal(editor.line, "draft");
  editor.reset(); editor.insert("你".repeat(100) + "e\u0301".repeat(100));
  for (const columns of [12, 20, 40, 80]) {
    for (const move of ["home", "end"]) {
      editor[move](); const view = editor.view("guest:/a/very/long/path $ ", columns);
      assert.ok(cellBound(view.prompt + view.before + view.after) <= columns);
      assert.ok(view.before.includes("‹") || view.after.includes("›"));
    }
  }
});
test("paste turns line breaks into spaces, rejects oversize atomically and cannot inject controls", async () => {
  const { createEditor, pasteText } = await api;
  assert.equal(pasteText("echo one\r\necho two\n"), "echo one echo two ");
  const hostile = "\x1b[200~\x03\x1b]52;c;SECRET\x07\x9b2J\u202e";
  assert.doesNotMatch(pasteText(hostile), /[\x00-\x1f\x7f-\x9f\u202e]/);
  const editor = createEditor(5); editor.insert("ok");
  assert.equal(editor.insert("more"), false); assert.equal(editor.line, "ok");
});
test("every C0/C1 escape and bidi control is inert at the output boundary", async () => {
  const { safeText, outputText } = await api;
  const attacks = [
    "\x1b]52;c;clipboard\x07", "\x1b]8;;javascript:alert(1)\x1b\\click\x1b]8;;\x1b\\",
    "\x1b[2J\x1b[8;40;120t", "\x90payload\x9c", "\x9b2J", "\rspoof", "\u202etxt"
  ];
  for (const attack of attacks) {
    const safe = safeText(attack);
    assert.doesNotMatch(safe, /[\x00-\x08\x0b-\x1f\x7f-\x9f\u202e]/);
    assert.doesNotMatch(outputText(new TextEncoder().encode(attack)), /[\x00-\x08\x0b-\x1f\x7f-\x9f\u202e]/);
  }
  for (let code = 0; code < 160; code++) {
    if (code >= 32 && code < 127) continue;
    if (code === 10) assert.equal(safeText("\n"), "\r\n");
    else if (code === 9) assert.equal(safeText("\t"), "    ");
    else assert.ok(!safeText(String.fromCharCode(code)).includes(String.fromCharCode(code)));
  }
  assert.match(outputText(Uint8Array.of(0, 255)), /\[binary: 2 bytes\]\r\n00ff/);
  assert.equal(safeText("你好 <script>"), "你好 <script>");
});
