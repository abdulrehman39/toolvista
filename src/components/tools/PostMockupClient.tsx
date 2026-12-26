"use client";

import React, { useState } from "react";
import { Download, Check } from "lucide-react";

const CARD_THEMES = {
  dark: {
    label: "Lights Out",
    outer: "#18181b",
    card: "#09090b",
    border: "#27272a",
    text: "#f4f4f5",
    muted: "#a1a1aa",
  },
  dim: {
    label: "Slate Dim",
    outer: "#27272a",
    card: "#18181b",
    border: "#3f3f46",
    text: "#f4f4f5",
    muted: "#a1a1aa",
  },
  light: {
    label: "Clean Light",
    outer: "#e4e4e7",
    card: "#ffffff",
    border: "#e4e4e7",
    text: "#09090b",
    muted: "#71717a",
  },
};

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const out: string[] = [];
  for (const rawLine of text.split("\n")) {
    if (!rawLine.trim()) {
      out.push("");
      continue;
    }
    const words = rawLine.split(" ");
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        out.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) out.push(current);
  }
  return out;
}

export function PostMockupClient() {
  const [name, setName] = useState("Rehman Builds");
  const [handle, setHandle] = useState("rehman_dev");
  const [verified, setVerified] = useState(true);
  const [content, setContent] = useState(
    "Shipped 21 local-first browser utilities in Next.js with zero server uploads and clean monochrome UI.\n\nFast tools always beat bloated SaaS.",
  );
  const [timestamp, setTimestamp] = useState("10:42 PM · Nov 30, 2026");
  const [reposts, setReposts] = useState("148");
  const [likes, setLikes] = useState("1.4K");
  const [views, setViews] = useState("42.8K");
  const [themeKey, setThemeKey] = useState<keyof typeof CARD_THEMES>("dark");

  const theme = CARD_THEMES[themeKey];
  const initials =
    name
      .trim()
      .split(/\s+/)
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "TV";

  const exportCardPng = () => {
    const scale = 2;
    const cardW = 560;
    const pad = 40;
    const innerPad = 28;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    ctx.font = "400 17px system-ui, -apple-system, Segoe UI, sans-serif";
    const wrapped = wrapCanvasLines(ctx, content, cardW - innerPad * 2);

    const lineH = 26;
    const cardH = 84 + wrapped.length * lineH + 74;
    const totalW = cardW + pad * 2;
    const totalH = cardH + pad * 2;

    canvas.width = totalW * scale;
    canvas.height = totalH * scale;
    ctx.scale(scale, scale);

    ctx.fillStyle = theme.outer;
    ctx.fillRect(0, 0, totalW, totalH);

    ctx.beginPath();
    ctx.roundRect(pad, pad, cardW, cardH, 16);
    ctx.fillStyle = theme.card;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = theme.border;
    ctx.stroke();

    // Avatar circle
    const ax = pad + innerPad + 22;
    const ay = pad + innerPad + 22;
    ctx.beginPath();
    ctx.arc(ax, ay, 22, 0, Math.PI * 2);
    ctx.fillStyle = theme.border;
    ctx.fill();

    ctx.font = "600 14px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = theme.text;
    ctx.textAlign = "center";
    ctx.fillText(initials, ax, ay + 5);
    ctx.textAlign = "left";

    // Name + Handle
    const nx = pad + innerPad + 56;
    ctx.font = "700 15px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = theme.text;
    ctx.fillText(name, nx, pad + innerPad + 18);

    if (verified) {
      const nw = ctx.measureText(name).width;
      ctx.beginPath();
      ctx.arc(nx + nw + 11, pad + innerPad + 13, 7, 0, Math.PI * 2);
      ctx.fillStyle = theme.text;
      ctx.fill();
      ctx.font = "700 9px system-ui, sans-serif";
      ctx.fillStyle = theme.card;
      ctx.textAlign = "center";
      ctx.fillText("✓", nx + nw + 11, pad + innerPad + 16);
      ctx.textAlign = "left";
    }

    ctx.font = "400 13px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = theme.muted;
    ctx.fillText(`@${handle.replace(/^@/, "")}`, nx, pad + innerPad + 37);

    // Body text
    ctx.font = "400 17px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.fillStyle = theme.text;
    wrapped.forEach((line, i) => {
      ctx.fillText(line, pad + innerPad, pad + 96 + i * lineH);
    });

    // Timestamp & Stats Footer
    const fy = pad + 96 + wrapped.length * lineH + 14;
    ctx.font = "400 12px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = theme.muted;
    ctx.fillText(`${timestamp}  ·  ${views} Views`, pad + innerPad, fy);

    ctx.beginPath();
    ctx.moveTo(pad + innerPad, fy + 14);
    ctx.lineTo(pad + cardW - innerPad, fy + 14);
    ctx.strokeStyle = theme.border;
    ctx.stroke();

    ctx.font = "600 12px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = theme.text;
    ctx.fillText(
      `${reposts} Reposts     ${likes} Likes`,
      pad + innerPad,
      fy + 34,
    );

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `post-${handle.replace(/[^a-z0-9]/gi, "") || "mockup"}.png`;
    a.click();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Editor */}
      <div className="space-y-4 lg:col-span-6">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="PostMockupClient0"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Display Name
            </label>
            <input
              id="PostMockupClient0"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div>
            <label
              htmlFor="PostMockupClient1"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Handle
            </label>
            <input
              id="PostMockupClient1"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="PostMockupClient2"
            className="mb-1 block text-xs font-medium text-zinc-500"
          >
            Post Content
          </label>
          <textarea
            id="PostMockupClient2"
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <label
              htmlFor="PostMockupClient3"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Reposts
            </label>
            <input
              id="PostMockupClient3"
              type="text"
              value={reposts}
              onChange={(e) => setReposts(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div>
            <label
              htmlFor="PostMockupClient4"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Likes
            </label>
            <input
              id="PostMockupClient4"
              type="text"
              value={likes}
              onChange={(e) => setLikes(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div>
            <label
              htmlFor="PostMockupClient5"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Views
            </label>
            <input
              id="PostMockupClient5"
              type="text"
              value={views}
              onChange={(e) => setViews(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="PostMockupClient6"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Timestamp
            </label>
            <input
              id="PostMockupClient6"
              type="text"
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div>
            <label
              htmlFor="PostMockupClient7"
              className="mb-1 block text-xs font-medium text-zinc-500"
            >
              Card Theme
            </label>
            <select
              id="PostMockupClient7"
              value={themeKey}
              onChange={(e) =>
                setThemeKey(e.target.value as keyof typeof CARD_THEMES)
              }
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              {Object.entries(CARD_THEMES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={verified}
              onChange={(e) => setVerified(e.target.checked)}
              className="accent-blue-600 dark:accent-blue-500"
            />
            Show Verified Badge
          </label>

          <button
            type="button"
            onClick={exportCardPng}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 transition hover:bg-zinc-800 "
          >
            <Download className="h-3.5 w-3.5" />
            Export PNG Card
          </button>
        </div>
      </div>

      {/* Right Live Preview */}
      <div
        style={{ backgroundColor: theme.outer }}
        className="flex items-center justify-center rounded-xl border border-zinc-200 p-6 lg:col-span-6 dark:border-zinc-800"
      >
        <div
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
          className="w-full max-w-md rounded-2xl border p-6 shadow-lg"
        >
          <div className="flex items-center gap-3">
            <div
              style={{ backgroundColor: theme.border, color: theme.text }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            >
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span
                  style={{ color: theme.text }}
                  className="text-sm font-bold"
                >
                  {name}
                </span>
                {verified && (
                  <span
                    style={{ backgroundColor: theme.text, color: theme.card }}
                    className="flex h-3.5 w-3.5 items-center justify-center rounded-full"
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                )}
              </div>
              <div style={{ color: theme.muted }} className="text-xs">
                @{handle.replace(/^@/, "")}
              </div>
            </div>
          </div>

          <p
            style={{ color: theme.text }}
            className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed"
          >
            {content}
          </p>

          <div style={{ color: theme.muted }} className="mt-4 text-xs">
            {timestamp} · <strong style={{ color: theme.text }}>{views}</strong>{" "}
            Views
          </div>

          <div
            style={{ borderColor: theme.border, color: theme.muted }}
            className="mt-3 flex gap-5 border-t pt-3 text-xs"
          >
            <span>
              <strong style={{ color: theme.text }}>{reposts}</strong> Reposts
            </span>
            <span>
              <strong style={{ color: theme.text }}>{likes}</strong> Likes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
