/** Pure math for discount, FD, PPF and HRA calculators (India). */

export interface DiscountResult {
  finalPrice: number;
  saved: number;
  effectivePct: number;
}

/** Stacked discounts: first `pct`% off, then an extra `extraPct`% coupon. */
export function discount(price: number, pct: number, extraPct = 0): DiscountResult {
  const afterFirst = price * (1 - pct / 100);
  const finalPrice = afterFirst * (1 - extraPct / 100);
  return {
    finalPrice,
    saved: price - finalPrice,
    effectivePct: price > 0 ? ((price - finalPrice) / price) * 100 : 0,
  };
}

export interface FdResult {
  maturity: number;
  interest: number;
}

/** Fixed deposit maturity with `freq` compoundings per year (4 = quarterly, the Indian bank norm). */
export function fdMaturity(
  principal: number,
  ratePct: number,
  years: number,
  freq = 4
): FdResult {
  const maturity = principal * Math.pow(1 + ratePct / 100 / freq, freq * years);
  return { maturity, interest: maturity - principal };
}

export interface PpfYear {
  year: number;
  deposited: number;
  interest: number;
  balance: number;
}

export interface PpfResult {
  totalDeposited: number;
  totalInterest: number;
  maturity: number;
  yearly: PpfYear[];
}

/**
 * PPF projection. Assumes the yearly deposit is made at the start of each
 * year (the most favourable, commonly quoted case) and interest compounds
 * annually at a constant rate. The government revises the PPF rate
 * quarterly, so this is an estimate, not a guarantee.
 */
export function ppfProjection(yearlyDeposit: number, ratePct: number, years: number): PpfResult {
  const yearly: PpfYear[] = [];
  let balance = 0;
  let totalInterest = 0;
  for (let y = 1; y <= years; y++) {
    balance += yearlyDeposit;
    const interest = balance * (ratePct / 100);
    balance += interest;
    totalInterest += interest;
    yearly.push({ year: y, deposited: yearlyDeposit * y, interest: totalInterest, balance });
  }
  return {
    totalDeposited: yearlyDeposit * years,
    totalInterest,
    maturity: balance,
    yearly,
  };
}

export interface HraResult {
  /** Least of the three statutory limits — the exempt amount. */
  exemption: number;
  taxableHra: number;
  limits: { actualHra: number; rentMinus10PctBasic: number; pctOfBasic: number };
}

/**
 * HRA exemption under the old tax regime (Section 10(13A)):
 * least of (a) actual HRA received, (b) rent paid − 10% of basic,
 * (c) 50% of basic in metro cities / 40% elsewhere. All inputs annual.
 * Basic here means basic salary + DA forming part of retirement benefits.
 */
export function hraExemption(
  basicAnnual: number,
  hraAnnual: number,
  rentAnnual: number,
  metro: boolean
): HraResult {
  const limits = {
    actualHra: hraAnnual,
    rentMinus10PctBasic: Math.max(0, rentAnnual - 0.1 * basicAnnual),
    pctOfBasic: (metro ? 0.5 : 0.4) * basicAnnual,
  };
  const exemption = Math.max(
    0,
    Math.min(limits.actualHra, limits.rentMinus10PctBasic, limits.pctOfBasic)
  );
  return { exemption, taxableHra: Math.max(0, hraAnnual - exemption), limits };
}
