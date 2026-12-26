"use client";

import { useEffect } from "react";

interface AdSlotProps {
  /** Your AdSense ad-unit ID (the data-ad-slot value from your AdSense account). */
  slotId: string;
  label?: string;
}

/**
 * Renders a real AdSense unit when NEXT_PUBLIC_ADSENSE_CLIENT is set,
 * otherwise a clearly-marked placeholder so the layout never breaks
 * and the build never fails.
 */
export default function AdSlot({ slotId, label = "Advertisement" }: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (!client) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      // Ad blockers can throw here — the page must keep working.
    }
  }, [client]);

  if (!client) {
    return (
      <div
        role="complementary"
        aria-label="Advertisement placeholder"
        className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Advertisement
        </p>
        <p className="max-w-md text-xs text-slate-500">
          Set <code className="rounded bg-slate-200 px-1">NEXT_PUBLIC_ADSENSE_CLIENT</code> to
          enable real ads here.
        </p>
      </div>
    );
  }

  return (
    <div role="complementary" aria-label={label} className="w-full overflow-hidden">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
