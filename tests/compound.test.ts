import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { compoundInterest } from "../lib/compound";

describe("compoundInterest", () => {
  it("10000 at 8% monthly for 10 years ≈ 22196.40", () => {
    const r = compoundInterest(10000, 8, 10, 12);
    assert.ok(Math.abs(r.finalValue - 22196.4) < 0.05, `got ${r.finalValue}`);
  });

  it("yearly compounding: 10000 at 8% for 1 year = 10800", () => {
    const r = compoundInterest(10000, 8, 1, 1);
    assert.ok(Math.abs(r.finalValue - 10800) < 1e-9);
  });

  it("gains = final − invested", () => {
    const r = compoundInterest(5000, 10, 5, 4);
    assert.ok(Math.abs(r.totalGains - (r.finalValue - 5000)) < 1e-9);
    assert.equal(r.invested, 5000);
  });

  it("yearly growth table has one row per year with rising balances", () => {
    const r = compoundInterest(10000, 8, 10, 12);
    assert.equal(r.yearly.length, 10);
    assert.ok(Math.abs(r.yearly[0].balance - 10000 * Math.pow(1 + 0.08 / 12, 12)) < 1e-6);
    for (let i = 1; i < r.yearly.length; i++) {
      assert.ok(r.yearly[i].balance > r.yearly[i - 1].balance);
    }
  });

  it("zero rate keeps principal intact", () => {
    const r = compoundInterest(2500, 0, 7, 12);
    assert.ok(Math.abs(r.finalValue - 2500) < 1e-9);
    assert.ok(Math.abs(r.totalGains) < 1e-9);
  });

  it("more frequent compounding beats yearly at same rate", () => {
    const yearly = compoundInterest(10000, 8, 10, 1).finalValue;
    const monthly = compoundInterest(10000, 8, 10, 12).finalValue;
    assert.ok(monthly > yearly);
  });
});
