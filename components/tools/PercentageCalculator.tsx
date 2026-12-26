"use client";

import { useMemo, useState } from "react";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

type Mode = "of" | "is-what" | "change";

const modes: { id: Mode; label: string }[] = [
  { id: "of", label: "X% of Y" },
  { id: "is-what", label: "X is what % of Y" },
  { id: "change", label: "% increase / decrease" },
];

function formatPct(n: number): string {
  if (!isFinite(n)) return "—";
  return `${Number(n.toFixed(2))}%`;
}

function formatVal(n: number): string {
  if (!isFinite(n)) return "—";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [a, setA] = useState("20");
  const [b, setB] = useState("150");

  const result = useMemo(() => {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) return null;

    if (mode === "of") {
      return { sentence: `${x}% of ${formatVal(y)}`, value: `${formatVal((x * y) / 100)}` };
    }
    if (mode === "is-what") {
      if (y === 0) return null;
      return { sentence: `${formatVal(x)} is what % of ${formatVal(y)}`, value: formatPct((x / y) * 100) };
    }
    // change
    if (x === 0) return null;
    const change = ((y - x) / Math.abs(x)) * 100;
    const dir = change > 0 ? "increase" : change < 0 ? "decrease" : "no change";
    return {
      sentence: `Change from ${formatVal(x)} to ${formatVal(y)}`,
      value: `${formatPct(Math.abs(change))} ${dir}`,
    };
  }, [mode, a, b]);

  return (
    <div>
      <div role="tablist" aria-label="Percentage calculation type" className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={mode === m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              mode === m.id
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pct-a" className={labelClass}>
            {mode === "change" ? "From (old value)" : "X"}
          </label>
          <input
            id="pct-a"
            type="number"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pct-b" className={labelClass}>
            {mode === "change" ? "To (new value)" : "Y"}
          </label>
          <input
            id="pct-b"
            type="number"
            value={b}
            onChange={(e) => setB(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div aria-live="polite" className="mt-8 rounded-xl bg-emerald-50 p-6 text-center">
        {result ? (
          <>
            <p className="text-sm font-medium text-emerald-800">{result.sentence} =</p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-900">{result.value}</p>
          </>
        ) : (
          <p className="text-slate-500">Enter valid numbers to calculate.</p>
        )}
      </div>

      <div className="mt-6 rounded-xl bg-slate-100 p-5 text-sm leading-relaxed text-slate-600">
        <p className="font-semibold text-slate-800">Formulas used</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>X% of Y = (X ÷ 100) × Y</li>
          <li>X is what % of Y = (X ÷ Y) × 100</li>
          <li>% change = ((New − Old) ÷ |Old|) × 100</li>
        </ul>
      </div>
    </div>
  );
}
