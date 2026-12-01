"use client";

import React from "react";
import { Pin, Share2 } from "lucide-react";
import { useAppPreferences } from "@/components/Providers";

export function ToolClientTracker({
  slug,
  toolName,
}: {
  slug: string;
  toolName?: string;
}) {
  const { pinnedSlugs, togglePin, recordVisit, notify } = useAppPreferences();
  const isPinned = pinnedSlugs.includes(slug);

  React.useEffect(() => {
    recordVisit(slug);
  }, [slug, recordVisit]);

  const copyShareUrl = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      notify("Copied tool link to clipboard");
    }
  };

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={copyShareUrl}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-blue-400"
      >
        <Share2 className="h-3.5 w-3.5" />
        Share
      </button>

      <button
        type="button"
        onClick={() => togglePin(slug, toolName)}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
          isPinned
            ? "border-blue-600 bg-blue-600 text-white shadow-sm"
            : "border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-blue-400"
        }`}
      >
        <Pin className="h-3.5 w-3.5" />
        {isPinned ? "Pinned" : "Pin Tool"}
      </button>
    </div>
  );
}
