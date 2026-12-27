"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * One responsive AdSense unit. Renders nothing until both the publisher ID and the
 * slot ID exist, so pages look the same as today until ads are approved.
 */
export function AdSlot({ slot, className = "" }: { slot?: string; className?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  const slotId = slot ?? process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim();
  const pushed = useRef(false);

  useEffect(() => {
    if (!client || !slotId || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a missing script are fine; the page still works.
    }
  }, [client, slotId]);

  if (!client || !slotId) return null;

  return (
    <aside aria-label="Advertisement" className={`my-10 text-center ${className}`}>
      <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-ink/35 uppercase">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
