"use client";

import { useMemo, useState } from "react";
import { formatNum } from "@/lib/format";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

function todayISO(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  totalHours: number;
}

function calculateAge(dob: Date, at: Date): AgeResult | null {
  if (isNaN(dob.getTime()) || isNaN(at.getTime()) || dob > at) return null;

  // Anchor method (borrow-days arithmetic breaks for 29 Feb / 31 Jan births).
  let totalMonths =
    (at.getFullYear() - dob.getFullYear()) * 12 + (at.getMonth() - dob.getMonth());
  const anchorFor = (m: number) => {
    const d = new Date(dob.getFullYear(), dob.getMonth(), 1);
    d.setMonth(d.getMonth() + m);
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(dob.getDate(), lastDay));
    return d;
  };
  let anchor = anchorFor(totalMonths);
  if (anchor.getTime() > at.getTime()) {
    totalMonths -= 1;
    anchor = anchorFor(totalMonths);
  }
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const days = Math.round((at.getTime() - anchor.getTime()) / 86400000);

  const totalDays = Math.floor((at.getTime() - dob.getTime()) / 86400000);
  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks: Math.floor(totalDays / 7),
    totalDays,
    totalHours: totalDays * 24,
  };
}

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [atDate, setAtDate] = useState(todayISO());

  const result = useMemo(() => {
    if (!dob) return null;
    return calculateAge(new Date(dob + "T00:00:00"), new Date(atDate + "T00:00:00"));
  }, [dob, atDate]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="age-dob" className={labelClass}>
            Date of birth
          </label>
          <input
            id="age-dob"
            type="date"
            value={dob}
            max={todayISO()}
            onChange={(e) => setDob(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="age-at" className={labelClass}>
            Age at this date <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="age-at"
            type="date"
            value={atDate}
            onChange={(e) => setAtDate(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {result ? (
        <div className="mt-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-xl bg-emerald-50 p-5">
              <p className="text-3xl font-extrabold text-emerald-900">{result.years}</p>
              <p className="mt-1 text-sm font-medium text-emerald-800">years</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-5">
              <p className="text-3xl font-extrabold text-emerald-900">{result.months}</p>
              <p className="mt-1 text-sm font-medium text-emerald-800">months</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-5">
              <p className="text-3xl font-extrabold text-emerald-900">{result.days}</p>
              <p className="mt-1 text-sm font-medium text-emerald-800">days</p>
            </div>
          </div>

          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["Total months", formatNum(result.totalMonths)],
              ["Total weeks", formatNum(result.totalWeeks)],
              ["Total days", formatNum(result.totalDays)],
              ["Total hours", formatNum(result.totalHours)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl bg-slate-100 px-5 py-3.5"
              >
                <dt className="text-sm font-medium text-slate-600">{label}</dt>
                <dd className="text-lg font-bold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter your date of birth above to calculate your exact age.
        </p>
      )}
    </div>
  );
}
