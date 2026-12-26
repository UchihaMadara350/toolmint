"use client";

import { pickPromo } from "@/lib/promos";

interface PromoSlotProps {
  /** Slot identifier used for deterministic daily promo rotation. */
  slot: string;
  className?: string;
}

/**
 * First-party promo card shown to visitors running an ad blocker.
 * Pure HTML + Tailwind — no images, no external requests, so blockers
 * can't filter it. Class names deliberately avoid "ad"/"ads"/"banner"/
 * "sponsor" as selectors (cosmetic filters nuke those); the visible
 * "Sponsored" micro-label is plain text and kept for honesty.
 */
export default function PromoSlot({ slot, className = "" }: PromoSlotProps) {
  const promo = pickPromo(slot);
  if (!promo) return null;

  const external = promo.href.startsWith("http");

  return (
    <aside
      role="complementary"
      aria-label="Sponsored"
      className={`pm-card mx-auto w-full max-w-[336px] rounded-xl border bg-white p-5 text-center shadow-sm ${className}`}
      style={{ borderColor: `${promo.accent}66` }}
    >
      <p className="pm-label text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Sponsored
      </p>
      <p className="pm-title mt-2 text-base font-bold text-slate-900">{promo.title}</p>
      <p className="pm-blurb mt-1 text-sm leading-snug text-slate-600">{promo.blurb}</p>
      <a
        href={promo.href}
        {...(external ? { target: "_blank", rel: "sponsored noopener" } : {})}
        className="pm-cta mt-3 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        style={{ backgroundColor: promo.accent }}
      >
        {promo.cta}
      </a>
    </aside>
  );
}
