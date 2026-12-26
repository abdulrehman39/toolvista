"use client";

import React, { useMemo, useState } from "react";

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let r = 0,
    g = 0,
    b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

function relativeLuminance([r, g, b]: [number, number, number]) {
  const chan = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function ColorConverterShadesClient() {
  const [hexInput, setHexInput] = useState("#18181B");
  const [contrastBg, setContrastBg] = useState("#FFFFFF");
  const [copied, setCopied] = useState<string | null>(null);

  const rgb = useMemo(
    () => hexToRgb(hexInput) || ([24, 24, 27] as [number, number, number]),
    [hexInput]
  );
  const hsl = useMemo(() => rgbToHsl(rgb[0], rgb[1], rgb[2]), [rgb]);

  const shades = useMemo(() => {
    const steps = [96, 90, 80, 68, 56, 44, 34, 24, 15, 8];
    const labels = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    return steps.map((lightness, i) => {
      const [r, g, b] = hslToRgb(hsl[0], hsl[1], lightness);
      return {
        step: labels[i],
        hex: rgbToHex(r, g, b),
        lightness,
      };
    });
  }, [hsl]);

  const contrastRatio = useMemo(() => {
    const bgRgb =
      hexToRgb(contrastBg) || ([255, 255, 255] as [number, number, number]);
    const l1 = relativeLuminance(rgb);
    const l2 = relativeLuminance(bgRgb);
    const brighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (brighter + 0.05) / (darker + 0.05);
  }, [rgb, contrastBg]);

  const copyVal = (v: string) => {
    navigator.clipboard.writeText(v);
    setCopied(v);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-8">
      {/* Top Color Picker & Formats */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <label className="block text-xs font-medium text-zinc-500">
            Base HEX Color
          </label>
          <div className="flex items-center gap-2.5">
            <input aria-label="Foreground picker"
              type="color"
              value={rgbToHex(rgb[0], rgb[1], rgb[2])}
              onChange={(e) => setHexInput(e.target.value.toUpperCase())}
              className="h-11 w-14 cursor-pointer rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950"
            />
            <input aria-label="Foreground hex"
              type="text"
              value={hexInput}
              onChange={(e) => setHexInput(e.target.value)}
              className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-7">
          {[
            { label: "HEX", val: rgbToHex(rgb[0], rgb[1], rgb[2]) },
            { label: "RGB", val: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` },
            { label: "HSL", val: `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)` },
          ].map((f) => (
            <button
              key={f.label}
              type="button"
              onClick={() => copyVal(f.val)}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 text-left transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                {f.label} {copied === f.val ? "• Copied" : ""}
              </span>
              <span className="mt-1 font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {f.val}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 10-Step Tint & Shade Scale */}
      <div>
        <div className="mb-2.5 text-xs font-medium text-zinc-500">
          50–900 Tint &amp; Shade Scale (Click swatch to copy HEX)
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
          {shades.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => copyVal(s.hex)}
              className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white text-left dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div
                style={{ backgroundColor: s.hex }}
                className="h-12 w-full"
              />
              <div className="p-2">
                <div className="font-mono text-[10px] text-zinc-400">
                  {s.step}
                </div>
                <div className="font-mono text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                  {copied === s.hex ? "Copied" : s.hex}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* WCAG Contrast Checker */}
      <div className="grid gap-6 rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 lg:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-950/60">
        <div className="space-y-3">
          <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            WCAG 2.1 Text Contrast Checker
          </div>
          <div className="flex items-center gap-2.5">
            <input aria-label="Background picker"
              type="color"
              value={
                hexToRgb(contrastBg)
                  ? rgbToHex(...(hexToRgb(contrastBg) as [number, number, number]))
                  : "#FFFFFF"
              }
              onChange={(e) => setContrastBg(e.target.value.toUpperCase())}
              className="h-9 w-12 cursor-pointer rounded border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
            />
            <input aria-label="Background hex"
              type="text"
              value={contrastBg}
              onChange={(e) => setContrastBg(e.target.value)}
              placeholder="Background HEX"
              className="w-40 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <span className="text-xs text-zinc-500">Background</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="font-mono text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {contrastRatio.toFixed(2)} : 1
            </span>
            <span className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] dark:border-zinc-800 dark:bg-zinc-900">
              AA Normal: {contrastRatio >= 4.5 ? "PASS" : "FAIL"}
            </span>
            <span className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] dark:border-zinc-800 dark:bg-zinc-900">
              AAA Normal: {contrastRatio >= 7 ? "PASS" : "FAIL"}
            </span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: hexToRgb(contrastBg) ? contrastBg : "#FFFFFF",
            color: rgbToHex(rgb[0], rgb[1], rgb[2]),
          }}
          className="flex flex-col justify-center rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
        >
          <div className="text-base font-bold">
            Accessible Typography Sample
          </div>
          <p className="mt-1 text-xs opacity-90">
            Quick brown foxes jump cleanly over lazy dogs — 0123456789.
          </p>
        </div>
      </div>
    </div>
  );
}
