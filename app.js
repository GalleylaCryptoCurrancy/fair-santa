// Fair Santa core logic — pure functions, testable in Node and browser.
function drawPairs(names, exclusions = [], rng = Math.random) {
  const uniq = [...new Set(names)];
  if (uniq.length !== names.length) throw new Error("Duplicate names are not allowed.");
  if (uniq.length < 3) throw new Error("Need at least 3 participants.");
  const banned = new Set();
  for (const [a, b] of exclusions) { banned.add(a + "→" + b); banned.add(b + "→" + a); }
  const order = [...uniq].sort(() => rng() - 0.5);
  const result = new Array(order.length);
  const used = new Set();
  function bt(i) {
    if (i === order.length) return true;
    const giver = order[i];
    const candidates = uniq.filter(r => r !== giver && !used.has(r) && !banned.has(giver + "→" + r))
      .sort(() => rng() - 0.5);
    for (const r of candidates) {
      result[i] = { giver, receiver: r }; used.add(r);
      if (bt(i + 1)) return true;
      used.delete(r);
    }
    return false;
  }
  if (!bt(0)) throw new Error("No valid draw exists with these exclusions — remove one and retry.");
  return result;
}
// Split a money amount into n shares that sum EXACTLY to the total (integer cents).
function splitBudget(total, n) {
  if (!Number.isInteger(n) || n <= 0) throw new Error("Participant count must be positive.");
  const cents = Math.round(parseFloat(total) * 100);
  if (!Number.isFinite(cents) || cents < 0) throw new Error("Budget must be a non-negative amount.");
  const base = Math.floor(cents / n), rem = cents - base * n;
  return Array.from({ length: n }, (_, i) => ((base + (i < rem ? 1 : 0)) / 100).toFixed(2));
}
// Short deterministic reveal code so a giver can prove their assignment later.
function revealCode(giver, receiver) {
  let h = 2166136261;
  for (const c of giver + "→" + receiver) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}
if (typeof module !== "undefined") module.exports = { drawPairs, splitBudget, revealCode };
