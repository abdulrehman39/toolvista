"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload, Download, Grid } from "lucide-react";

const SPECS = [
  {
    id: "us",
    label: "US / India Passport (2 × 2 inch — 600×600 px)",
    w: 600,
    h: 600,
  },
  {
    id: "uk_pk",
    label: "UK / Schengen / Pakistan (35 × 45 mm — 413×531 px)",
    w: 413,
    h: 531,
  },
  { id: "cn", label: "China Visa (33 × 48 mm — 390×567 px)", w: 390, h: 567 },
  {
    id: "id30",
    label: "Standard ID Card (30 × 40 mm — 354×472 px)",
    w: 354,
    h: 472,
  },
];

export function PassportPhotoClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const [imgObj, setImgObj] = useState<HTMLImageElement | null>(null);
  const [specId, setSpecId] = useState("uk_pk");
  const [zoom, setZoom] = useState(100);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [showGuide, setShowGuide] = useState(true);

  const spec = SPECS.find((s) => s.id === specId) || SPECS[0];

  const loadPhoto = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      setImgObj(im);
      setZoom(100);
      setPanX(0);
      setPanY(0);
      URL.revokeObjectURL(url);
    };
    im.src = url;
  };

  const renderCleanCrop = (targetCanvas: HTMLCanvasElement) => {
    if (!imgObj) return;
    targetCanvas.width = spec.w;
    targetCanvas.height = spec.h;
    const ctx = targetCanvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, spec.w, spec.h);

    const baseScale = Math.max(
      spec.w / imgObj.naturalWidth,
      spec.h / imgObj.naturalHeight,
    );
    const finalScale = baseScale * (zoom / 100);
    const drawW = imgObj.naturalWidth * finalScale;
    const drawH = imgObj.naturalHeight * finalScale;
    const dx = (spec.w - drawW) / 2 + (panX / 100) * drawW * 0.4;
    const dy = (spec.h - drawH) / 2 + (panY / 100) * drawH * 0.4;
    ctx.drawImage(imgObj, dx, dy, drawW, drawH);
  };

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas || !imgObj) return;
    renderCleanCrop(canvas);

    if (showGuide) {
      const ctx = canvas.getContext("2d")!;
      ctx.save();
      ctx.strokeStyle = "rgba(37, 99, 235, 0.75)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      // Biometric head oval guide
      ctx.beginPath();
      ctx.ellipse(
        spec.w / 2,
        spec.h * 0.45,
        spec.w * 0.28,
        spec.h * 0.32,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
      // Eye line
      ctx.beginPath();
      ctx.moveTo(spec.w * 0.15, spec.h * 0.42);
      ctx.lineTo(spec.w * 0.85, spec.h * 0.42);
      ctx.stroke();
      ctx.restore();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imgObj, spec, zoom, panX, panY, showGuide]);

  const downloadSingle = () => {
    if (!imgObj) return;
    const c = document.createElement("canvas");
    renderCleanCrop(c);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/jpeg", 0.95);
    a.download = `passport-${spec.id}-${spec.w}x${spec.h}.jpg`;
    a.click();
  };

  const downloadSheet4x6 = () => {
    if (!imgObj) return;
    const single = document.createElement("canvas");
    renderCleanCrop(single);

    // 6x4 inch landscape at 300 DPI = 1800 x 1200 px
    const sheet = document.createElement("canvas");
    sheet.width = 1800;
    sheet.height = 1200;
    const ctx = sheet.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 1800, 1200);

    const gap = 36;
    const cols = Math.max(1, Math.floor((1800 - gap) / (spec.w + gap)));
    const rows = Math.max(1, Math.floor((1200 - gap) / (spec.h + gap)));
    const totalW = cols * spec.w + (cols - 1) * gap;
    const totalH = rows * spec.h + (rows - 1) * gap;
    const startX = Math.round((1800 - totalW) / 2);
    const startY = Math.round((1200 - totalH) / 2);

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * (spec.w + gap);
        const y = startY + r * (spec.h + gap);
        ctx.drawImage(single, x, y);
        ctx.strokeRect(x, y, spec.w, spec.h);
      }
    }

    const a = document.createElement("a");
    a.href = sheet.toDataURL("image/jpeg", 0.95);
    a.download = `passport-4x6-print-sheet-${spec.id}.jpg`;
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
          loadPhoto(e.dataTransfer.files?.[0]);
        }}
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/50"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => loadPhoto(e.target.files?.[0])}
        />
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Upload className="h-5 w-5" />
        </div>
        <h3 className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-white">
          Upload Portrait Photo (JPG, PNG, or WebP)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Align face inside the biometric oval — 100% private in-browser crop
        </p>
      </div>

      {imgObj && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div>
              <label
                htmlFor="PassportPhotoClient0"
                className="mb-1.5 block text-xs font-medium text-slate-500"
              >
                Country / Official Size Standard
              </label>
              <select
                id="PassportPhotoClient0"
                value={specId}
                onChange={(e) => setSpecId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                {SPECS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {[
              {
                label: "Zoom",
                val: zoom,
                set: setZoom,
                min: 100,
                max: 260,
                unit: "%",
              },
              {
                label: "Horizontal Pan (Left / Right)",
                val: panX,
                set: setPanX,
                min: -100,
                max: 100,
                unit: "",
              },
              {
                label: "Vertical Pan (Up / Down)",
                val: panY,
                set: setPanY,
                min: -100,
                max: 100,
                unit: "",
              },
            ].map((ctrl) => (
              <div
                key={ctrl.label}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="mb-1.5 flex justify-between text-xs font-medium">
                  <span className="text-slate-600 dark:text-slate-400">
                    {ctrl.label}
                  </span>
                  <span className="font-mono text-slate-900 dark:text-slate-100">
                    {ctrl.val}
                    {ctrl.unit}
                  </span>
                </div>
                <input
                  aria-label={ctrl.label}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  value={ctrl.val}
                  onChange={(e) => ctrl.set(Number(e.target.value))}
                />
              </div>
            ))}

            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showGuide}
                onChange={(e) => setShowGuide(e.target.checked)}
                className="accent-blue-600"
              />
              Show biometric head &amp; eye alignment guide (hidden on download)
            </label>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={downloadSingle}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-3 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                <Download className="h-4 w-4" />
                Single Digital Photo
              </button>
              <button
                type="button"
                onClick={downloadSheet4x6}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              >
                <Grid className="h-4 w-4 text-blue-600" />
                4×6&quot; Printable Sheet
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-100/70 p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
            <canvas
              ref={previewCanvasRef}
              className="max-h-[320px] rounded border border-slate-300 bg-white shadow-md"
            />
            <span className="mt-3 font-mono text-xs text-slate-500">
              Output: {spec.w} × {spec.h} px (300 DPI Standard)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
