/** URL encode/decode helpers distinguishing full URLs from single components. */

export type CodecMode = "component" | "full";

export interface CodecResult {
  ok: boolean;
  value: string;
  error?: string;
}

export function urlEncode(input: string, mode: CodecMode): CodecResult {
  try {
    return {
      ok: true,
      value: mode === "component" ? encodeURIComponent(input) : encodeURI(input),
    };
  } catch (e) {
    return { ok: false, value: "", error: e instanceof Error ? e.message : "Encoding failed" };
  }
}

export function urlDecode(input: string, mode: CodecMode): CodecResult {
  try {
    return {
      ok: true,
      value: mode === "component" ? decodeURIComponent(input) : decodeURI(input),
    };
  } catch (e) {
    return { ok: false, value: "", error: e instanceof Error ? e.message : "Decoding failed" };
  }
}

/** Convenience roundtrip check used by tests. */
export function roundtrip(input: string, mode: CodecMode): boolean {
  const enc = urlEncode(input, mode);
  if (!enc.ok) return false;
  const dec = urlDecode(enc.value, mode);
  return dec.ok && dec.value === input;
}
