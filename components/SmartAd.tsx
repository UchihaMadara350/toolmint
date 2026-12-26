"use client";

import AdSlot from "@/components/AdSlot";
import PromoSlot from "@/components/PromoSlot";
import { useAdBlock } from "@/lib/useAdBlock";

interface SmartAdProps {
  /** Slot identifier, passed through to AdSlot (slotId) and PromoSlot. */
  slot: string;
  className?: string;
}

/**
 * Adblock-aware ad placement:
 * - No ad blocker (or still detecting) → normal AdSense via <AdSlot>.
 * - Ad blocker detected → tasteful first-party <PromoSlot> card instead.
 * Same placements as before, no popups, no interstitials, no sticky bars.
 */
export default function SmartAd({ slot, className }: SmartAdProps) {
  const blocked = useAdBlock();

  if (blocked === true) {
    return <PromoSlot slot={slot} className={className} />;
  }
  return <AdSlot slotId={slot} />;
}
