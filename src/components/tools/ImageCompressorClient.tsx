"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload, Download, RefreshCw } from "lucide-react";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(2)} MB`;
}

export function ImageCompressorClient() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [imgObj, setImgObj] = useState<HTMLImageElement | null>(null);
  const [format, setFormat] = useState<
    "image/webp" | "image/jpeg" | "image/png"
  >("image/webp");
  const [quality, setQuality] = useState(78);
  const [maxWidth, setMaxWidth] = useState<number | "">("");

  const [outUrl, setOutUrl] = useState<string>("");
  const [outSize, setOutSize] = useState<number>(0);
  const [outDims, setOutDims] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });

  const [error, setError] = useState("");
  const loadId = useRef(0);

  const handleFile = (file?: File) => {
    if (!file) return;
    const id = ++loadId.current;
    setImgObj(null);
    setOutUrl("");
    setError("");
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Choose a PNG, JPEG or WebP image.");
      return;
    }
    setSourceFile(file);
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      if (id === loadId.current) setImgObj(image);
      URL.revokeObjectURL(url);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      if (id === loadId.current)
        setError("This image could not be decoded. Try another file.");
    };
    image.src = url;
  };

  useEffect(() => {
    if (!imgObj || !sourceFile) return;

    setOutUrl("");
    setError("");
    let targetW = imgObj.naturalWidth;
    let targetH = imgObj.naturalHeight;
    const mw = Number(maxWidth);
    if (mw >= 1 && mw < targetW) {
      targetH = Math.max(1, Math.round((targetH * mw) / targetW));
      targetW = mw;
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setError("Could not process this image. Try a smaller file.");
      return;
    }

    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetW, targetH);
    }
    ctx.drawImage(imgObj, 0, 0, targetW, targetH);

    let active = true;
    let url = "";
    canvas.toBlob(
      (blob) => {
        if (!active) return;
        if (!blob || blob.type !== format) {
          setError(
            "Could not export this format. Try a smaller size or another format.",
          );
          return;
        }
        url = URL.createObjectURL(blob);
        setOutUrl(url);
        setOutSize(blob.size);
        setOutDims({ w: targetW, h: targetH });
      },
      format,
      quality / 100,
    );

    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [imgObj, sourceFile, format, quality, maxWidth]);

  const savedPct =
    sourceFile && outSize > 0
      ? ((sourceFile.size - outSize) / sourceFile.size) * 100
      : 0;

  const ext =
    format === "image/webp" ? "webp" : format === "image/jpeg" ? "jpg" : "png";
  const baseName = sourceFile
    ? sourceFile.name.replace(/\.[^.]+$/, "")
    : "image";

  return (
    <div className="space-y-6">
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-10 text-center transition hover:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <Upload className="h-4 w-4" />
        </div>
        <h3 className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Select or drop an image
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          JPG, PNG, or WebP — processed locally
        </p>
      </div>

      {error && <p role="alert">{error}</p>}
      {sourceFile && imgObj && (
        <div className="grid gap-6 pt-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <label
                htmlFor="ImageCompressorClient0"
                className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Output Format
              </label>
              <select
                id="ImageCompressorClient0"
                value={format}
                onChange={(e) =>
                  setFormat(
                    e.target.value as "image/webp" | "image/jpeg" | "image/png",
                  )
                }
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <option value="image/webp">WebP</option>
                <option value="image/jpeg">JPEG</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>

            {format !== "image/png" && (
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="mb-2 flex justify-between text-xs font-medium">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    Quality
                  </span>
                  <span className="font-mono text-zinc-900 dark:text-zinc-100">
                    {quality}%
                  </span>
                </div>
                <input
                  aria-label="Compression quality"
                  type="range"
                  min={15}
                  max={98}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                />
              </div>
            )}

            <div>
              <label
                htmlFor="ImageCompressorClient1"
                className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Max Width (px, optional)
              </label>
              <input
                id="ImageCompressorClient1"
                type="number"
                min={1}
                max={8000}
                placeholder={`Original: ${imgObj.naturalWidth}px`}
                value={maxWidth}
                onChange={(e) =>
                  setMaxWidth(
                    e.target.value
                      ? Math.min(
                          8000,
                          Math.max(1, Math.round(Number(e.target.value))),
                        )
                      : "",
                  )
                }
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-mono text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="text-[11px] text-zinc-400">Original</div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {formatBytes(sourceFile.size)}
                </div>
                <div className="font-mono text-[10px] text-zinc-400">
                  {imgObj.naturalWidth}×{imgObj.naturalHeight}
                </div>
              </div>

              <div className="rounded-lg border border-blue-600 bg-blue-600 p-3 text-white ">
                <div className="text-[11px] opacity-70">Compressed</div>
                <div className="mt-0.5 font-mono text-sm font-semibold">
                  {formatBytes(outSize)}
                </div>
                <div className="font-mono text-[10px] opacity-80">
                  {savedPct > 0
                    ? `−${savedPct.toFixed(1)}%`
                    : `${outDims.w}×${outDims.h}`}
                </div>
              </div>
            </div>

            {outUrl && savedPct < 0 && (
              <p role="status" className="text-xs">
                This export is {Math.abs(savedPct).toFixed(1)}% larger. Keep the
                original or try another format.
              </p>
            )}
            <div className="flex gap-2">
              <a
                href={outUrl || undefined}
                aria-disabled={!outUrl}
                download={`${baseName}-optimized.${ext}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-blue-700 transition hover:bg-zinc-800 "
              >
                <Download className="h-3.5 w-3.5" />
                {outUrl
                  ? "Download " + ext.toUpperCase()
                  : error
                    ? "Export unavailable"
                    : "Processing…"}
              </a>
              <button
                aria-label="Choose another image"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center rounded-lg border border-zinc-200 px-3 py-2.5 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 p-4 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            {outUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={outUrl}
                alt="Preview"
                className="max-h-[360px] rounded-lg object-contain"
              />
            )}
            <p className="mt-2 font-mono text-[11px] text-zinc-400">
              {outDims.w} × {outDims.h} px
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
