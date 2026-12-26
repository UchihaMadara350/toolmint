import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { testRegex } from "../lib/regex-test";

describe("testRegex", () => {
  it("finds all global matches with indices", () => {
    const r = testRegex("\\d+", "g", "abc123def45");
    assert.equal(r.ok, true);
    assert.equal(r.matches.length, 2);
    assert.deepEqual(r.matches[0], { index: 3, text: "123", groups: [] });
    assert.deepEqual(r.matches[1], { index: 9, text: "45", groups: [] });
  });

  it("without the g flag returns only the first match", () => {
    const r = testRegex("\\d+", "", "abc123def45");
    assert.equal(r.ok, true);
    assert.equal(r.matches.length, 1);
    assert.equal(r.matches[0].text, "123");
  });

  it("captures groups", () => {
    const r = testRegex("(\\w+)@(\\w+)", "g", "a@x.com b@y.org");
    assert.equal(r.ok, true);
    assert.equal(r.matches.length, 2);
    assert.deepEqual(r.matches[0].groups, ["a", "x"]);
  });

  it("case-insensitive flag matches mixed case", () => {
    const r = testRegex("hello", "gi", "Hello HELLO hello");
    assert.equal(r.ok, true);
    assert.equal(r.matches.length, 3);
  });

  it("invalid pattern returns ok:false with an error message", () => {
    const r = testRegex("(", "g", "test");
    assert.equal(r.ok, false);
    assert.ok(r.error && r.error.length > 0);
    assert.equal(r.matches.length, 0);
  });

  it("invalid flags are rejected", () => {
    const r = testRegex("a", "z", "aaa");
    assert.equal(r.ok, false);
  });

  it("highlight segments cover the whole input in order", () => {
    const r = testRegex("\\d+", "g", "ab12cd3");
    const joined = r.segments.map((s) => s.text).join("");
    assert.equal(joined, "ab12cd3");
    const matched = r.segments.filter((s) => s.matched).map((s) => s.text);
    assert.deepEqual(matched, ["12", "3"]);
  });

  it("zero-length matches do not loop forever", () => {
    const r = testRegex("x*", "g", "ab");
    assert.equal(r.ok, true);
    assert.ok(r.matches.length <= 10);
  });
});
