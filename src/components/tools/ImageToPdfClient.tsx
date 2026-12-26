"use client";

import React, { useRef, useState } from "react";
import { Upload, FileDown, Trash2, ArrowUp, ArrowDown } from "lucide-react";

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  width: number;
  height: number;
}

export function ImageToPdfClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<"a4" | "letter" | "fit">("a4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait",
  );
  const [marginMm, setMarginMm] = useState(10);
  const [generating, setGenerating] = useState(false);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const previewUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        setItems((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            file,
            previewUrl,
            width: img.naturalWidth,
            height: img.naturalHeight,
          },
        ]);
      };
      img.src = previewUrl;
    });
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    setItems((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const generatePdf = async () => {
    if (items.length === 0) return;
    setGenerating(true);
    try {
      const { jsPDF } = await import("jspdf");

      const first = items[0];
      const doc =
        pageSize === "fit"
          ? new jsPDF({
              orientation:
                first.width > first.height ? "landscape" : "portrait",
              unit: "px",
              format: [first.width, first.height],
            })
          : new jsPDF({
              orientation,
              unit: "mm",
              format: pageSize,
            });

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const imgEl = await new Promise<HTMLImageElement>((resolve, reject) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = reject;
          im.src = item.previewUrl;
        });

        const canvas = document.createElement("canvas");
        canvas.width = imgEl.naturalWidth;
        canvas.height = imgEl.naturalHeight;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(imgEl, 0, 0);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);

        if (i > 0) {
          if (pageSize === "fit") {
            doc.addPage(
              [item.width, item.height],
              item.width > item.height ? "landscape" : "portrait",
            );
          } else {
            doc.addPage(pageSize, orientation);
          }
        }

        if (pageSize === "fit") {
          doc.addImage(dataUrl, "JPEG", 0, 0, item.width, item.height);
        } else {
          const pageW = doc.internal.pageSize.getWidth();
          const pageH = doc.internal.pageSize.getHeight();
          const availW = Math.max(10, pageW - marginMm * 2);
          const availH = Math.max(10, pageH - marginMm * 2);
          const ratio = Math.min(availW / item.width, availH / item.height);
          const drawW = item.width * ratio;
          const drawH = item.height * ratio;
          const x = (pageW - drawW) / 2;
          const y = (pageH - drawH) / 2;
          doc.addImage(dataUrl, "JPEG", x, y, drawW, drawH);
        }
      }

      doc.save("merged-images.pdf");
    } finally {
      setGenerating(false);
    }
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
          addFiles(e.dataTransfer.files);
        }}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-10 text-center transition hover:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600"
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => addFiles(e.target.files)}
        />
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <Upload className="h-4 w-4" />
        </div>
        <h3 className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Add images to combine into PDF
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          Multiple JPG, PNG, or WebP files supported
        </p>
      </div>

      {items.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="ImageToPdfClient0"
                className="mb-1 block text-xs font-medium text-zinc-500"
              >
                Page Size
              </label>
              <select
                id="ImageToPdfClient0"
                value={pageSize}
                onChange={(e) =>
                  setPageSize(e.target.value as "a4" | "letter" | "fit")
                }
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <option value="a4">A4 (210 × 297 mm)</option>
                <option value="letter">US Letter</option>
                <option value="fit">Fit Image Dimensions</option>
              </select>
            </div>

            {pageSize !== "fit" && (
              <>
                <div>
                  <label
                    htmlFor="ImageToPdfClient1"
                    className="mb-1 block text-xs font-medium text-zinc-500"
                  >
                    Orientation
                  </label>
                  <select
                    id="ImageToPdfClient1"
                    value={orientation}
                    onChange={(e) =>
                      setOrientation(e.target.value as "portrait" | "landscape")
                    }
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ImageToPdfClient2"
                    className="mb-1 block text-xs font-medium text-zinc-500"
                  >
                    Margin
                  </label>
                  <select
                    id="ImageToPdfClient2"
                    value={marginMm}
                    onChange={(e) => setMarginMm(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  >
                    <option value={0}>0 mm</option>
                    <option value={10}>10 mm</option>
                    <option value={20}>20 mm</option>
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
              >
                <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-lg bg-white dark:bg-zinc-900">
                  <span className="absolute left-2 top-2 rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white hover:bg-blue-700 ">
                    #{idx + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="max-h-full object-contain"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                    {item.file.name}
                  </span>
                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      aria-label={`Move file ${idx + 1} up`}
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      className="rounded p-1 text-zinc-500 hover:bg-zinc-200 disabled:opacity-30 dark:hover:bg-zinc-800"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move file ${idx + 1} down`}
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === items.length - 1}
                      className="rounded p-1 text-zinc-500 hover:bg-zinc-200 disabled:opacity-30 dark:hover:bg-zinc-800"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove file ${idx + 1}`}
                      onClick={() => removeItem(item.id)}
                      className="rounded p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={generatePdf}
            disabled={generating}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-xs font-medium text-white hover:bg-blue-700 transition hover:bg-zinc-800 disabled:opacity-50 "
          >
            <FileDown className="h-4 w-4" />
            {generating
              ? "Generating PDF..."
              : `Export ${items.length} ${
                  items.length === 1 ? "page" : "pages"
                } as PDF`}
          </button>
        </div>
      )}
    </div>
  );
}
