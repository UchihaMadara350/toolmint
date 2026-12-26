"use client";

import { useMemo, useState } from "react";
import { hraExemption } from "@/lib/finance-extra";
import { formatINR } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function HraCalculator() {
  const [basic, setBasic] = useState("600000");
  const [hra, setHra] = useState("300000");
  const [rent, setRent] = useState("240000");
  const [metro, setMetro] = useState(true);

  const result = useMemo(() => {
    const b = parseFloat(basic);
    const h = parseFloat(hra);
    const r = parseFloat(rent);
    if (!(b > 0) || !(h >= 0) || !(r >= 0)) return null;
    return hraExemption(b, h, r, metro);
  }, [basic, hra, rent, metro]);

  const rows = result
    ? [
        ["Actual HRA received", result.limits.actualHra],
        ["Rent paid − 10% of basic", result.limits.rentMinus10PctBasic],
        [`${metro ? "50%" : "40%"} of basic (${metro ? "metro" : "non-metro"})`, result.limits.pctOfBasic],
      ] as const
    : [];

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="hra-basic" className={labelClass}>Annual basic salary (₹)</label>
          <input id="hra-basic" type="number" min="0" value={basic}
            onChange={(e) => setBasic(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="hra-received" className={labelClass}>Annual HRA received (₹)</label>
          <input id="hra-received" type="number" min="0" value={hra}
            onChange={(e) => setHra(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="hra-rent" className={labelClass}>Annual rent paid (₹)</label>
          <input id="hra-rent" type="number" min="0" value={rent}
            onChange={(e) => setRent(e.target.value)} className={inputClass} />
        </div>
        <div>
          <span className={labelClass}>City type</span>
          <div className="flex gap-2">
            {[
              { v: true, label: "Metro (Delhi, Mumbai, Kolkata, Chennai)" },
              { v: false, label: "Non-metro" },
            ].map((o) => (
              <button key={o.label} type="button" onClick={() => setMetro(o.v)}
                aria-pressed={metro === o.v}
                className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                  metro === o.v
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">HRA exemption (tax-free)</p>
              <p className="mt-1 text-3xl font-extrabold text-emerald-900">{formatINR(result.exemption)}</p>
              <p className="mt-1 text-xs text-emerald-700">{formatINR(result.exemption / 12)} per month</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Taxable HRA</p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900">{formatINR(result.taxableHra)}</p>
              <p className="mt-1 text-xs text-slate-500">added to your taxable salary</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2">
            {rows.map(([label, value]) => (
              <li key={label}
                className={`flex items-center justify-between rounded-xl px-5 py-3 ${
                  value === result.exemption ? "bg-emerald-50 font-semibold text-emerald-900" : "bg-slate-100 text-slate-700"
                }`}>
                <span className="text-sm">{label}{value === result.exemption ? " ← lowest, this applies" : ""}</span>
                <span>{formatINR(value)}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-8 text-center text-slate-500">Enter your annual basic, HRA and rent.</p>
      )}

      <p className="mt-6 text-sm text-slate-500">
        HRA exemption is available only under the old tax regime and only if you actually
        pay rent — keep rent receipts, and your landlord&apos;s PAN if yearly rent exceeds
        ₹1 lakh. Bengaluru, Hyderabad and Pune count as non-metro for HRA despite the rents.
      </p>
    </div>
  );
}
