"use client";

import { useMemo, useState } from "react";
import { decodeJwt, formatJwtDate, type JwtDecoded } from "@/lib/jwt";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const EXAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

function ClaimValue({ value }: { value: unknown }) {
  if (value !== null && typeof value === "object") {
    return (
      <pre className="overflow-x-auto rounded-lg bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-700">
        {JSON.stringify(value, null, 2)}
      </pre>
    );
  }
  if (typeof value === "number" && Number.isInteger(value) && value > 946684800 && value < 4102444800) {
    // Looks like a numeric date (seconds since epoch).
    return (
      <span className="font-mono text-sm text-slate-800">
        {value} <span className="text-slate-500">({formatJwtDate(value)})</span>
      </span>
    );
  }
  return <span className="font-mono text-sm text-slate-800">{String(value)}</span>;
}

export default function JwtDecoder() {
  const [token, setToken] = useState(EXAMPLE);

  const decoded: { ok: true; data: JwtDecoded } | { ok: false; error: string } = useMemo(() => {
    if (!token.trim()) return { ok: false, error: "Paste a JWT to decode it." };
    try {
      return { ok: true, data: decodeJwt(token) };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : "Could not decode this token." };
    }
  }, [token]);

  const section = (title: string, value: unknown) => (
    <section aria-label={title} className="rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">{title}</h3>
      <div className="mt-2">
        {value !== null && typeof value === "object" && !Array.isArray(value) ? (
          <dl className="divide-y divide-slate-100">
            {Object.entries(value as Record<string, unknown>).map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 py-2 sm:flex-row sm:gap-4">
                <dt className="shrink-0 font-mono text-sm font-semibold text-emerald-700 sm:w-24">{k}</dt>
                <dd className="min-w-0 flex-1">
                  <ClaimValue value={v} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <ClaimValue value={value} />
        )}
      </div>
    </section>
  );

  return (
    <div>
      <div
        role="alert"
        className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900"
      >
        <p className="font-bold">Signature NOT verified</p>
        <p className="mt-1">
          This tool only decodes the header and payload — anyone can forge those. Never trust
          a token just because it decodes cleanly; only your server can verify the signature.
        </p>
      </div>

      <label htmlFor="jwt-input" className={`${labelClass} mt-6`}>
        JWT token
      </label>
      <textarea
        id="jwt-input"
        rows={4}
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Paste a JWT here…"
        spellCheck={false}
        className={`${inputClass} font-mono text-sm`}
      />
      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={() => setToken(EXAMPLE)}
          className="text-sm font-semibold text-emerald-700 hover:underline"
        >
          Load example token
        </button>
        <button
          type="button"
          onClick={() => setToken("")}
          className="text-sm font-semibold text-slate-500 hover:underline"
        >
          Clear
        </button>
      </div>

      <div className="mt-6">
        {!decoded.ok ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
            {decoded.error}
          </p>
        ) : (
          <div className="space-y-4">
            {section("Header", decoded.data.header)}
            {section("Payload", decoded.data.payload)}
            <section aria-label="Signature" className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Signature</h3>
              {decoded.data.signaturePresent ? (
                <p className="mt-2 break-all font-mono text-xs text-slate-600">
                  {decoded.data.signature}
                </p>
              ) : (
                <p className="mt-2 text-sm text-slate-600">
                  No signature segment — this token is unsigned.
                </p>
              )}
              <p className="mt-2 text-xs text-slate-500">
                Presented for inspection only. It is not checked against any secret or public key.
              </p>
            </section>
          </div>
        )}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        A JWT has three Base64URL-encoded parts separated by dots: header, payload and
        signature. Decoding happens entirely in your browser, so pasted tokens never leave
        your device — though as a rule, avoid pasting production secrets into any website.
      </p>
    </div>
  );
}
