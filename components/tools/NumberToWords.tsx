"use client";

import { useMemo, useState } from "react";
import { numberToWordsIndian } from "@/lib/text-tools";

export default function NumberToWords() {
  const [value, setValue] = useState("1234567.50");
  const [copied, setCopied] = useState<string | null>(null);

  const parsed = parseFloat(value.replace(/,/g, ""));
  const valid = value.trim() !== "" && Number.isFinite(parsed);

  const words = useMemo(() => (valid ? numberToWordsIndian(parsed) : ""), [valid, parsed]);
  const cheque = valid ? `Rupees ${words} Only` : "";

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const panel = (id: string, label: string, text: string) => (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
        <button type="button" onClick={() => copy(id, text)} disabled={!text}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-40">
          {copied === id ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <p className="mt-2 break-words text-lg font-semibold leading-relaxed text-slate-800">
        {text || <span className="text-slate-400">—</span>}
      </p>
    </div>
  );

  return (
    <div>
      <label htmlFor="n2w-value" className="mb-1.5 block text-sm font-semibold text-slate-700">
        Enter a number (decimals become paise)
      </label>
      <input id="n2w-value" type="text" inputMode="decimal" value={value}
        onChange={(e) => setValue(e.target.value)} placeholder="e.g. 500000"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200" />
      {valid && (
        <p className="mt-2 text-sm text-slate-500">
          In Indian format: <span className="font-semibold text-slate-700">
            ₹{parsed.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </span>
        </p>
      )}

      <div className="mt-6 grid gap-3">
        {panel("words", "In words (Indian system)", words)}
        {panel("cheque", "Cheque format", cheque)}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {[1000, 100000, 1000000, 10000000, 12345678].map((n) => (
          <button key={n} type="button" onClick={() => setValue(String(n))}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
            ₹{n.toLocaleString("en-IN")}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Uses the Indian system — thousand, lakh, crore — the way amounts are written on
        cheques, demand drafts, agreements and school forms in India. On a cheque, write
        the words starting right after &ldquo;Rupees&rdquo; and end with &ldquo;Only&rdquo;
        so nothing can be added later.
      </p>
    </div>
  );
}
