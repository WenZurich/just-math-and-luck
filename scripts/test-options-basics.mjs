
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildOptionsBasics, renderOptionsBasics } from "../src/options-basics.js";

const fixture = {
  ticker: "TEST",
  options: {
    expiration: "2027-01-29",
    paperChain: {
      expiration: "2027-01-29",
      underlyingPrice: 100,
      multiplier: 100,
      calls: [
        { contractSymbol: "FAR", strike: 130, ask: 1 },
        { contractSymbol: "CALL", strike: 100, ask: 5, lastPrice: 4 },
      ],
      puts: [{ contractSymbol: "PUT", strike: 100, ask: 0, lastPrice: 3 }],
    },
  },
};
const f = buildOptionsBasics(fixture);
assert.equal(f.call.symbol, "CALL");
assert.equal(f.call.basis, "ask");
assert.equal(f.put.basis, "last");
assert.equal(f.call.cost, 500);
assert.equal(f.put.cost, 300);
assert.equal(f.call.breakeven, 105);
assert.equal(f.put.breakeven, 97);
assert.deepEqual(f.scenarios.map((s) => [s.price, s.call, s.put]), [
  [80, -500, 1700],
  [90, -500, 700],
  [100, -500, -300],
  [110, 500, -300],
  [120, 1500, -300],
]);
assert.equal(buildOptionsBasics({ ticker: "TEST", options: null }), null);
assert(!renderOptionsBasics({ ticker: "TEST", options: null }).includes("<table"));
const mismatch = structuredClone(fixture);
mismatch.options.paperChain.expiration = "2027-02-19";
assert.equal(buildOptionsBasics(mismatch), null);
const escaped = structuredClone(fixture);
escaped.ticker = "<img src=x>";
assert(!renderOptionsBasics(escaped).includes("<img"));
assert(renderOptionsBasics(fixture).includes('<details class="uo-basics">'));
assert(renderOptionsBasics(fixture, true).includes('<details class="uo-basics" open>'));

const snap = JSON.parse(fs.readFileSync(new URL("../public/data/us-options-snapshot.json", import.meta.url), "utf8"));
const cents = (n) => Math.round(n * 100);
for (const row of snap.tickers || []) {
  const d = buildOptionsBasics(row);
  const html = renderOptionsBasics(row);
  assert(!/undefined|NaN|資料不足|資料不全/.test(html), row.ticker + " guide contains invalid text");
  if (!d) continue;
  for (const kind of ["call", "put"]) {
    const c = d[kind];
    if (!c) continue;
    const source = row.options.paperChain[kind === "call" ? "calls" : "puts"].find((x) => (x.contractSymbol || "") === c.symbol);
    assert(source, row.ticker + " " + kind + " must come from saved chain");
    assert.equal(c.premium, source.ask > 0 ? source.ask : source.lastPrice);
    assert(Math.abs(cents(c.cost) - c.premium * d.multiplier * 100) <= 1);
    for (const s of d.scenarios) {
      const value = kind === "call" ? Math.max(s.price - c.strike, 0) : Math.max(c.strike - s.price, 0);
      const expected = value * d.multiplier - c.cost;
      assert(Math.abs(s[kind] - expected) <= 0.011, row.ticker + " expiry P/L");
      assert(s[kind] >= -c.cost, row.ticker + " buyer loss cannot exceed premium");
    }
  }
}
const src = fs.readFileSync(new URL("../src/options.js", import.meta.url), "utf8");
assert(src.includes("renderOptionsBasics(selected, state.basicsOpen === true)"));
console.log("options basics: all checks passed");
