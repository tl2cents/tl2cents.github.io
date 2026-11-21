const test = require("node:test");
const assert = require("node:assert/strict");
const { restoreWallpaper, renderInlineMarkdown, stripInlineMarkdown } = require("../assets/js/desktop-world.js");

test("wallpaper persistence validates choices and migrates the previous preference", () => {
  assert.equal(restoreWallpaper("tang"), "tang");
  assert.equal(restoreWallpaper(null), "clouds");
  assert.equal(restoreWallpaper("missing"), "clouds");
  assert.equal(restoreWallpaper(null, { era: "ice", year: -12000, seed: "old" }), "ice");
  assert.equal(restoreWallpaper(null, { era: "present", year: 2126, seed: "old" }, 2026), "future");
  assert.equal(restoreWallpaper("present", { era: "future", year: 2126, seed: "old" }, 2026), "present");
  assert.equal(restoreWallpaper("future"), "future");
  assert.equal(restoreWallpaper("clouds"), "clouds");
  for (const old of [null, {}, { era: "tang" }, { era: "missing", year: 750, seed: "old" }, { era: "tang", year: 750, seed: "x".repeat(101) }]) {
    assert.equal(restoreWallpaper(null, old), "clouds");
  }
});

test("retired bronze falls back before any legacy future-year migration", () => {
  assert.equal(restoreWallpaper("bronze"), "clouds");
  assert.equal(restoreWallpaper("bronze", { era: "future", year: 2126, seed: "old" }, 2026), "clouds");
  for (const current of [null, "missing", "bronze"]) {
    for (const year of [-1200, 2126]) {
      assert.equal(restoreWallpaper(current, { era: "bronze", year, seed: "old" }, 2026), "clouds");
    }
  }
  for (const current of ["present", "republic", "tang", "mingqing", "ice", "chaos", "future", "clouds"]) {
    assert.equal(restoreWallpaper(current, { era: "bronze", year: 2126, seed: "old" }, 2026), current, "a valid current selection takes precedence");
  }
});

test("renderInlineMarkdown supports nested **[label](url)**, [**label**](url), inline code, italics, and blocks unsafe schemes", () => {
  function makeNode(tag, parent = null) {
    return {
      tag: tag.toLowerCase(),
      parent,
      children: [],
      className: "",
      href: "",
      target: "",
      rel: "",
      _text: "",
      get textContent() {
        if (this.children.length === 0) return this._text;
        return this.children.map(c => typeof c === "string" ? c : c.textContent).join("");
      },
      set textContent(v) {
        this.children = [];
        this._text = String(v);
      },
      append(...items) {
        for (const item of items) {
          if (item && typeof item === "object") item.parent = this;
          this.children.push(item);
        }
      },
      closest(sel) {
        for (let cur = this; cur; cur = cur.parent) {
          if (cur.tag === sel) return cur;
        }
        return null;
      },
      toHtml() {
        const inner = this.children.length
          ? this.children.map(c => typeof c === "string" ? c : c.toHtml()).join("")
          : this._text;
        if (this.tag === "a") return `<a href="${this.href}">${inner}</a>`;
        if (this.className) return `<${this.tag} class="${this.className}">${inner}</${this.tag}>`;
        return `<${this.tag}>${inner}</${this.tag}>`;
      }
    };
  }

  const prevDoc = global.document;
  global.document = { createElement: tag => makeNode(tag) };
  try {
    const p = makeNode("p");
    const bio = "**Ph.D. Candidate in Cybersecurity** at **[UCAS](https://english.ucas.ac.cn/)**; **B.E. in Information Security** from **[USTC](https://en.ustc.edu.cn/)** (2022).";
    renderInlineMarkdown(p, bio);
    assert.equal(
      p.toHtml(),
      '<p><strong>Ph.D. Candidate in Cybersecurity</strong> at <strong><a href="https://english.ucas.ac.cn/">UCAS</a></strong>; <strong>B.E. in Information Security</strong> from <strong><a href="https://en.ustc.edu.cn/">USTC</a></strong> (2022).</p>'
    );
    assert.equal(
      stripInlineMarkdown(bio),
      "Ph.D. Candidate in Cybersecurity at UCAS; B.E. in Information Security from USTC (2022)."
    );

    const p2 = makeNode("p");
    renderInlineMarkdown(p2, "[**Bold Link**](https://tang.cat) · `k-XOR` · *italic* · [bad](javascript:alert(1))");
    assert.equal(
      p2.toHtml(),
      '<p><a href="https://tang.cat"><strong>Bold Link</strong></a> · <code>k-XOR</code> · <em>italic</em> · [bad](javascript:alert(1))</p>'
    );

    // Inside an outer <a>, nested [link](url) renders <span class="md-inline-link"> instead of illegal nested <a>
    const outerA = makeNode("a");
    const innerP = makeNode("p", outerA);
    renderInlineMarkdown(innerP, "Playable at [tang.cat/lock-game](https://tang.cat/lock-game).");
    assert.equal(
      innerP.toHtml(),
      '<p>Playable at <span class="md-inline-link">tang.cat/lock-game</span>.</p>'
    );
  } finally {
    global.document = prevDoc;
  }
});
