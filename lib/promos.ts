// First-party promo cards shown to ad-block users via <PromoSlot>.
// These are plain HTML/CSS with no external requests, so ad blockers
// can't filter them — a tasteful fallback that keeps the site funded.

export interface Promo {
  id: string;
  title: string;
  blurb: string;
  cta: string;
  href: string;
  /** Accent color (hex) used for the card border tint + CTA button. */
  accent: string;
}

export const PROMOS: Promo[] = [
  {
    id: "pdfmint",
    title: "PDFMint — free PDF tools",
    blurb: "Merge, split & compress PDFs right in your browser. No uploads, no signup.",
    cta: "Try PDFMint",
    href: "https://pdfmint-tools.vercel.app",
    accent: "#0ea5e9",
  },
  {
    id: "pixelmint",
    title: "PixelMint — free photo editor",
    blurb: "Crop, filters & adjustments in your browser. A tiny Photoshop, free.",
    cta: "Open editor",
    href: "https://pixelmint-tools.vercel.app",
    accent: "#8b5cf6",
  },
  {
    id: "toolmint",
    title: "ToolMint — 38 free online tools",
    blurb: "Calculators, converters & generators. Free forever.",
    cta: "Browse tools",
    href: "https://toolmint-tools.vercel.app",
    accent: "#10b981",
  },
  {
    id: "advertise",
    title: "Your brand here",
    blurb: "Reach thousands of tool users every day. One tasteful slot, no popups.",
    cta: "Contact us",
    href: "mailto:rishibapna07@gmail.com",
    accent: "#f59e0b",
  },
  {
    id: "whitelist",
    title: "Support free tools",
    blurb: "ToolMint is free forever. Whitelisting us in your adblocker keeps it that way.",
    cta: "Learn more",
    href: "/about",
    accent: "#64748b",
  },
];

/**
 * Deterministic daily rotation: same slot + same day → same promo,
 * different days/slots spread evenly across the promos.
 */
export function pickPromo(slotId: string): Promo | null {
  if (PROMOS.length === 0) return null;
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const key = `${slotId}|${dateStr}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = ((hash * 31 + key.charCodeAt(i)) >>> 0);
  }
  return PROMOS[hash % PROMOS.length];
}
