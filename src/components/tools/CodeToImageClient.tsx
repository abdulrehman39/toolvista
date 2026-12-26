"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";

const SAMPLE_CODE = `export async function verifySignature(payload: string, secret: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Buffer.from(sig).toString("hex");
}`;

const THEMES = {
  obsidian: {
    label: "Obsidian Dark",
    outerBg: "#18181b",
    cardBg: "#09090b",
    border: "#27272a",
    text: "#f4f4f5",
    muted: "#a1a1aa",
  },
  slate: {
    label: "Graphite",
    outerBg: "#27272a",
    cardBg: "#18181b",
    border: "#3f3f46",
    text: "#e4e4e7",
    muted: "#a1a1aa",
  },
  paper: {
    label: "Clean Paper",
    outerBg: "#e4e4e7",
    cardBg: "#ffffff",
    border: "#d4d4d8",
    text: "#18181b",
    muted: "#71717a",
  },
};

export function CodeToImageClient() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [fileName, setFileName] = useState("verify.ts");
  const [themeKey, setThemeKey] = useState<keyof typeof THEMES>("obsidian");
  const [padding, setPadding] = useState<32 | 48 | 64>(48);
  const [showDots, setShowDots] = useState(true);
  const [showLines, setShowLines] = useState(true);

  const theme = THEMES[themeKey];
  const lines = code.split("\n");

  const exportPng = () => {
    const scale = 2;
    const fontSize = 14;
    const lineHeight = 23;
    const headerH = 42;
    const codePadX = 24;
    const codePadY = 20;

    const measureCanvas = document.createElement("canvas");
    const mCtx = measureCanvas.getContext("2d")!;
    mCtx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

    const maxLineW = Math.max(
      280,
      ...lines.map((l) => mCtx.measureText(l || " ").width),
    );
    const gutterW = showLines ? 34 : 0;
    const cardW = Math.ceil(maxLineW + gutterW + codePadX * 2);
    const cardH = headerH + lines.length * lineHeight + codePadY * 2;

    const totalW = cardW + padding * 2;
    const totalH = cardH + padding * 2;

    const canvas = document.createElement("canvas");
    canvas.width = totalW * scale;
    canvas.height = totalH * scale;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(scale, scale);

    // Outer frame
    ctx.fillStyle = theme.outerBg;
    ctx.fillRect(0, 0, totalW, totalH);

    // Window card rounded rect
    const r = 12;
    const x = padding;
    const y = padding;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, r);
    ctx.fillStyle = theme.cardBg;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = theme.border;
    ctx.stroke();

    // Header divider
    ctx.beginPath();
    ctx.moveTo(x, y + headerH);
    ctx.lineTo(x + cardW, y + headerH);
    ctx.strokeStyle = theme.border;
    ctx.stroke();

    // Window dots
    if (showDots) {
      [0, 1, 2].forEach((i) => {
        ctx.beginPath();
        ctx.arc(x + 20 + i * 16, y + headerH / 2, 5, 0, Math.PI * 2);
        ctx.fillStyle = theme.border;
        ctx.fill();
      });
    }

    // Filename
    if (fileName.trim()) {
      ctx.font = `500 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.fillStyle = theme.muted;
      ctx.textAlign = "center";
      ctx.fillText(fileName.trim(), x + cardW / 2, y + headerH / 2 + 4);
      ctx.textAlign = "left";
    }

    // Code lines
    ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    lines.forEach((line, idx) => {
      const ly = y + headerH + codePadY + (idx + 1) * lineHeight - 6;
      if (showLines) {
        ctx.fillStyle = theme.muted;
        ctx.fillText(String(idx + 1).padStart(2, " "), x + codePadX, ly);
      }
      ctx.fillStyle = theme.text;
      ctx.fillText(line, x + codePadX + gutterW, ly);
    });

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `${fileName.replace(/[^a-z0-9.-]/gi, "_") || "snippet"}.png`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="CodeToImageClient0"
            className="mb-1 block text-xs font-medium text-zinc-500"
          >
            Theme
          </label>
          <select
            id="CodeToImageClient0"
            value={themeKey}
            onChange={(e) => setThemeKey(e.target.value as keyof typeof THEMES)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          >
            {Object.entries(THEMES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="CodeToImageClient1"
            className="mb-1 block text-xs font-medium text-zinc-500"
          >
            File Tab Title
          </label>
          <input
            id="CodeToImageClient1"
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            placeholder="index.ts"
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div>
          <label
            htmlFor="CodeToImageClient2"
            className="mb-1 block text-xs font-medium text-zinc-500"
          >
            Padding
          </label>
          <select
            id="CodeToImageClient2"
            value={padding}
            onChange={(e) => setPadding(Number(e.target.value) as 32 | 48 | 64)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value={32}>Compact (32px)</option>
            <option value={48}>Balanced (48px)</option>
            <option value={64}>Wide (64px)</option>
          </select>
        </div>

        <div className="flex items-end gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={showDots}
              onChange={(e) => setShowDots(e.target.checked)}
              className="accent-blue-600 dark:accent-blue-500"
            />
            Dots
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={showLines}
              onChange={(e) => setShowLines(e.target.checked)}
              className="accent-blue-600 dark:accent-blue-500"
            />
            Lines
          </label>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={exportPng}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 transition hover:bg-zinc-800 "
          >
            <Download className="h-3.5 w-3.5" />
            Export 2x PNG
          </button>
        </div>
      </div>

      {/* Live Preview Canvas Frame */}
      <div
        style={{
          backgroundColor: theme.outerBg,
          padding: `${padding / 1.5}px`,
        }}
        className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800"
      >
        <div
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.border,
          }}
          className="mx-auto min-w-[320px] rounded-xl border shadow-xl"
        >
          <div
            style={{ borderColor: theme.border }}
            className="relative flex h-10 items-center border-b px-4"
          >
            {showDots && (
              <div className="flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: theme.border }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span
                  style={{ backgroundColor: theme.border }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span
                  style={{ backgroundColor: theme.border }}
                  className="h-2.5 w-2.5 rounded-full"
                />
              </div>
            )}
            <span
              style={{ color: theme.muted }}
              className="mx-auto font-mono text-xs"
            >
              {fileName}
            </span>
          </div>

          <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
            {lines.map((line, i) => (
              <div key={i} className="flex">
                {showLines && (
                  <span
                    style={{ color: theme.muted }}
                    className="mr-4 w-5 select-none text-right"
                  >
                    {i + 1}
                  </span>
                )}
                <pre
                  style={{ color: theme.text }}
                  className="whitespace-pre font-mono"
                >
                  {line || " "}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Source Editor */}
      <div>
        <label
          htmlFor="CodeToImageClient3"
          className="mb-1.5 block text-xs font-medium text-zinc-500"
        >
          Edit Snippet Source Code
        </label>
        <textarea
          id="CodeToImageClient3"
          rows={8}
          spellCheck={false}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
        />
      </div>
    </div>
  );
}
