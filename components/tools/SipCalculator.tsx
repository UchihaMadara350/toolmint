"use client";

import { useMemo, useState } from "react";
import { formatINR } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function SipCalculator() {
  const [monthly, setMonthly] = useState("5000");
  const [annualReturn, setAnnualReturn] = useState("12");
  const [years, setYears] = useState("10");

  const result = useMemo(() => {
    const M = parseFloat(monthly);
    const i = parseFloat(annualReturn) / 1200;
    const n = parseFloat(years) * 12;
    if (!(M > 0) || !(n > 0) || !(parseFloat(annualReturn) >= 0)) return null;

    let futureValue: number;
    if (i === 0) {
      futureValue = M * n;
    } else {
      futureValue = M * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    }
    const invested = M * n;
    const gains = futureValue - invested;
    return { futureValue, invested, gains };
  }, [monthly, annualReturn, years]);

  const gainsPct =
    result && result.futureValue > 0 ? (result.gains / result.futureValue) * 100 : 0;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="sip-monthly" className={labelClass}>
            Monthly investment (₹)
          </label>
          <input
            id="sip-monthly"
            type="number"
            min="0"
            value={monthly}
            onChange={(e) => setMonthly(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="sip-return" className={labelClass}>
            Expected return (% p.a.)
          </label>
          <input
            id="sip-return"
            type="number"
            min="0"
            step="0.5"
            value={annualReturn}
            onChange={(e) => setAnnualReturn(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="sip-years" className={labelClass}>
            Time period (years)
          </label>
          <input
            id="sip-years"
            type="number"
            min="0"
            step="1"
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
              <p className="text-sm font-medium text-emerald-800">Total value</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">
                {formatINR(result.futureValue)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Invested amount</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR(result.invested)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Est. gains</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatINR(result.gains)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div
              className="flex h-4 overflow-hidden rounded-full"
              role="img"
              aria-label={`Invested ${formatINR(result.invested)}, gains ${formatINR(result.gains)}`}
            >
              <div className="bg-sky-500" style={{ width: `${100 - gainsPct}%` }} />
              <div className="bg-emerald-500" style={{ width: `${gainsPct}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-sky-500" />
                Invested
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Gains ({gainsPct.toFixed(1)}%)
              </span>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            This is an estimate assuming a constant annual return, compounded monthly.
            Mutual fund investments are subject to market risk — actual returns will vary.
            This is not investment advice.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter a valid monthly amount, return rate and time period.
        </p>
      )}
    </div>
  );
}
