"use client";

import React, { useRef, useState } from "react";
import { Upload, Check } from "lucide-react";

function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

interface Swatch {
  hex: string;
  rgb: string;
}

export function ImageColorExtractorClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasImage, setHasImage] = useState(false);
  const [palette, setPalette] = useState<Swatch[]>([]);
  const [picked, setPicked] = useState<Swatch | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const loadFile = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxW = 640;
      const scale = Math.min(1, maxW / img.naturalWidth);
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setHasImage(true);

      // Quantize dominant buckets (24-step RGB grid)
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const buckets: Record<
        string,
        { count: number; r: number; g: number; b: number }
      > = {};
      const stride = Math.max(4, Math.floor(data.length / 4 / 4000) * 4);

      for (let i = 0; i < data.length; i += stride) {
        if (data[i + 3] < 128) continue;
        const qr = Math.round(data[i] / 32) * 32;
        const qg = Math.round(data[i + 1] / 32) * 32;
        const qb = Math.round(data[i + 2] / 32) * 32;
        const key = `${qr},${qg},${qb}`;
        if (!buckets[key]) {
          buckets[key] = { count: 0, r: 0, g: 0, b: 0 };
        }
        buckets[key].count++;
        buckets[key].r += data[i];
        buckets[key].g += data[i + 1];
        buckets[key].b += data[i + 2];
      }

      const top = Object.values(buckets)
        .sort((a, b) => b.count - a.count)
        .slice(0, 8)
        .map((b) => {
          const r = Math.round(b.r / b.count);
          const g = Math.round(b.g / b.count);
          const bl = Math.round(b.b / b.count);
          return {
            hex: rgbToHex(r, g, bl),
            rgb: `rgb(${r}, ${g}, ${bl})`,
          };
        });

      setPalette(top);
      setPicked(top[0] || null);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !hasImage) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * canvas.width);
    const y = Math.floor(
      ((e.clientY - rect.top) / rect.height) * canvas.height,
    );
    const pixel = canvas.getContext("2d")!.getImageData(x, y, 1, 1).data;
    const hex = rgbToHex(pixel[0], pixel[1], pixel[2]);
    setPicked({ hex, rgb: `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})` });
  };

  const copyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1200);
  };

  return (
    <div className="space-y-6">
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          loadFile(e.dataTransfer.files?.[0]);
        }}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-8 text-center transition hover:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => loadFile(e.target.files?.[0])}
        />
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <Upload className="h-4 w-4" />
        </div>
        <p className="mt-2.5 text-xs font-medium text-zinc-900 dark:text-zinc-100">
          Upload or drop any image to extract its color palette
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-500">
          Click anywhere on the preview image to inspect individual pixels
        </p>
      </div>

      <div className={hasImage ? "grid gap-6 lg:grid-cols-12" : "hidden"}>
        <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 p-3 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="max-h-[360px] max-w-full cursor-crosshair rounded-lg"
          />
          <span className="mt-2 text-[11px] text-zinc-400">
            Click image to sample exact pixel HEX
          </span>
        </div>

        <div className="space-y-4 lg:col-span-5">
          {picked && (
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="flex items-center gap-3">
                <span
                  style={{ backgroundColor: picked.hex }}
                  className="h-10 w-10 rounded-lg border border-zinc-300 dark:border-zinc-700"
                />
                <div>
                  <div className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {picked.hex}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-500">
                    {picked.rgb}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyColor(picked.hex)}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 "
              >
                {copiedHex === picked.hex ? "Copied" : "Copy HEX"}
              </button>
            </div>
          )}

          <div>
            <div className="mb-2 text-xs font-medium text-zinc-500">
              Dominant Swatches (Click to copy)
            </div>
            <div className="grid grid-cols-2 gap-2">
              {palette.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  onClick={() => {
                    setPicked(sw);
                    copyColor(sw.hex);
                  }}
                  className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white p-2 text-left transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: sw.hex }}
                      className="h-6 w-6 rounded border border-zinc-200 dark:border-zinc-700"
                    />
                    <span className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {sw.hex}
                    </span>
                  </div>
                  {copiedHex === sw.hex && (
                    <Check className="h-3.5 w-3.5 text-zinc-500" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
