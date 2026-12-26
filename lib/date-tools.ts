/** Pure date math for the date calculator. Dates are local calendar dates. */

export function parseISODate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) {
    return null;
  }
  return d;
}

export function toISODate(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export interface DateDiff {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  businessDays: number;
  /** True when the second date is before the first. */
  reversed: boolean;
}

/** Calendar difference between two dates (order-independent, flags reversal). */
export function dateDiff(a: Date, b: Date): DateDiff {
  const reversed = b.getTime() < a.getTime();
  const [start, end] = reversed ? [b, a] : [a, b];

  // Anchor method: whole clamped months from start, then remaining days.
  // (Borrow-days arithmetic breaks for 29 Feb / 31 Jan start dates.)
  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  let anchor = addToDate(start, totalMonths, "months");
  if (anchor.getTime() > end.getTime()) {
    totalMonths -= 1;
    anchor = addToDate(start, totalMonths, "months");
  }
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const days = Math.round((end.getTime() - anchor.getTime()) / 86400000);

  const totalDays = Math.round((end.getTime() - start.getTime()) / 86400000);
  let businessDays = 0;
  const cursor = new Date(start);
  for (let i = 0; i < totalDays; i++) {
    cursor.setDate(cursor.getDate() + 1);
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) businessDays++;
  }

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    businessDays,
    reversed,
  };
}

export type DateUnit = "days" | "weeks" | "months" | "years";

/** Add (or subtract, with a negative amount) a span to a date. Month/year
 *  arithmetic clamps to the last day of the target month (31 Jan + 1 month
 *  = 28/29 Feb, not 3 Mar). */
export function addToDate(base: Date, amount: number, unit: DateUnit): Date {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  if (unit === "days") d.setDate(d.getDate() + amount);
  else if (unit === "weeks") d.setDate(d.getDate() + amount * 7);
  else {
    const months = unit === "years" ? amount * 12 : amount;
    const day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, lastDay));
  }
  return d;
}
