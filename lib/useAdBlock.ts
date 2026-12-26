"use client";

import { useEffect, useState } from "react";

/**
 * Detects whether the visitor is running an ad blocker.
 * Returns null while detection is in progress (treat as "not blocked"
 * so normal AdSense output renders first, then swaps if needed).
 *
 * Detection method: a hidden "bait" element carrying the classic class
 * names ad blockers hide via cosmetic filtering. If the bait is hidden
 * or detached, an ad blocker is active.
 */
export function useAdBlock(): boolean | null {
  const [blocked, setBlocked] = useState<boolean | null>(null);

  useEffect(() => {
    const bait = document.createElement("div");
    bait.className = "adsbox ad-placement pub_300x250 textads banner_ad";
    bait.setAttribute("aria-hidden", "true");
    bait.style.position = "absolute";
    bait.style.left = "-9999px";
    bait.style.width = "300px";
    bait.style.height = "250px";
    document.body.appendChild(bait);

    const timer = window.setTimeout(() => {
      const isBlocked =
        !bait.isConnected || bait.offsetParent === null || bait.offsetHeight === 0;
      setBlocked(isBlocked);
    }, 150);

    return () => {
      window.clearTimeout(timer);
      bait.remove();
    };
  }, []);

  return blocked;
}
