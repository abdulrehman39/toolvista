"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CssShadowGlassClient() {
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(16);
  const [blur, setBlur] = useState(36);
  const [spread, setSpread] = useState(-6);
  const [alpha, setAlpha] = useState(18);
  const [radius, setRadius] = useState(16);
  const [inset, setInset] = useState(false);
  const [glassBlur, setGlassBlur] = useState(0);
  const [previewDark, setPreviewDark] = useState(false);
  const [copied, setCopied] = useState<"css" | "tw" | null>(null);

  const shadowVal = `${inset ? "inset " : ""}${offsetX}px ${offsetY}px ${blur}px ${spread}px rgba(0, 0, 0, ${(
    alpha / 100
  ).toFixed(2)})`;

  const cssCode = [
    `border-radius: ${radius}px;`,
    `box-shadow: ${shadowVal};`,
    ...(glassBlur > 0
      ? [
          `background: rgba(255, 255, 255, 0.65);`,
          `backdrop-filter: blur(${glassBlur}px);`,
          `-webkit-backdrop-filter: blur(${glassBlur}px);`,
        ]
      : []),
  ].join("\n");

  const twClass = `rounded-[${radius}px] shadow-[${inset ? "inset_" : ""}${offsetX}px_${offsetY}px_${blur}px_${spread}px_rgba(0,0,0,${(
    alpha / 100
  ).toFixed(2)})]${glassBlur > 0 ? ` backdrop-blur-[${glassBlur}px]` : ""}`;

  const copyOut = (kind: "css" | "tw", val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(kind);
    setTimeout(() => setCopied(null), 1300);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-3.5 lg:col-span-6">
        {[
          { label: "Horizontal Offset (X)", val: offsetX, set: setOffsetX, min: -60, max: 60, unit: "px" },
          { label: "Vertical Offset (Y)", val: offsetY, set: setOffsetY, min: -60, max: 60, unit: "px" },
          { label: "Blur Radius", val: blur, set: setBlur, min: 0, max: 120, unit: "px" },
          { label: "Spread Radius", val: spread, set: setSpread, min: -40, max: 40, unit: "px" },
          { label: "Shadow Opacity", val: alpha, set: setAlpha, min: 0, max: 80, unit: "%" },
          { label: "Corner Radius", val: radius, set: setRadius, min: 0, max: 48, unit: "px" },
          { label: "Frosted Backdrop Blur", val: glassBlur, set: setGlassBlur, min: 0, max: 32, unit: "px" },
        ].map((ctrl) => (
          <div
            key={ctrl.label}
            className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-3 dark:border-zinc-800 dark:bg-zinc-950/50"
          >
            <div className="mb-1.5 flex justify-between text-xs font-medium">
              <span className="text-zinc-600 dark:text-zinc-400">
                {ctrl.label}
              </span>
              <span className="font-mono text-zinc-900 dark:text-zinc-100">
                {ctrl.val}
                {ctrl.unit}
              </span>
            </div>
            <input aria-label={ctrl.label}
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
            />
          </div>
        ))}

        <div className="flex flex-wrap gap-3 pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={inset}
              onChange={(e) => setInset(e.target.checked)}
              className="accent-blue-600 dark:accent-blue-500"
            />
            Inset shadow
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={previewDark}
              onChange={(e) => setPreviewDark(e.target.checked)}
              className="accent-blue-600 dark:accent-blue-500"
            />
            Dark preview stage
          </label>
        </div>
      </div>

      {/* Preview + Code Output */}
      <div className="flex flex-col justify-between gap-4 lg:col-span-6">
        <div
          className={`relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-zinc-200 p-8 dark:border-zinc-800 ${
            previewDark ? "bg-zinc-900" : "bg-zinc-100"
          }`}
        >
          {glassBlur > 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-8 opacity-40">
              <div className="h-24 w-24 rounded-full bg-zinc-400" />
              <div className="h-20 w-20 rotate-12 rounded-xl bg-zinc-500" />
            </div>
          )}

          <div
            style={{
              borderRadius: `${radius}px`,
              boxShadow: shadowVal,
              backdropFilter: glassBlur > 0 ? `blur(${glassBlur}px)` : undefined,
              WebkitBackdropFilter:
                glassBlur > 0 ? `blur(${glassBlur}px)` : undefined,
            }}
            className={`relative flex h-36 w-56 flex-col items-center justify-center border ${
              glassBlur > 0
                ? previewDark
                  ? "border-white/15 bg-white/10 text-white"
                  : "border-white/60 bg-white/65 text-zinc-900"
                : previewDark
                ? "border-zinc-700 bg-zinc-800 text-zinc-100"
                : "border-zinc-200 bg-white text-zinc-900"
            }`}
          >
            <span className="text-xs font-semibold">Surface Preview</span>
            <span className="mt-1 font-mono text-[10px] opacity-60">
              {offsetX}px {offsetY}px {blur}px
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                CSS Rules
              </span>
              <button
                type="button"
                onClick={() => copyOut("css", cssCode)}
                className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-blue-700 "
              >
                {copied === "css" ? (
                  <>
                    <Check className="h-3 w-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy CSS
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
              {cssCode}
            </pre>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Tailwind Arbitrary Utility
              </span>
              <button
                type="button"
                onClick={() => copyOut("tw", twClass)}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {copied === "tw" ? "Copied" : "Copy Class"}
              </button>
            </div>
            <code className="block break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
              {twClass}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
