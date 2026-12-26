"use client";

import React, { useEffect } from "react";
import { SITE_CONFIG } from "@/config/site";
import { useAppPreferences } from "@/components/Providers";

interface AdSlotProps {
  slotKey: keyof typeof SITE_CONFIG.adsense.slots;
  label?: string;
  format?: "horizontal" | "rectangle" | "auto";
  className?: string;
}

export function AdSlot({
  slotKey,
  label = "Responsive Display Ad Unit",
  format = "auto",
  className = "",
}: AdSlotProps) {
  const { showAdPreview } = useAppPreferences();
  const { enableLiveAds, publisherId, slots } = SITE_CONFIG.adsense;

  const active = enableLiveAds && /^\d{10}$/.test(slots[slotKey]);
  useEffect(() => {
    if (active && typeof window !== "undefined") {
      try {
        // @ts-expect-error adsbygoogle global array
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ignore duplicate push
      }
    }
  }, [active]);

  if (active) {
    return (
      <div className={`my-6 overflow-hidden text-center ${className}`}>
        <div className="mb-1 text-[10px] uppercase tracking-widest text-zinc-400">
          Sponsored
        </div>
        <ins
          className="adsbygoogle block"
          data-ad-client={publisherId}
          data-ad-slot={slots[slotKey]}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  if (!showAdPreview) return null;

  return (
    <div
      className={`my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-100/60 px-4 py-4 text-center dark:border-zinc-800 dark:bg-zinc-900/40 ${
        format === "rectangle" ? "min-h-[110px]" : "min-h-[84px]"
      } ${className}`}
    >
      <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
        Ad Placement
      </span>
      <p className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
        {label}
      </p>
    </div>
  );
}
