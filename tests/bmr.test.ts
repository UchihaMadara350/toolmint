import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mifflinStJeor, tdee, calorieTargets } from "../lib/bmr";

describe("mifflinStJeor", () => {
  it("male 70kg/175cm/30y = 1648.75", () => {
    const bmr = mifflinStJeor(70, 175, 30, "male");
    assert.ok(Math.abs(bmr - 1648.75) < 1e-9, `got ${bmr}`);
  });

  it("female 60kg/165cm/28y = 1330.25", () => {
    const bmr = mifflinStJeor(60, 165, 28, "female");
    assert.ok(Math.abs(bmr - 1330.25) < 1e-9, `got ${bmr}`);
  });

  it("sex constant differs by exactly 166", () => {
    const m = mifflinStJeor(70, 175, 30, "male");
    const f = mifflinStJeor(70, 175, 30, "female");
    assert.ok(Math.abs(m - f - 166) < 1e-9);
  });
});

describe("tdee", () => {
  it("scales BMR by the activity multiplier", () => {
    assert.ok(Math.abs(tdee(1648.75, 1.55) - 2555.5625) < 1e-9);
    assert.ok(Math.abs(tdee(1648.75, 1.2) - 1978.5) < 1e-9);
  });
});

describe("calorieTargets", () => {
  it("lose/maintain/gain spread", () => {
    const t = calorieTargets(2555.56);
    assert.ok(Math.abs(t.lose - 2055.56) < 0.01);
    assert.equal(t.maintain, 2555.56);
    assert.ok(Math.abs(t.gain - 2855.56) < 0.01);
  });
});
