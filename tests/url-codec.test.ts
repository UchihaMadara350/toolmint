import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { urlEncode, urlDecode, roundtrip } from "../lib/url-codec";

describe("url codec", () => {
  it("component mode encodes spaces and slashes", () => {
    const r = urlEncode("a b/c?d=e&f", "component");
    assert.equal(r.ok, true);
    assert.equal(r.value, "a%20b%2Fc%3Fd%3De%26f");
  });

  it("full mode leaves URL structure intact", () => {
    const r = urlEncode("https://example.com/a b/c?x=1&y=2", "full");
    assert.equal(r.ok, true);
    assert.equal(r.value, "https://example.com/a%20b/c?x=1&y=2");
  });

  it("decode restores component encoding", () => {
    const r = urlDecode("a%20b%2Fc", "component");
    assert.equal(r.ok, true);
    assert.equal(r.value, "a b/c");
  });

  it("malformed percent sequence fails cleanly", () => {
    const r = urlDecode("100%ZZ sure", "component");
    assert.equal(r.ok, false);
    assert.ok(r.error && r.error.length > 0);
    assert.equal(r.value, "");
  });

  it("roundtrips unicode text in both modes", () => {
    assert.equal(roundtrip("GST on ₹1,000 + हिन्दी", "component"), true);
    assert.equal(roundtrip("https://example.com/₹?q=हिन्दी test", "full"), true);
  });

  it("roundtrips emoji", () => {
    assert.equal(roundtrip("hello 👍 world", "component"), true);
  });
});
