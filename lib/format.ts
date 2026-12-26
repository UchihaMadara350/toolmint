const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inrDecimals = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const num = new Intl.NumberFormat("en-IN");

export function formatINR(value: number): string {
  if (!isFinite(value)) return "—";
  return inr.format(Math.round(value));
}

export function formatINR2(value: number): string {
  if (!isFinite(value)) return "—";
  return inrDecimals.format(value);
}

export function formatNum(value: number): string {
  if (!isFinite(value)) return "—";
  return num.format(Math.round(value));
}
