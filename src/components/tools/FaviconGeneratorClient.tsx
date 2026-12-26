"use client";

import React, { useRef, useState } from "react";
import { Download, Copy, Check, Upload } from "lucide-react";

const ICON_SIZES = [
  { size: 16, name: "favicon-16x16.png", label: "16×16 Browser Tab" },
  { size: 32, name: "favicon-32x32.png", label: "32×32 Retina Tab" },
  { size: 180, name: "apple-touch-icon.png", label: "180×180 iOS Home" },
  { size: 192, name: "android-chrome-192x192.png", label: "192×192 Android" },
  { size: 512, name: "android-chrome-512x512.png", label: "512×512 PWA Splash" },
];

export function FaviconGeneratorClient() {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("TV");
  const [bgColor, setBgColor] = useState("#2563EB");
  const [fgColor, setFgColor] = useState("#FFFFFF");
  const [shape, setShape] = useState<"rounded" | "circle" | "square">("rounded");
  const [fontScale, setFontScale] = useState(50);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const handleLogo = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      setLogoImg(im);
      URL.revokeObjectURL(url);
    };
    im.src = url;
  };

  const renderIconCanvas = (px: number) => {
    const c = document.createElement("canvas");
    c.width = px;
    c.height = px;
    const ctx = c.getContext("2d")!;

    const rad =
      shape === "circle" ? px / 2 : shape === "rounded" ? px * 0.22 : 0;
    ctx.beginPath();
    ctx.roundRect(0, 0, px, px, rad);
    ctx.fillStyle = bgColor;
    ctx.fill();
    ctx.clip();

    if (logoImg) {
      const pad = px * 0.12;
      const avail = px - pad * 2;
      const ratio = Math.min(
        avail / logoImg.naturalWidth,
        avail / logoImg.naturalHeight
      );
      const dw = logoImg.naturalWidth * ratio;
      const dh = logoImg.naturalHeight * ratio;
      ctx.drawImage(logoImg, (px - dw) / 2, (px - dh) / 2, dw, dh);
    } else {
      const fSize = Math.round(px * (fontScale / 100));
      ctx.font = `700 ${fSize}px "Space Grotesk Variable", system-ui, sans-serif`;
      ctx.fillStyle = fgColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text.slice(0, 3) || "A", px / 2, px * 0.53);
    }
    return c;
  };

  const downloadSize = (size: number, name: string) => {
    const c = renderIconCanvas(size);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = name;
    a.click();
  };

  const htmlTags = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-6">
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label htmlFor="FaviconGeneratorClient0" className="mb-1 block text-xs font-medium text-slate-500">
              Icon Initials / Symbol (1–3 chars)
            </label>
            <input id="FaviconGeneratorClient0"
              type="text"
              maxLength={3}
              value={text}
              onChange={(e) => {
                setLogoImg(null);
                setText(e.target.value);
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-display text-sm font-bold text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleLogo(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => logoInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5 text-blue-600" />
            Or Upload Logo
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="FaviconGeneratorClient1" className="mb-1 block text-xs font-medium text-slate-500">
              Background
            </label>
            <input id="FaviconGeneratorClient1"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950"
            />
          </div>
          <div>
            <label htmlFor="FaviconGeneratorClient2" className="mb-1 block text-xs font-medium text-slate-500">
              Text Color
            </label>
            <input id="FaviconGeneratorClient2"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950"
            />
          </div>
          <div>
            <label htmlFor="FaviconGeneratorClient3" className="mb-1 block text-xs font-medium text-slate-500">
              Shape
            </label>
            <select id="FaviconGeneratorClient3"
              value={shape}
              onChange={(e) =>
                setShape(e.target.value as "rounded" | "circle" | "square")
              }
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="rounded">Rounded</option>
              <option value="circle">Circle</option>
              <option value="square">Square</option>
            </select>
          </div>
        </div>

        {!logoImg && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="mb-1 flex justify-between text-xs font-medium">
              <span className="text-slate-600 dark:text-slate-400">
                Font Size Scale
              </span>
              <span className="font-mono">{fontScale}%</span>
            </div>
            <input aria-label="Text size"
              type="range"
              min={30}
              max={75}
              value={fontScale}
              onChange={(e) => setFontScale(Number(e.target.value))}
            />
          </div>
        )}

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase text-slate-400">
              HTML Head Snippet
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(htmlTags);
                setCopiedHtml(true);
                setTimeout(() => setCopiedHtml(false), 1200);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400"
            >
              {copiedHtml ? (
                <>
                  <Check className="h-3 w-3" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy HTML
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
            {htmlTags}
          </pre>
        </div>
      </div>

      {/* Right Preview + Multi-Size Export */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950/60">
        {/* Browser Tab Mockup */}
        <div>
          <div className="mb-2 text-xs font-medium text-slate-500">
            Live Browser Tab &amp; App Icon Preview
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div
              style={{
                backgroundColor: bgColor,
                color: fgColor,
                borderRadius:
                  shape === "circle" ? "999px" : shape === "rounded" ? "6px" : "0px",
              }}
              className="flex h-6 w-6 shrink-0 items-center justify-center font-display text-[11px] font-bold"
            >
              {logoImg ? "•" : text.slice(0, 2)}
            </div>
            <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
              My Web App — Home
            </span>
          </div>

          <div className="mt-5 flex justify-center">
            <div
              style={{
                backgroundColor: bgColor,
                color: fgColor,
                borderRadius:
                  shape === "circle"
                    ? "999px"
                    : shape === "rounded"
                    ? "24px"
                    : "0px",
                fontSize: `${Math.round(112 * (fontScale / 100))}px`,
              }}
              className="flex h-28 w-28 items-center justify-center overflow-hidden font-display font-bold shadow-md"
            >
              {logoImg ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoImg.src}
                  alt="Logo"
                  className="h-20 w-20 object-contain"
                />
              ) : (
                text.slice(0, 3) || "A"
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {ICON_SIZES.map((s) => (
            <button
              key={s.size}
              type="button"
              onClick={() => downloadSize(s.size, s.name)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <span>{s.label}</span>
              <Download className="h-3.5 w-3.5 text-blue-600" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
