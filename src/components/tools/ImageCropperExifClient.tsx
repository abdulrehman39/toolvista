"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload, Download, ShieldCheck } from "lucide-react";

const RATIOS = [
  { id: "orig", label: "Original (Strip EXIF Only)", r: 0 },
  { id: "1:1", label: "1:1 Square", r: 1 },
  { id: "16:9", label: "16:9 Landscape", r: 16 / 9 },
  { id: "9:16", label: "9:16 Vertical / Reels", r: 9 / 16 },
  { id: "4:5", label: "4:5 Portrait", r: 4 / 5 },
  { id: "4:3", label: "4:3 Classic", r: 4 / 3 },
];

export function ImageCropperExifClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [imgObj, setImgObj] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("photo");
  const [ratioId, setRatioId] = useState("1:1");
  const [zoom, setZoom] = useState(100);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [format, setFormat] = useState<
    "image/jpeg" | "image/png" | "image/webp"
  >("image/jpeg");
  const [dims, setDims] = useState({ w: 0, h: 0 });

  const loadFile = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      setImgObj(im);
      setZoom(100);
      setOffsetX(0);
      setOffsetY(0);
      URL.revokeObjectURL(url);
    };
    im.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgObj) return;

    const chosen = RATIOS.find((x) => x.id === ratioId) || RATIOS[0];
    const targetRatio =
      chosen.r === 0 ? imgObj.naturalWidth / imgObj.naturalHeight : chosen.r;

    let cropW = imgObj.naturalWidth;
    let cropH = imgObj.naturalHeight;
    if (cropW / cropH > targetRatio) {
      cropW = Math.round(cropH * targetRatio);
    } else {
      cropH = Math.round(cropW / targetRatio);
    }

    canvas.width = cropW;
    canvas.height = cropH;
    setDims({ w: cropW, h: cropH });

    const ctx = canvas.getContext("2d")!;
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cropW, cropH);
    } else {
      ctx.clearRect(0, 0, cropW, cropH);
    }

    const scale = zoom / 100;
    const drawW = imgObj.naturalWidth * scale;
    const drawH = imgObj.naturalHeight * scale;
    const dx = (cropW - drawW) / 2 + (offsetX / 100) * (drawW - cropW) * 0.5;
    const dy = (cropH - drawH) / 2 + (offsetY / 100) * (drawH - cropH) * 0.5;
    ctx.drawImage(imgObj, dx, dy, drawW, drawH);
  }, [imgObj, ratioId, zoom, offsetX, offsetY, format]);

  const exportClean = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ext =
      format === "image/webp" ? "webp" : format === "image/png" ? "png" : "jpg";
    const a = document.createElement("a");
    a.href = canvas.toDataURL(format, 0.92);
    a.download = `${fileName}-clean-no-exif.${ext}`;
    a.click();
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
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/50"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => loadFile(e.target.files?.[0])}
        />
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Upload className="h-5 w-5" />
        </div>
        <h3 className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-white">
          Drop Image to Crop Aspect Ratio &amp; Strip Hidden EXIF Metadata
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Removes GPS coordinates, camera serials, and timestamps via clean
          pixel re-encoding
        </p>
      </div>

      {imgObj && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500">
                Aspect Ratio Preset
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {RATIOS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRatioId(r.id)}
                    className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                      ratioId === r.id
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {[
              { label: "Zoom", val: zoom, set: setZoom, min: 100, max: 250 },
              {
                label: "Pan X",
                val: offsetX,
                set: setOffsetX,
                min: -100,
                max: 100,
              },
              {
                label: "Pan Y",
                val: offsetY,
                set: setOffsetY,
                min: -100,
                max: 100,
              },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="mb-1 flex justify-between text-xs font-medium">
                  <span className="text-slate-600 dark:text-slate-400">
                    {c.label}
                  </span>
                  <span className="font-mono text-slate-900 dark:text-slate-100">
                    {c.val}
                  </span>
                </div>
                <input
                  aria-label={c.label}
                  type="range"
                  min={c.min}
                  max={c.max}
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value))}
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="ImageCropperExifClient0"
                className="mb-1 block text-xs font-medium text-slate-500"
              >
                Export Format
              </label>
              <select
                id="ImageCropperExifClient0"
                value={format}
                onChange={(e) =>
                  setFormat(
                    e.target.value as "image/jpeg" | "image/png" | "image/webp",
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="image/jpeg">JPEG (Clean, EXIF Stripped)</option>
                <option value="image/webp">WebP (Clean, EXIF Stripped)</option>
                <option value="image/png">PNG (Clean, EXIF Stripped)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              All GPS, EXIF &amp; camera tags scrubbed from output
            </div>

            <button
              type="button"
              onClick={exportClean}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <Download className="h-4 w-4" />
              Download Clean Image ({dims.w} × {dims.h})
            </button>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-100/70 p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
            <canvas
              ref={canvasRef}
              className="max-h-[360px] max-w-full rounded-lg object-contain shadow"
            />
          </div>
        </div>
      )}
    </div>
  );
}
