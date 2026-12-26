"use client";

import { useMemo, useState } from "react";
import { formatINR } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState("1000000");
  const [annualRate, setAnnualRate] = useState("8.5");
  const [years, setYears] = useState("20");

  const result = useMemo(() => {
    const P = parseFloat(principal);
    const r = parseFloat(annualRate) / 1200;
    const n = parseFloat(years) * 12;
    if (!(P > 0) || !(r >= 0) || !(n > 0)) return null;

    let emi: number;
    if (r === 0) {
      emi = P / n;
    } else {
      const pow = Math.pow(1 + r, n);
      emi = (P * r * pow) / (pow - 1);
    }
    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;
    return { emi, totalPayment, totalInterest, principal: P };
  }, [principal, annualRate, years]);

  const interestPct =
    result && result.totalPayment > 0
      ? (result.totalInterest / result.totalPayment) * 100
      : 0;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="emi-principal" className={labelClass}>
            Loan amount (₹)
          </label>
          <input
            id="emi-principal"
            type="number"
            min="0"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="emi-rate" className={labelClass}>
            Interest rate (% p.a.)
          </label>
          <input
            id="emi-rate"
            type="number"
            min="0"
            step="0.1"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="emi-years" className={labelClass}>
            Tenure (years)
          </label>
          <input
            id="emi-years"
            type="number"
            min="0"
            step="0.5"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {result ? (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">Monthly EMI</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">
                {formatINR(result.emi)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Total interest</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR(result.totalInterest)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Total payment</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR(result.totalPayment)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div
              className="flex h-4 overflow-hidden rounded-full"
              role="img"
              aria-label={`Principal ${formatINR(result.principal)}, interest ${formatINR(result.totalInterest)}`}
            >
              <div className="bg-emerald-500" style={{ width: `${100 - interestPct}%` }} />
              <div className="bg-amber-400" style={{ width: `${interestPct}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Principal
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
                Interest ({interestPct.toFixed(1)}%)
              </span>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            EMI is calculated with the reducing-balance formula. Actual bank figures may
            differ slightly due to processing fees, rounding and the exact disbursement
            date.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter a valid loan amount, interest rate and tenure to see your EMI.
        </p>
      )}
    </div>
  );
}
