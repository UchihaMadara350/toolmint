"use client";

import { useMemo, useState } from "react";
import { fdMaturity } from "@/lib/finance-extra";
import { formatINR } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const FREQS = [
  { value: 4, label: "Quarterly (most banks)" },
  { value: 12, label: "Monthly" },
  { value: 2, label: "Half-yearly" },
  { value: 1, label: "Yearly" },
];

export default function FdCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("5");
  const [freq, setFreq] = useState(4);

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    if (!(p > 0) || !(r >= 0) || !(y > 0)) return null;
    return fdMaturity(p, r, y, freq);
  }, [principal, rate, years, freq]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="fd-principal" className={labelClass}>Deposit amount (₹)</label>
          <input id="fd-principal" type="number" min="0" value={principal}
            onChange={(e) => setPrincipal(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="fd-rate" className={labelClass}>Interest rate (% p.a.)</label>
          <input id="fd-rate" type="number" min="0" step="0.05" value={rate}
            onChange={(e) => setRate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="fd-years" className={labelClass}>Tenure (years)</label>
          <input id="fd-years" type="number" min="0" step="0.25" value={years}
            onChange={(e) => setYears(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="fd-freq" className={labelClass}>Compounding</label>
          <select id="fd-freq" value={freq} onChange={(e) => setFreq(Number(e.target.value))}
            className={inputClass}>
            {FREQS.map((f) => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>
      </div>

      {result ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-50 p-5 text-center">
            <p className="text-sm font-medium text-emerald-800">Maturity amount</p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-900">{formatINR(result.maturity)}</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-5 text-center">
            <p className="text-sm font-medium text-slate-600">Interest earned</p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">{formatINR(result.interest)}</p>
          </div>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">Enter a deposit, rate and tenure.</p>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Indian banks compound FD interest quarterly unless you choose a payout option.
        Senior citizens usually get 0.50% extra. Interest is taxable at your slab rate and
        banks deduct TDS above the yearly threshold — neither is subtracted here.
      </p>
    </div>
  );
}
