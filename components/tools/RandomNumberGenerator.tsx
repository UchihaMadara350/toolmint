"use client";

import { useState } from "react";
import { randomInts } from "@/lib/random-tools";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function RandomNumberGenerator() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [count, setCount] = useState("1");
  const [unique, setUnique] = useState(false);
  const [results, setResults] = useState<number[]>([]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const lo = parseInt(min, 10);
    const hi = parseInt(max, 10);
    const n = parseInt(count, 10);
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) {
      setError("Enter a minimum and maximum.");
      return;
    }
    if (!(n >= 1 && n <= 1000)) {
      setError("Generate between 1 and 1,000 numbers at a time.");
      return;
    }
    if (unique && n > Math.abs(hi - lo) + 1) {
      setError(`Only ${Math.abs(hi - lo) + 1} unique numbers exist in that range.`);
      return;
    }
    setError("");
    setResults(randomInts(lo, hi, n, unique));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(results.join(", "));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="rng-min" className={labelClass}>Minimum</label>
          <input id="rng-min" type="number" value={min}
            onChange={(e) => setMin(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="rng-max" className={labelClass}>Maximum</label>
          <input id="rng-max" type="number" value={max}
            onChange={(e) => setMax(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="rng-count" className={labelClass}>How many</label>
          <input id="rng-count" type="number" min="1" max="1000" value={count}
            onChange={(e) => setCount(e.target.value)} className={inputClass} />
        </div>
      </div>

      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
        <input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)}
          className="h-4 w-4 accent-emerald-600" />
        No repeats (unique numbers, like a lottery draw)
      </label>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={generate}
          className="rounded-xl bg-emerald-600 px-8 py-3 text-sm font-bold text-white transition hover:bg-emerald-700">
          Generate
        </button>
        {results.length > 0 && (
          <button type="button" onClick={copy}
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            {copied ? "Copied ✓" : "Copy results"}
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center" aria-live="polite">
          {results.length === 1 ? (
            <p className="text-6xl font-extrabold tabular-nums text-emerald-900">
              {results[0].toLocaleString("en-IN")}
            </p>
          ) : (
            <p className="break-words text-xl font-bold leading-relaxed tabular-nums text-emerald-900">
              {results.map((r) => r.toLocaleString("en-IN")).join("  ·  ")}
            </p>
          )}
        </div>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Numbers come from your browser&apos;s cryptographic random generator
        (crypto.getRandomValues) with rejection sampling, so every value in the range is
        equally likely — no modulo bias. Handy for dice rolls, draws, classroom picks and
        test data.
      </p>
    </div>
  );
}
