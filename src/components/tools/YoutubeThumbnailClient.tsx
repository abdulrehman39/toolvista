"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";

function extractYoutubeId(raw: string): string | null {
  const s = raw.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  try {
    const url = new URL(s);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && id.length === 11 ? id : null;
    }
    const v = url.searchParams.get("v");
    if (v && v.length === 11) return v;
    const parts = url.pathname.split("/").filter(Boolean);
    const idx = parts.findIndex((p) =>
      ["shorts", "embed", "live", "v"].includes(p),
    );
    if (idx !== -1 && parts[idx + 1] && parts[idx + 1].length === 11) {
      return parts[idx + 1];
    }
  } catch {
    // Fallback regex
    const m = s.match(/(?:v=|\/)([0-9A-Za-z_-]{11})(?:[?&/]|$)/);
    if (m) return m[1];
  }
  return null;
}

export function YoutubeThumbnailClient() {
  const [urlInput, setUrlInput] = useState("");

  const videoId = useMemo(() => extractYoutubeId(urlInput), [urlInput]);

  const variants = videoId
    ? [
        {
          label: "Max Resolution HD (1280 × 720)",
          url: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
        },
        {
          label: "Standard Definition (640 × 480)",
          url: `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
        },
        {
          label: "High Quality (480 × 360)",
          url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        },
        {
          label: "Medium Quality (320 × 180)",
          url: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="YoutubeThumbnailClient0"
          className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400"
        >
          YouTube Video, Shorts, or Share URL (or 11-character Video ID)
        </label>
        <input
          id="YoutubeThumbnailClient0"
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
        />
      </div>

      {!videoId ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
          Enter a valid YouTube video URL or 11-character ID above to fetch
          thumbnails.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {variants.map((v) => (
            <div
              key={v.label}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <span>{v.label}</span>
                </div>
                <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-900 dark:border-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.url}
                    alt={v.label}
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(v.url)}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  Copy Image URL
                </button>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 hover:bg-zinc-800 "
                >
                  Open Full Image <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
