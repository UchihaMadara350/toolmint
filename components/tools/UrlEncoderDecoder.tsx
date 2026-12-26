"use client";

import { useMemo, useState } from "react";
import { urlEncode, urlDecode, type CodecMode } from "@/lib/url-codec";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const MODES: { id: CodecMode; label: string; hint: string }[] = [
  {
    id: "component",
    label: "URL component",
    hint: "Encodes everything unsafe, including / ? & = — use for query values and path segments.",
  },
  {
    id: "full",
    label: "Full URL",
    hint: "Keeps URL structure (:// ? & = /) intact and only encodes characters like spaces.",
  },
];

export default function UrlEncoderDecoder() {
  const [mode, setMode] = useState<CodecMode>("component");
  const [encodeInput, setEncodeInput] = useState("https://example.com/search?q=hello world&lang=हिन्दी");
  const [decodeInput, setDecodeInput] = useState("https://example.com/search?q=hello%20world&lang=%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80");
  const [copied, setCopied] = useState<string | null>(null);

  const encoded = useMemo(() => urlEncode(encodeInput, mode), [encodeInput, mode]);
  const decoded = useMemo(() => urlDecode(decodeInput, mode), [decodeInput, mode]);

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
    } catch {
      /* clipboard unavailable — selection still works */
    }
  };

  const panel = (
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    output: { ok: boolean; value: string; error?: string },
    placeholder: string
  ) => (
    <section aria-label={label} className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-bold text-slate-900">{label}</h2>
      <label htmlFor={`${id}-input`} className={`${labelClass} mt-3`}>
        Input
      </label>
      <textarea
        id={`${id}-input`}
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${inputClass} font-mono text-sm`}
      />
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Output</p>
        {output.ok && output.value && (
          <button
            type="button"
            onClick={() => copy(id, output.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {copied === id ? "Copied" : "Copy"}
          </button>
        )}
      </div>
      {output.ok ? (
        <p className="mt-1.5 break-all rounded-xl bg-slate-50 p-3 font-mono text-sm text-slate-800">
          {output.value || <span className="font-sans text-slate-400">Output appears here…</span>}
        </p>
      ) : (
        <p role="alert" className="mt-1.5 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
          {output.error}
        </p>
      )}
    </section>
  );

  return (
    <div>
      <div>
        <span className={labelClass} id="url-mode-label">Encoding mode</span>
        <div role="radiogroup" aria-labelledby="url-mode-label" className="flex rounded-xl border border-slate-300 p-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                mode === m.id ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-slate-500">
          {MODES.find((m) => m.id === mode)?.hint}
        </p>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {panel("url-encode", "Encode", encodeInput, setEncodeInput, encoded, "Paste text or a URL to encode…")}
        {panel("url-decode", "Decode", decodeInput, setDecodeInput, decoded, "Paste percent-encoded text to decode…")}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Percent-encoding replaces unsafe characters with % followed by two hex digits, using
        UTF-8 for non-ASCII text. Everything runs locally in your browser — nothing is
        uploaded.
      </p>
    </div>
  );
}
