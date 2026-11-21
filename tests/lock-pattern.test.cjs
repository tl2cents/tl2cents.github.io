const test = require("node:test");
const assert = require("node:assert/strict");
const { SLOPES, SLOPE_COLORS, slope, intermediatePoints, canAppend, validatePattern } = require("../assets/js/lock-pattern.js");
test("every normalized slope owns one fixed, distinct indicator and line color", () => {
  assert.deepEqual(Object.keys(SLOPE_COLORS).sort(), [...SLOPES].sort());
  assert.equal(new Set(Object.values(SLOPE_COLORS)).size, 8);
  for (const color of Object.values(SLOPE_COLORS)) assert.match(color, /^#[0-9a-f]{6}$/);
});

// Independent Android skip-table oracle. It deliberately does not call the implementation's geometry.
const skipped = new Map([["1,3",2],["1,7",4],["1,9",5],["2,8",5],["3,7",5],["3,9",6],["4,6",5],["7,9",8]]);
function oracle(points) {
  const used = new Set(), slopes = new Set();
  for (let i = 0; i < points.length; i++) {
    const to = points[i];
    if (used.has(to) || !Number.isInteger(to) || to < 1 || to > 9) return { legal: false, won: false };
    if (i) {
      const from = points[i - 1], mid = skipped.get([from,to].sort((a,b) => a-b).join(","));
      if (mid && !used.has(mid)) return { legal: false, won: false };
      const dx = (to - 1) % 3 - (from - 1) % 3, dy = Math.floor((to - 1) / 3) - Math.floor((from - 1) / 3);
      slopes.add(dx === 0 ? Infinity : dy / dx);
    }
    used.add(to);
  }
  return { legal: true, won: points.length === 9 && slopes.size === 8 };
}
function* permutations(values, prefix = []) {
  if (!values.length) { yield prefix; return; }
  for (let index = 0; index < values.length; index++) yield* permutations([...values.slice(0,index),...values.slice(index+1)], [...prefix,values[index]]);
}
test("the 3×3 grid has eight exact unoriented slopes", () => {
  const all = new Set();
  for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (a !== b) {
    all.add(slope(a,b)); assert.equal(slope(a,b), slope(b,a));
  }
  assert.deepEqual([...all].sort(), [...SLOPES].sort());
  assert.equal(slope(1,6), "1/2"); assert.equal(slope(1,8), "2");
  assert.equal(slope(3,8), "-2"); assert.equal(slope(3,4), "-1/2");
  assert.equal(slope(1,1), null);
});
test("exact intermediate-point restrictions work in both directions", () => {
  for (const [key, mid] of skipped) {
    const [a,b] = key.split(",").map(Number);
    assert.deepEqual(intermediatePoints(a,b), [mid]);
    assert.deepEqual(intermediatePoints(b,a), [mid]);
    assert.equal(canAppend([a],b).allowed, false);
    assert.equal(canAppend([mid,a],b).allowed, true);
  }
  assert.deepEqual(intermediatePoints(1,6), []);
  assert.equal(validatePattern([1,3]).legal, false);
  assert.equal(validatePattern([2,1,3]).legal, true);
});
test("invalid, reused, incomplete, and repeated-slope patterns never unlock", () => {
  for (const path of [null, "123", {}, [1,1], [0], [10], [1.5], [NaN], [Infinity], [true], Array(10).fill(1), [1,3]]) assert.equal(validatePattern(path).won, false);
  assert.equal(validatePattern([1,2,3,6,5,4,7,8,9]).legal, true);
  assert.equal(validatePattern([1,2,3,6,5,4,7,8,9]).won, false);
  assert.equal(validatePattern([1,2,3]).repeated.includes("0"), true);
});
test("all 362880 nine-point orderings match an independent oracle", () => {
  let total = 0, legal = 0, wins = 0;
  const starts = new Set();
  for (const path of permutations([1,2,3,4,5,6,7,8,9])) {
    const expected = oracle(path), actual = validatePattern(path);
    assert.equal(actual.legal, expected.legal, "legal: " + path.join(","));
    assert.equal(actual.won, expected.won, "won: " + path.join(","));
    total++; if (actual.legal) legal++;
    if (actual.won) { wins++; starts.add(path[0]); assert.equal(actual.used.length, 8); assert.equal(new Set(path).size, 9); }
  }
  assert.equal(total, 362880);
  assert.equal(legal, 140704);
  assert.equal(wins, 296);
  assert.ok(wins > 1, "the gate must accept arbitrary winning paths, not a fixed answer");
  assert.ok(starts.size > 1);
  console.log(JSON.stringify({ enumerated: total, legal, maximal: wins, winningStarts: [...starts].sort() }));
});
