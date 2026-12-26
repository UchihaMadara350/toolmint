"use client";

import { useMemo, useState } from "react";
import { discount } from "@/lib/finance-extra";
import { formatINR2 } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function DiscountCalculator() {
  const [price, setPrice] = useState("1999");
  const [pct, setPct] = useState("40");
  const [extra, setExtra] = useState("10");

  const result = useMemo(() => {
    const p = parseFloat(price);
    const d = parseFloat(pct);
    const e = extra.trim() === "" ? 0 : parseFloat(extra);
    if (!(p >= 0) || !(d >= 0 && d <= 100) || !(e >= 0 && e <= 100)) return null;
    return discount(p, d, e);
  }, [price, pct, extra]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="disc-price" className={labelClass}>Original price (₹)</label>
          <input id="disc-price" type="number" min="0" value={price}
            onChange={(e) => setPrice(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="disc-pct" className={labelClass}>Discount (%)</label>
          <input id="disc-pct" type="number" min="0" max="100" value={pct}
            onChange={(e) => setPct(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="disc-extra" className={labelClass}>
            Extra coupon (%) <span className="font-normal text-slate-400">optional</span>
          </label>
          <input id="disc-extra" type="number" min="0" max="100" value={extra}
            onChange={(e) => setExtra(e.target.value)} className={inputClass} />
        </div>
      </div>

      {result ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-emerald-50 p-5 text-center">
            <p className="text-sm font-medium text-emerald-800">You pay</p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-900">{formatINR2(result.finalPrice)}</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-5 text-center">
            <p className="text-sm font-medium text-slate-600">You save</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatINR2(result.saved)}</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-5 text-center">
            <p className="text-sm font-medium text-slate-600">Effective discount</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{result.effectivePct.toFixed(1)}%</p>
          </div>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">Enter a price and a discount between 0 and 100%.</p>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Stacked offers multiply, they don&apos;t add: 40% off plus an extra 10% coupon is
        46% off in total, not 50%. That is why the effective discount above is lower than
        the two percentages added together — the trick behind most sale banners.
      </p>
    </div>
  );
}
