"use client";

import { useMemo, useState } from "react";
import { gstBreakdown, GST_RATES, type GstMode } from "@/lib/gst";
import { formatINR2 } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const MODES: { id: GstMode; label: string; hint: string }[] = [
  { id: "exclusive", label: "GST exclusive", hint: "Amount is the net price; GST is added on top" },
  { id: "inclusive", label: "GST inclusive", hint: "Amount already includes GST; tax is extracted" },
];

export default function GstCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState<number>(18);
  const [mode, setMode] = useState<GstMode>("exclusive");

  const result = useMemo(() => {
    const a = parseFloat(amount);
    if (!(a >= 0) || !isFinite(a)) return null;
    return gstBreakdown(a, rate, mode);
  }, [amount, rate, mode]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="gst-amount" className={labelClass}>
            Amount (₹)
          </label>
          <input
            id="gst-amount"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gst-rate" className={labelClass}>
            GST rate
          </label>
          <select
            id="gst-rate"
            value={rate}
            onChange={(e) => setRate(parseInt(e.target.value, 10))}
            className={inputClass}
          >
            {GST_RATES.map((r) => (
              <option key={r} value={r}>
                {r}%
              </option>
            ))}
          </select>
        </div>
        <div>
          <span className={labelClass} id="gst-mode-label">
            Price type
          </span>
          <div role="radiogroup" aria-labelledby="gst-mode-label" className="flex rounded-xl border border-slate-300 p-1">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  mode === m.id
                    ? "bg-emerald-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        {MODES.find((m) => m.id === mode)?.hint}
      </p>

      {result ? (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">Total price</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">
                {formatINR2(result.total)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Net price</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR2(result.base)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Total GST ({rate}%)</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR2(result.tax)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">CGST + SGST</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR2(result.cgst)} <span className="text-base font-semibold text-slate-500">each</span>
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <caption className="sr-only">GST breakdown</caption>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-slate-700">Net price (before tax)</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatINR2(result.base)}</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-slate-700">CGST ({rate / 2}%)</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatINR2(result.cgst)}</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-slate-700">SGST ({rate / 2}%)</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatINR2(result.sgst)}</td>
                </tr>
                <tr className="bg-emerald-50">
                  <td className="px-4 py-3 font-bold text-emerald-900">Total (incl. GST)</td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-900">{formatINR2(result.total)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            For intra-state sales in India, GST splits equally into CGST (Centre) and SGST
            (State). Inter-state sales use IGST instead, at the same total rate. Results are
            estimates for planning — confirm invoice figures with your accountant.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter a valid amount to see the GST breakdown.
        </p>
      )}
    </div>
  );
}
