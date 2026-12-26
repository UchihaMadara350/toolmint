import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { decodeJwt, formatJwtDate, base64UrlDecode } from "../lib/jwt";

// The canonical jwt.io example token.
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
  "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ." +
  "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

describe("decodeJwt", () => {
  it("decodes the header of the jwt.io example", () => {
    const d = decodeJwt(TOKEN);
    assert.deepEqual(d.header, { alg: "HS256", typ: "JWT" });
  });

  it("decodes the payload of the jwt.io example", () => {
    const d = decodeJwt(TOKEN);
    assert.deepEqual(d.payload, { sub: "1234567890", name: "John Doe", iat: 1516239022 });
  });

  it("reports the signature segment as present but unverified", () => {
    const d = decodeJwt(TOKEN);
    assert.equal(d.signaturePresent, true);
    assert.equal(d.signature, "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c");
  });

  it("handles unsigned (2-segment) tokens", () => {
    const unsigned = TOKEN.split(".").slice(0, 2).join(".");
    const d = decodeJwt(unsigned);
    assert.equal(d.signaturePresent, false);
    assert.equal(d.signature, null);
    assert.deepEqual(d.payload, { sub: "1234567890", name: "John Doe", iat: 1516239022 });
  });

  it("rejects tokens with the wrong segment count", () => {
    assert.throws(() => decodeJwt("abc"), /dot-separated/);
    assert.throws(() => decodeJwt("a.b.c.d"), /dot-separated/);
  });

  it("rejects non-JSON payloads", () => {
    assert.throws(() => decodeJwt("bm90LWpzb24.bm90LWpzb24."), /Header segment/);
  });

  it("decodes unicode payloads (base64url − and _)", () => {
    // {"name":"हिन्दी 👍"} — contains base64url _ characters
    const payloadB64u = "eyJuYW1lIjoi4KS54KS_4KSo4KWN4KSm4KWAIPCfkY0ifQ";
    const json = base64UrlDecode(payloadB64u);
    assert.deepEqual(JSON.parse(json), { name: "हिन्दी 👍" });
  });
});

describe("formatJwtDate", () => {
  it("formats iat 1516239022 as a UTC date", () => {
    assert.equal(formatJwtDate(1516239022), "Thu, 18 Jan 2018 01:30:22 GMT");
  });

  it("flags invalid dates", () => {
    assert.equal(formatJwtDate(NaN), "invalid");
  });
});
