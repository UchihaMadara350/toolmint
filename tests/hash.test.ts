import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { sha256Hex, md5Hex } from "../lib/hash";

const nodeSha256 = (s: string) => createHash("sha256").update(s, "utf8").digest("hex");
const nodeMd5 = (s: string) => createHash("md5").update(s, "utf8").digest("hex");

describe("sha256Hex", () => {
  it("matches the empty-string vector", () => {
    assert.equal(sha256Hex(""), "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
  });

  it('matches the "abc" vector (verified against sha256sum/openssl)', () => {
    assert.equal(sha256Hex("abc"), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  });

  it("matches node crypto on several inputs incl. unicode", () => {
    const inputs = [
      "hello world",
      "ToolMint free online tools",
      "GST 18% on ₹1,000",
      "emoji 👍 and हिन्दी text",
      "a".repeat(1000),
      "The quick brown fox jumps over the lazy dog",
    ];
    for (const s of inputs) {
      assert.equal(sha256Hex(s), nodeSha256(s), `mismatch for ${JSON.stringify(s.slice(0, 20))}`);
    }
  });

  it("output is 64 lowercase hex chars", () => {
    assert.match(sha256Hex("test"), /^[0-9a-f]{64}$/);
  });
});

describe("md5Hex", () => {
  it("matches the empty-string vector", () => {
    assert.equal(md5Hex(""), "d41d8cd98f00b204e9800998ecf8427e");
  });

  it('matches the "abc" vector', () => {
    assert.equal(md5Hex("abc"), "900150983cd24fb0d6963f7d28e17f72");
  });

  it("matches node crypto on several inputs incl. unicode", () => {
    const inputs = [
      "hello world",
      "password123",
      "emoji 👍 and हिन्दी text",
      "b".repeat(500),
      "The quick brown fox jumps over the lazy dog",
    ];
    for (const s of inputs) {
      assert.equal(md5Hex(s), nodeMd5(s), `mismatch for ${JSON.stringify(s.slice(0, 20))}`);
    }
  });

  it("output is 32 lowercase hex chars", () => {
    assert.match(md5Hex("test"), /^[0-9a-f]{32}$/);
  });
});
