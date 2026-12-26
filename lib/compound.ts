/** Pure compound-interest math (lump-sum, compounded n times per year). */

export interface GrowthRow {
  year: number;
  balance: number;
  interestEarned: number;
}

export interface CompoundResult {
  finalValue: number;
  invested: number;
  totalGains: number;
  /** Balance at the end of each year. */
  yearly: GrowthRow[];
}

export function compoundInterest(
  principal: number,
  annualRatePct: number,
  years: number,
  compoundsPerYear: number
): CompoundResult {
  const r = annualRatePct / 100;
  const n = compoundsPerYear;
  const t = years;
  const finalValue = principal * Math.pow(1 + r / n, n * t);

  const yearly: GrowthRow[] = [];
  for (let y = 1; y <= Math.floor(t); y++) {
    const balance = principal * Math.pow(1 + r / n, n * y);
    yearly.push({
      year: y,
      balance,
      interestEarned: balance - principal,
    });
  }

  return {
    finalValue,
    invested: principal,
    totalGains: finalValue - principal,
    yearly,
  };
}

export const COMPOUND_FREQUENCIES = [
  { id: 1, label: "Yearly" },
  { id: 2, label: "Half-yearly" },
  { id: 4, label: "Quarterly" },
  { id: 12, label: "Monthly" },
] as const;
