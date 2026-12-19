const assert = require("assert");
const { drawPairs, splitBudget, revealCode } = require("./app.js");
for (let trial = 0; trial < 500; trial++) {
  const names = ["Ana","Budi","Citra","Dedi","Eka","Fajar","Gita","Hadi"];
  const pairs = drawPairs(names, [["Ana","Budi"],["Citra","Dedi"]]);
  assert.strictEqual(new Set(pairs.map(p=>p.receiver)).size, names.length, "each receiver once");
  for (const p of pairs) {
    assert.notStrictEqual(p.giver, p.receiver, "no self-draw");
    assert.ok(!((p.giver==="Ana"&&p.receiver==="Budi")||(p.giver==="Budi"&&p.receiver==="Ana")), "exclusion respected");
  }
}
assert.throws(() => drawPairs(["A","B"]), /at least 3/);
assert.throws(() => drawPairs(["A","A","B"]), /Duplicate/);
assert.throws(() => drawPairs(["A","B","C"], [["A","B"],["A","C"]]), /No valid draw/);
const shares = splitBudget("100.00", 3);
assert.deepStrictEqual(shares, ["33.34","33.33","33.33"]);
assert.strictEqual(shares.reduce((s,x)=>s+Math.round(parseFloat(x)*100),0), 10000, "shares sum to total");
assert.strictEqual(revealCode("Ana","Citra"), revealCode("Ana","Citra"), "code deterministic");
assert.notStrictEqual(revealCode("Ana","Citra"), revealCode("Ana","Dedi"));
console.log("ALL TESTS PASS (500 randomized draws + budget + codes)");
