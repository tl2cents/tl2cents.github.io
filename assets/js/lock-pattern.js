/* Nine-point geometry and a reusable native control. Coordinates follow the screen: y increases downward. */
(() => {
  "use strict";
  const SLOPES = Object.freeze(["0", "∞", "1", "-1", "2", "-2", "1/2", "-1/2"]);
  // Fixed semantic colors: the same direction always uses the same line and indicator color.
  const SLOPE_COLORS = Object.freeze({ "0": "#e65c67", "∞": "#e2b04e", "1": "#81b95d", "-1": "#40b99c", "2": "#48b7d2", "-2": "#648dec", "1/2": "#a77bdf", "-1/2": "#d978b9" });
  const validPoint = point => Number.isInteger(point) && point >= 1 && point <= 9;
  const coords = point => ({ x: (point - 1) % 3, y: Math.floor((point - 1) / 3) });
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
  function slope(from, to) {
    if (!validPoint(from) || !validPoint(to) || from === to) return null;
    const a = coords(from), b = coords(to), dx = b.x - a.x, dy = b.y - a.y;
    if (dx === 0) return "∞";
    const divisor = gcd(dx, dy), sign = dx < 0 ? -1 : 1;
    const numerator = dy / divisor * sign, denominator = dx / divisor * sign;
    return denominator === 1 ? String(numerator) : `${numerator}/${denominator}`;
  }
  function intermediatePoints(from, to) {
    if (!validPoint(from) || !validPoint(to) || from === to) return [];
    const a = coords(from), b = coords(to), dx = b.x - a.x, dy = b.y - a.y, divisor = gcd(dx, dy);
    return Array.from({ length: divisor - 1 }, (_, i) => (a.y + dy / divisor * (i + 1)) * 3 + a.x + dx / divisor * (i + 1) + 1);
  }
  function canAppend(points, point) {
    if (!Array.isArray(points) || !points.every(validPoint) || !validPoint(point)) return { allowed: false, reason: "point" };
    if (points.includes(point)) return { allowed: false, reason: "reuse", point };
    if (points.length) {
      const missing = intermediatePoints(points.at(-1), point).filter(id => !points.includes(id));
      if (missing.length) return { allowed: false, reason: "skip", missing };
    }
    return { allowed: true };
  }
  function validatePattern(points) {
    const result = { legal: false, won: false, reason: "format", segments: [], used: [], missing: [...SLOPES], repeated: [] };
    if (!Array.isArray(points) || points.length > 9) return result;
    const seen = [], counts = new Map();
    for (const point of points) {
      const check = canAppend(seen, point);
      if (!check.allowed) return { ...result, ...check, reason: check.reason };
      if (seen.length) {
        const direction = slope(seen.at(-1), point);
        result.segments.push({ from: seen.at(-1), to: point, slope: direction });
        counts.set(direction, (counts.get(direction) || 0) + 1);
      }
      seen.push(point);
    }
    result.legal = true;
    result.used = [...counts.keys()]; result.missing = SLOPES.filter(value => !counts.has(value));
    result.repeated = [...counts].filter(([, count]) => count > 1).map(([value]) => value);
    result.won = points.length === 9 && result.used.length === 8;
    result.reason = result.won ? "complete" : result.repeated.length ? "slopes" : "incomplete";
    return result;
  }
  const math = { SLOPES, SLOPE_COLORS, validPoint, coords, slope, intermediatePoints, canAppend, validatePattern };
  if (typeof module !== "undefined" && module.exports) module.exports = math;
  if (typeof document === "undefined") return;

  const copy = {
    en: { board: "Nine-point pattern, numbered left to right, top to bottom", undo: "Undo", reset: "Reset", check: "Check pattern", unlock: "Unlock desktop", points: "Points", slopes: "Directions", begin: "Choose a point to begin.", ready: "All points connected. Check your pattern.", success: "Complete. Nine points and eight different directions.", incomplete: "Connect all nine points with eight different directions.", repeat: "A direction is repeated. Undo or reset to try another path.", rules: "How to play", rulesBody: "Use every point once. A line may cross a dot only after that dot has been selected. Opposite directions have the same slope.", controls: "Drag or tap points. Use arrow keys to move, Enter to select, Backspace to undo, and Delete to reset.", selected: "selected", unused: "unused", used: "used", repeated: "repeated", sequence: "Your path", noPath: "No points selected", skip: id => `Select point ${id} before crossing it.`, reuse: id => `Point ${id} is already selected.`, added: (id, count) => `Point ${id} selected. ${count} of eight directions.`, slopeLabel: (value, count) => `Slope ${value}: ${count === 0 ? "unused" : count === 1 ? "used once" : "repeated " + count + " times"}` },
    zh: { board: "九点图案，从左到右、从上到下编号", undo: "撤回", reset: "重置", check: "检查图案", unlock: "解锁桌面", points: "已选点", slopes: "不同方向", begin: "选择一个点开始。", ready: "九点已连接，可以检查图案。", success: "完成：九个点，八种不同方向。", incomplete: "连接全部九个点，使用八种不同方向。", repeat: "有重复方向，可以撤回或重置后再试。", rules: "玩法说明", rulesBody: "每个点只能使用一次。跨过某个点之前，必须先选中过它。方向相反的两条线视为相同斜率。", controls: "拖动或逐点点击。方向键移动，回车选择，退格撤回，Delete 重置。", selected: "已选", unused: "未用", used: "已用", repeated: "重复", sequence: "当前路径", noPath: "尚未选点", skip: id => `跨过 ${id} 号点之前，请先选中它。`, reuse: id => `${id} 号点已经选过。`, added: (id, count) => `已选 ${id} 号点，已用 ${count} 种方向，共八种。`, slopeLabel: (value, count) => `斜率 ${value}：${count === 0 ? "未使用" : count === 1 ? "已使用一次" : "重复使用 " + count + " 次"}` }
  };
  const svgNS = "http://www.w3.org/2000/svg";
  const position = point => ({ x: 50 + coords(point).x * 100, y: 50 + coords(point).y * 100 });
  let serial = 0;
  function create(element, options = {}) {
    if (!(element instanceof HTMLElement)) throw new TypeError("A lock component needs a host element.");
    const id = `lock-pattern-${++serial}`;
    const isGate = options.mode === "gate";
    let points = [], language = options.language === "zh" ? "zh" : "en", focused = 1, gesture = null, message = null, verified = false;
    const controller = new AbortController(), on = (target, name, handler, extra = {}) => target.addEventListener(name, handler, { ...extra, signal: controller.signal });
    element.classList.add("lock-pattern");
    element.innerHTML = `<div class="lock-pattern-layout"><div class="lock-board" role="group" aria-describedby="${id}-controls ${id}-status"><svg class="lock-lines" viewBox="0 0 300 300" aria-hidden="true" focusable="false"></svg></div><div class="lock-pattern-info"><div class="lock-counts"><span data-lock-count="points"></span><span data-lock-count="slopes"></span></div><ol class="lock-slopes" aria-label="Slope coverage"></ol><p class="lock-status" id="${id}-status" role="status" aria-live="polite"></p><div class="lock-actions"><button type="button" data-lock-action="undo"></button><button type="button" data-lock-action="reset"></button><button type="button" class="lock-primary" data-lock-action="check"></button></div><details class="lock-help"><summary></summary><p class="lock-rules"></p><p id="${id}-controls" class="lock-controls"></p><p class="lock-path" dir="ltr"></p></details></div></div>`;
    if (isGate) {
      const help = element.querySelector(".lock-help"), assistive = document.createElement("div");
      assistive.className = "lock-help";
      [...help.children].filter(child => child.tagName !== "SUMMARY").forEach(child => assistive.append(child));
      help.replaceWith(assistive);
    }
    const board = element.querySelector(".lock-board"), lines = element.querySelector(".lock-lines"), status = element.querySelector(".lock-status"), pathLabel = element.querySelector(".lock-path");
    const segmentsLayer = document.createElementNS(svgNS, "g"), preview = document.createElementNS(svgNS, "line");
    preview.classList.add("lock-preview"); preview.style.display = "none"; lines.append(segmentsLayer, preview);
    const buttons = Array.from({ length: 9 }, (_, index) => {
      const button = document.createElement("button"), point = index + 1, pos = position(point);
      button.type = "button"; button.className = "lock-point"; button.dataset.lockPoint = String(point);
      const number = document.createElement("span"); number.className = "lock-point-number"; number.textContent = String(point); button.append(number);
      button.style.left = pos.x / 3 + "%"; button.style.top = pos.y / 3 + "%";
      board.append(button); return button;
    });
    const slopeNodes = SLOPES.map(value => {
      const li = document.createElement("li"); li.dataset.lockSlope = value; li.style.setProperty("--lock-slope-color", SLOPE_COLORS[value]);
      const label = document.createElement("span"); label.textContent = value;
      const count = document.createElement("span"); count.className = "lock-slope-state"; li.append(label, count);
      element.querySelector(".lock-slopes").append(li); return li;
    });
    const label = () => copy[language];
    function stopGesture() {
      const pointer = gesture?.pointerId; gesture = null;
      preview.style.display = "none";
      if (pointer !== undefined && board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
    }
    function render() {
      const words = label(), result = validatePattern(points);
      element.lang = language; element.dataset.lockComplete = String(verified && result.won); element.dataset.lockInvalid = "false";
      board.setAttribute("aria-label", words.board);
      buttons.forEach((button, index) => {
        const order = points.indexOf(index + 1), selected = order !== -1;
        button.tabIndex = focused === index + 1 ? 0 : -1;
        button.classList.toggle("is-selected", selected); button.classList.toggle("is-last", points.at(-1) === index + 1);
        button.setAttribute("aria-pressed", String(selected));
        button.setAttribute("aria-label", language === "zh" ? `${index + 1} 号点${selected ? `，第 ${order + 1} 个已选点` : "，未选"}` : `Point ${index + 1}${selected ? `, selected ${order + 1} of ${points.length}` : ", not selected"}`);
      });
      segmentsLayer.replaceChildren(...result.segments.map(segment => {
        const a = position(segment.from), b = position(segment.to), line = document.createElementNS(svgNS, "line");
        Object.entries({ x1: a.x, y1: a.y, x2: b.x, y2: b.y }).forEach(([key, value]) => line.setAttribute(key, value));
        line.dataset.lockSlope = segment.slope;
        line.style.setProperty("--lock-slope-color", SLOPE_COLORS[segment.slope]);
        if (result.repeated.includes(segment.slope)) line.classList.add("is-repeated");
        return line;
      }));
      element.querySelector('[data-lock-count="points"]').textContent = `${words.points} ${points.length}/9`;
      element.querySelector('[data-lock-count="slopes"]').textContent = `${words.slopes} ${result.used.length}/8`;
      element.querySelector(".lock-slopes").setAttribute("aria-label", words.slopes);
      slopeNodes.forEach((node, index) => {
        const count = result.segments.filter(segment => segment.slope === SLOPES[index]).length;
        node.classList.toggle("is-used", count > 0); node.classList.toggle("is-repeated", count > 1);
        node.setAttribute("aria-label", words.slopeLabel(SLOPES[index], count));
        node.lastElementChild.textContent = count === 0 ? "0" : count === 1 ? "1" : `${count}×`;
      });
      for (const name of ["undo", "reset", "check"]) {
        const button = element.querySelector(`[data-lock-action="${name}"]`);
        const actionName = words[name === "check" && isGate ? "unlock" : name];
        if (isGate) {
          button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-${{undo:"undo",reset:"close",check:"check"}[name]}"></use></svg>`;
          button.setAttribute("aria-label", actionName); button.title = actionName;
        } else button.textContent = actionName;
        button.disabled = name !== "check" && points.length === 0;
      }
      const summary = element.querySelector("summary"); if (summary) summary.textContent = words.rules;
      element.querySelector(".lock-rules").textContent = words.rulesBody;
      element.querySelector(".lock-controls").textContent = words.controls;
      pathLabel.textContent = words.sequence + ": " + (points.join(" → ") || words.noPath);
      status.textContent = message ? message(words) : result.repeated.length ? words.repeat : points.length === 9 ? words.ready : words.begin;
    }
    function add(point, quietReuse = false) {
      verified = false;
      const check = canAppend(points, point);
      if (!check.allowed) {
        if (quietReuse && check.reason === "reuse") return;
        message = words => check.reason === "skip" ? words.skip(check.missing.join(", ")) : words.reuse(point);
        render(); return;
      }
      points = [...points, point]; focused = point;
      const result = validatePattern(points);
      message = words => result.repeated.length ? words.repeat : points.length === 9 ? words.ready : words.added(point, result.used.length);
      render(); options.onChange?.([...points], result);
    }
    function reset() { stopGesture(); points = []; verified = false; message = null; focused = 1; render(); options.onChange?.([], validatePattern([])); }
    function undo() { stopGesture(); points = points.slice(0, -1); verified = false; focused = points.at(-1) || 1; message = null; render(); options.onChange?.([...points], validatePattern(points)); }
    function check() {
      stopGesture(); const result = validatePattern(points); verified = result.won;
      message = words => result.won ? words.success : result.repeated.length ? words.repeat : words.incomplete;
      render(); element.dataset.lockInvalid = String(!result.won); if (result.won) options.onSolved?.([...points], result); return result;
    }
    function hitPoint(event) {
      const rect = board.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width * 300, y = (event.clientY - rect.top) / rect.height * 300;
      const threshold = Math.min(40, 26 / rect.width * 300);
      return buttons.map(button => Number(button.dataset.lockPoint)).find(point => { const pos = position(point); return Math.hypot(pos.x - x, pos.y - y) <= threshold; });
    }
    function previewPointer(event) {
      if (!gesture || !points.length) return;
      const rect = board.getBoundingClientRect(), start = position(points.at(-1));
      preview.setAttribute("x1", start.x); preview.setAttribute("y1", start.y);
      preview.setAttribute("x2", Math.max(0, Math.min(300, (event.clientX - rect.left) / rect.width * 300)));
      preview.setAttribute("y2", Math.max(0, Math.min(300, (event.clientY - rect.top) / rect.height * 300)));
      preview.style.display = "";
    }
    on(board, "pointerdown", event => {
      if (event.button !== 0 || event.isPrimary === false) return;
      const point = hitPoint(event); if (!point) return;
      event.preventDefault(); gesture = { pointerId: event.pointerId, lastHit: point }; board.setPointerCapture(event.pointerId);
      add(point, true); previewPointer(event); buttons[point - 1].focus({ preventScroll: true });
    });
    on(board, "pointermove", event => {
      if (gesture?.pointerId !== event.pointerId) return;
      const point = hitPoint(event);
      if (point && point !== gesture.lastHit) add(point, true);
      gesture.lastHit = point; previewPointer(event);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) on(board, type, stopGesture);
    on(board, "click", event => { if (event.detail === 0) { const point = Number(event.target.closest("[data-lock-point]")?.dataset.lockPoint); if (validPoint(point)) add(point); } });
    on(board, "keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target.closest("[data-lock-point]"); if (!target) return;
      const point = Number(target.dataset.lockPoint), current = coords(point);
      const next = { ArrowLeft: current.x > 0 ? point - 1 : point, ArrowRight: current.x < 2 ? point + 1 : point, ArrowUp: current.y > 0 ? point - 3 : point, ArrowDown: current.y < 2 ? point + 3 : point, Home: 1, End: 9 }[event.key];
      if (next) { event.preventDefault(); focused = next; render(); buttons[next - 1].focus(); }
      else if (/^[1-9]$/.test(event.key)) { event.preventDefault(); add(Number(event.key)); buttons[Number(event.key) - 1].focus(); }
      else if (event.key === "Backspace") { event.preventDefault(); undo(); buttons[focused - 1].focus(); }
      else if (event.key === "Delete") { event.preventDefault(); reset(); buttons[0].focus(); }
    });
    on(element.querySelector('[data-lock-action="undo"]'), "click", () => { undo(); buttons[focused - 1].focus({ preventScroll: true }); });
    on(element.querySelector('[data-lock-action="reset"]'), "click", () => { reset(); buttons[0].focus({ preventScroll: true }); });
    on(element.querySelector('[data-lock-action="check"]'), "click", check);
    render();
    return { reset, undo, check, getPoints: () => [...points], setLanguage(value) { if (["en", "zh"].includes(value)) { language = value; render(); } }, focus: () => buttons[focused - 1].focus({ preventScroll: true }), destroy() { stopGesture(); controller.abort(); element.replaceChildren(); } };
  }
  window.TangLockPattern = { ...math, create };
})();
