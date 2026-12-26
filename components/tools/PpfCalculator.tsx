"use client";

import { useMemo, useState } from "react";
import { ppfProjection } from "@/lib/finance-extra";
import { formatINR } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function PpfCalculator() {
  const [deposit, setDeposit] = useState("150000");
  const [rate, setRate] = useState("7.1");
  const [years, setYears] = useState("15");

  const result = useMemo(() => {
    const d = parseFloat(deposit);
    const r = parseFloat(rate);
    const y = Math.floor(parseFloat(years));
    if (!(d > 0) || !(r >= 0) || !(y >= 1 && y <= 50)) return null;
    return ppfProjection(d, r, y);
  }, [deposit, rate, years]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="ppf-deposit" className={labelClass}>Yearly deposit (₹)</label>
          <input id="ppf-deposit" type="number" min="0" max="150000" value={deposit}
            onChange={(e) => setDeposit(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500">PPF cap is ₹1.5 lakh per year.</p>
        </div>
        <div>
          <label htmlFor="ppf-rate" className={labelClass}>Interest rate (% p.a.)</label>
          <input id="ppf-rate" type="number" min="0" step="0.05" value={rate}
            onChange={(e) => setRate(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500">Government revises this quarterly.</p>
        </div>
        <div>
          <label htmlFor="ppf-years" className={labelClass}>Years</label>
          <input id="ppf-years" type="number" min="1" max="50" step="1" value={years}
            onChange={(e) => setYears(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500">15-year lock-in, extendable in 5-year blocks.</p>
        </div>
      </div>

      {result ? (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">Maturity value</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">{formatINR(result.maturity)}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Total deposited</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatINR(result.totalDeposited)}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Tax-free interest</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatINR(result.totalInterest)}</p>
            </div>
          </div>

          <div className="mt-6 max-h-64 overflow-auto rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-slate-600">Year</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-600">Deposited</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-600">Interest so far</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-600">Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.yearly.map((row) => (
                  <tr key={row.year} className="border-t border-slate-100">
                    <td className="px-4 py-2 text-slate-700">{row.year}</td>
                    <td className="px-4 py-2 text-right text-slate-700">{formatINR(row.deposited)}</td>
                    <td className="px-4 py-2 text-right text-slate-700">{formatINR(row.interest)}</td>
                    <td className="px-4 py-2 text-right font-semibold text-slate-900">{formatINR(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mt-8 text-center text-slate-500">Enter a yearly deposit, rate and years (1–50).</p>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Assumes you deposit at the start of each year (depositing before the 5th of April
        earns a full year&apos;s interest) and the rate stays constant. PPF interest and
        maturity are fully tax-free (EEE), which is why the effective return beats most FDs
        for taxpayers.
      </p>
    </div>
  );
}
