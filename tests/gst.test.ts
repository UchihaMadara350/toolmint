import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { gstBreakdown } from "../lib/gst";

describe("gstBreakdown", () => {
  it("exclusive: 18% on 1000 adds 180", () => {
    const r = gstBreakdown(1000, 18, "exclusive");
    assert.equal(r.base, 1000);
    assert.equal(r.tax, 180);
    assert.equal(r.total, 1180);
  });

  it("exclusive: CGST and SGST are equal halves", () => {
    const r = gstBreakdown(1000, 18, "exclusive");
    assert.equal(r.cgst, 90);
    assert.equal(r.sgst, 90);
    assert.equal(r.cgst + r.sgst, r.tax);
  });

  it("exclusive: 5% slab", () => {
    const r = gstBreakdown(2000, 5, "exclusive");
    assert.equal(r.tax, 100);
    assert.equal(r.total, 2100);
  });

  it("exclusive: 28% slab", () => {
    const r = gstBreakdown(1000, 28, "exclusive");
    assert.equal(r.tax, 280);
    assert.equal(r.total, 1280);
  });

  it("inclusive: extracts 18% from 1180 back to base 1000", () => {
    const r = gstBreakdown(1180, 18, "inclusive");
    assert.ok(Math.abs(r.base - 1000) < 1e-9);
    assert.ok(Math.abs(r.tax - 180) < 1e-9);
    assert.equal(r.total, 1180);
  });

  it("inclusive: base + tax equals total", () => {
    const r = gstBreakdown(1120, 12, "inclusive");
    assert.ok(Math.abs(r.base + r.tax - r.total) < 1e-9);
    assert.equal(r.cgst, r.sgst);
  });

  it("zero rate: tax is zero in both modes", () => {
    const ex = gstBreakdown(500, 0, "exclusive");
    assert.equal(ex.tax, 0);
    assert.equal(ex.total, 500);
    const inc = gstBreakdown(500, 0, "inclusive");
    assert.equal(inc.tax, 0);
    assert.equal(inc.base, 500);
  });

  it("fractional amounts round-trip cleanly", () => {
    const r = gstBreakdown(999, 18, "exclusive");
    assert.ok(Math.abs(r.total - 1178.82) < 1e-9);
  });
});
