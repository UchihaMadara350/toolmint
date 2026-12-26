/**
 * JWT decoder — header/payload extraction ONLY.
 * The signature is never verified here (clearly labeled in the UI).
 */

export interface JwtDecoded {
  header: unknown;
  payload: unknown;
  /** Whether a third (signature) segment exists. */
  signaturePresent: boolean;
  signature: string | null;
}

const B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function base64ToBytes(b64: string): Uint8Array {
  const clean = b64.replace(/[^A-Za-z0-9+/=]/g, "");
  const out: number[] = [];
  let buffer = 0;
  let bits = 0;
  for (const ch of clean) {
    if (ch === "=") break;
    const val = B64_CHARS.indexOf(ch);
    if (val < 0) continue;
    buffer = (buffer << 6) | val;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push((buffer >> bits) & 0xff);
    }
  }
  return new Uint8Array(out);
}

export function base64UrlDecode(input: string): string {
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad === 1) throw new Error("Invalid base64url: bad length");
  const padded = pad === 0 ? b64 : b64 + "=".repeat(4 - pad);
  return new TextDecoder().decode(base64ToBytes(padded));
}

export function decodeJwt(token: string): JwtDecoded {
  const parts = token.trim().split(".");
  if (parts.length < 2 || parts.length > 3) {
    throw new Error("A JWT must have 2 or 3 dot-separated segments");
  }
  let header: unknown;
  let payload: unknown;
  try {
    header = JSON.parse(base64UrlDecode(parts[0]));
  } catch {
    throw new Error("Header segment is not valid base64url JSON");
  }
  try {
    payload = JSON.parse(base64UrlDecode(parts[1]));
  } catch {
    throw new Error("Payload segment is not valid base64url JSON");
  }
  return {
    header,
    payload,
    signaturePresent: parts.length === 3,
    signature: parts.length === 3 ? parts[2] : null,
  };
}

/** Format a numeric-date (seconds since epoch) claim for display. */
export function formatJwtDate(seconds: number): string {
  const d = new Date(seconds * 1000);
  return isNaN(d.getTime()) ? "invalid" : d.toUTCString();
}
