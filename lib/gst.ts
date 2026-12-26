/** Pure GST math for the GST calculator. India GST only (CGST + SGST split). */

export type GstMode = "exclusive" | "inclusive";

export interface GstBreakdown {
  /** Net price before tax. */
  base: number;
  /** Total GST amount. */
  tax: number;
  /** CGST share (half of GST for intra-state supply). */
  cgst: number;
  /** SGST share (half of GST for intra-state supply). */
  sgst: number;
  /** Gross price including tax. */
  total: number;
}

/**
 * Split a price into base + GST for the given mode.
 * - "exclusive": amount is the net price; GST is added on top.
 * - "inclusive": amount already includes GST; tax is extracted from it.
 */
export function gstBreakdown(amount: number, ratePct: number, mode: GstMode): GstBreakdown {
  const rate = ratePct / 100;
  if (mode === "exclusive") {
    const tax = amount * rate;
    return {
      base: amount,
      tax,
      cgst: tax / 2,
      sgst: tax / 2,
      total: amount + tax,
    };
  }
  const base = rate === 0 ? amount : amount / (1 + rate);
  const tax = amount - base;
  return {
    base,
    tax,
    cgst: tax / 2,
    sgst: tax / 2,
    total: amount,
  };
}

export const GST_RATES = [5, 12, 18, 28] as const;
