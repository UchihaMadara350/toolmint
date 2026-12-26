"use client";

import { useMemo, useState } from "react";
import { compoundInterest, COMPOUND_FREQUENCIES } from "@/lib/compound";
import { formatINR } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("10");
  const [freq, setFreq] = useState<number>(12);

  const result = useMemo(() => {
    const P = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(years);
    if (!(P > 0) || !(r >= 0) || !(t > 0) || !isFinite(P + r + t)) return null;
    return compoundInterest(P, r, t, freq);
  }, [principal, rate, years, freq]);

  const maxBalance = result?.yearly.length
    ? Math.max(...result.yearly.map((row) => row.balance))
    : 0;
  const gainsPct =
    result && result.finalValue > 0
      ? (result.totalGains / result.finalValue) * 100
      : 0;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="ci-principal" className={labelClass}>
            Principal (₹)
          </label>
          <input
            id="ci-principal"
            type="number"
            min="0"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ci-rate" className={labelClass}>
            Interest rate (% p.a.)
          </label>
          <input
            id="ci-rate"
            type="number"
            min="0"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ci-years" className={labelClass}>
            Years
          </label>
          <input
            id="ci-years"
            type="number"
            min="0"
            step="1"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ci-freq" className={labelClass}>
            Compounding
          </label>
          <select
            id="ci-freq"
            value={freq}
            onChange={(e) => setFreq(parseInt(e.target.value, 10))}
            className={inputClass}
          >
            {COMPOUND_FREQUENCIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result ? (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">Final value</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">
                {formatINR(result.finalValue)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">You invested</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR(result.invested)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Interest earned</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR(result.totalGains)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div
              className="flex h-4 overflow-hidden rounded-full"
              role="img"
              aria-label={`Invested ${formatINR(result.invested)}, gains ${formatINR(result.totalGains)}`}
            >
              <div className="bg-emerald-500" style={{ width: `${100 - gainsPct}%` }} />
              <div className="bg-amber-400" style={{ width: `${gainsPct}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Invested
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
                Gains ({gainsPct.toFixed(1)}%)
              </span>
            </div>
          </div>

          {result.yearly.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-bold text-slate-900">Year-by-year growth</h3>
              <div className="mt-4 flex h-40 items-end gap-1.5" role="img" aria-label="Bar chart of balance growth by year">
                {result.yearly.map((row) => (
                  <div key={row.year} className="flex flex-1 flex-col items-center gap-1" title={`Year ${row.year}: ${formatINR(row.balance)}`}>
                    <div
                      className="w-full rounded-t bg-emerald-500/80 transition hover:bg-emerald-500"
                      style={{ height: `${maxBalance > 0 ? (row.balance / maxBalance) * 100 : 0}%`, minHeight: "4px" }}
                    />
                    <span className="text-[10px] text-slate-500">{row.year}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 max-h-64 overflow-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <caption className="sr-only">Yearly balance and interest</caption>
                  <thead className="sticky top-0 bg-slate-50">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 text-left font-semibold text-slate-700">Year</th>
                      <th scope="col" className="px-4 py-2.5 text-right font-semibold text-slate-700">Balance</th>
                      <th scope="col" className="px-4 py-2.5 text-right font-semibold text-slate-700">Interest earned</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.yearly.map((row) => (
                      <tr key={row.year} className="bg-white">
                        <td className="px-4 py-2 text-slate-700">{row.year}</td>
                        <td className="px-4 py-2 text-right font-medium text-slate-900">{formatINR(row.balance)}</td>
                        <td className="px-4 py-2 text-right text-emerald-700">+{formatINR(row.interestEarned)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <p className="mt-6 text-sm text-slate-500">
            Growth follows A = P × (1 + r/n)^(n×t). Figures assume a constant rate and
            ignore taxes, inflation and fees — use them for planning, not as a promise of
            returns.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter a valid principal, rate and tenure to see the growth.
        </p>
      )}
    </div>
  );
}
