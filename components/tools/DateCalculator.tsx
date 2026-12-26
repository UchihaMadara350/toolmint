"use client";

import { useMemo, useState } from "react";
import { addToDate, dateDiff, parseISODate, toISODate, type DateUnit } from "@/lib/date-tools";
import { formatNum } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

function todayISO(): string {
  return toISODate(new Date());
}

function pretty(iso: string): string {
  const d = parseISODate(iso);
  if (!d) return iso;
  return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export default function DateCalculator() {
  const [mode, setMode] = useState<"diff" | "add">("diff");
  const [start, setStart] = useState(todayISO());
  const [end, setEnd] = useState(() => toISODate(addToDate(new Date(), 100, "days")));
  const [amount, setAmount] = useState("90");
  const [unit, setUnit] = useState<DateUnit>("days");
  const [direction, setDirection] = useState<1 | -1>(1);

  const diff = useMemo(() => {
    const a = parseISODate(start);
    const b = parseISODate(end);
    if (!a || !b) return null;
    return dateDiff(a, b);
  }, [start, end]);

  const added = useMemo(() => {
    const a = parseISODate(start);
    const n = parseInt(amount, 10);
    if (!a || !Number.isFinite(n)) return null;
    return toISODate(addToDate(a, direction * n, unit));
  }, [start, amount, unit, direction]);

  return (
    <div>
      <div className="flex gap-2" role="tablist" aria-label="Date calculator mode">
        {[
          { v: "diff" as const, label: "Days between dates" },
          { v: "add" as const, label: "Add / subtract from a date" },
        ].map((o) => (
          <button key={o.v} type="button" role="tab" aria-selected={mode === o.v}
            onClick={() => setMode(o.v)}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
              mode === o.v
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}>
            {o.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="date-start" className={labelClass}>{mode === "diff" ? "Start date" : "Date"}</label>
          <input id="date-start" type="date" value={start}
            onChange={(e) => setStart(e.target.value)} className={inputClass} />
        </div>
        {mode === "diff" ? (
          <div>
            <label htmlFor="date-end" className={labelClass}>End date</label>
            <input id="date-end" type="date" value={end}
              onChange={(e) => setEnd(e.target.value)} className={inputClass} />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label htmlFor="date-dir" className={labelClass}>Direction</label>
              <select id="date-dir" value={direction}
                onChange={(e) => setDirection(Number(e.target.value) as 1 | -1)} className={inputClass}>
                <option value={1}>Add</option>
                <option value={-1}>Subtract</option>
              </select>
            </div>
            <div>
              <label htmlFor="date-amount" className={labelClass}>Amount</label>
              <input id="date-amount" type="number" value={amount}
                onChange={(e) => setAmount(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="date-unit" className={labelClass}>Unit</label>
              <select id="date-unit" value={unit}
                onChange={(e) => setUnit(e.target.value as DateUnit)} className={inputClass}>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {mode === "diff" && diff && (
        <div className="mt-8">
          <div className="rounded-xl bg-emerald-50 p-5 text-center">
            <p className="text-3xl font-extrabold text-emerald-900">
              {diff.years > 0 && `${diff.years} year${diff.years === 1 ? "" : "s"}, `}
              {diff.months} month{diff.months === 1 ? "" : "s"}, {diff.days} day{diff.days === 1 ? "" : "s"}
            </p>
            {diff.reversed && (
              <p className="mt-1 text-sm text-emerald-700">(end date is before the start date)</p>
            )}
          </div>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              ["Total days", formatNum(diff.totalDays)],
              ["Total weeks", formatNum(diff.totalWeeks)],
              ["Business days (Mon–Fri)", formatNum(diff.businessDays)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-slate-100 p-4 text-center">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
                <dd className="mt-1 text-2xl font-extrabold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {mode === "add" && added && (
        <div className="mt-8 rounded-xl bg-emerald-50 p-5 text-center">
          <p className="text-sm font-medium text-emerald-800">
            {direction === 1 ? "Resulting date" : "Date before"} — {pretty(start)}{" "}
            {direction === 1 ? "+" : "−"} {amount || 0} {unit}
          </p>
          <p className="mt-1 text-3xl font-extrabold text-emerald-900">{pretty(added)}</p>
        </div>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Business days exclude Saturdays and Sundays but not public holidays. Adding months
        clamps to the end of shorter months — 31 January plus one month lands on 28/29
        February, the way banks and courts count it.
      </p>
    </div>
  );
}
