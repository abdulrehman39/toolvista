"use client";

import React, { useRef, useState } from "react";
import { Upload, FileDown, ArrowUp, ArrowDown, Trash2 } from "lucide-react";

interface PdfQueueItem {
  id: string;
  file: File;
  bytes: ArrayBuffer;
  pageCount: number;
}

function parsePageSpec(spec: string, maxPage: number): Set<number> {
  const out = new Set<number>();
  for (const part of spec.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes("-")) {
      const [aStr, bStr] = trimmed.split("-");
      const a = Math.max(1, parseInt(aStr, 10));
      const b = Math.min(maxPage, parseInt(bStr, 10));
      if (!isNaN(a) && !isNaN(b) && a <= b) {
        for (let p = a; p <= b; p++) out.add(p - 1);
      }
    } else {
      const p = parseInt(trimmed, 10);
      if (!isNaN(p) && p >= 1 && p <= maxPage) out.add(p - 1);
    }
  }
  return out;
}

function triggerPdfDownload(uint8: Uint8Array, filename: string) {
  const blob = new Blob([new Uint8Array(uint8)], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function PdfMergerSplitterClient() {
  const mergeInputRef = useRef<HTMLInputElement>(null);
  const splitInputRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"merge" | "split">("merge");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Merge state
  const [queue, setQueue] = useState<PdfQueueItem[]>([]);

  // Split / Delete state
  const [singlePdf, setSinglePdf] = useState<PdfQueueItem | null>(null);
  const [splitAction, setSplitAction] = useState<"extract" | "delete">(
    "extract",
  );
  const [pageRange, setPageRange] = useState("1-2");

  const handleAddMergeFiles = async (files: FileList | null) => {
    if (!files) return;
    setError(null);
    const { PDFDocument } = await import("pdf-lib");
    const added: PdfQueueItem[] = [];
    for (const file of Array.from(files)) {
      if (
        file.type !== "application/pdf" &&
        !file.name.toLowerCase().endsWith(".pdf")
      ) {
        continue;
      }
      try {
        const bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          bytes,
          pageCount: doc.getPageCount(),
        });
      } catch {
        setError(
          `Could not read "${file.name}". Ensure it is a valid unlocked PDF.`,
        );
      }
    }
    setQueue((prev) => [...prev, ...added]);
  };

  const moveQueue = (idx: number, dir: -1 | 1) => {
    setQueue((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const runMerge = async () => {
    if (queue.length < 1) return;
    setBusy(true);
    setError(null);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const merged = await PDFDocument.create();
      for (const item of queue) {
        const src = await PDFDocument.load(item.bytes, {
          ignoreEncryption: true,
        });
        const copied = await merged.copyPages(src, src.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const saved = await merged.save();
      triggerPdfDownload(saved, "toolvista-merged.pdf");
    } catch (e) {
      setError((e as Error).message || "Failed to merge PDFs.");
    } finally {
      setBusy(false);
    }
  };

  const handleSelectSingle = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const count = doc.getPageCount();
      setSinglePdf({ id: "single", file, bytes, pageCount: count });
      setPageRange(count > 1 ? `1-${Math.min(2, count)}` : "1");
    } catch {
      setError(
        "Could not parse PDF file. Make sure it is not password-encrypted.",
      );
    }
  };

  const runSplitOrDelete = async () => {
    if (!singlePdf) return;
    setBusy(true);
    setError(null);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const src = await PDFDocument.load(singlePdf.bytes, {
        ignoreEncryption: true,
      });
      const total = src.getPageCount();
      const specified = parsePageSpec(pageRange, total);

      const keepIndices: number[] = [];
      for (let i = 0; i < total; i++) {
        if (splitAction === "extract" && specified.has(i)) keepIndices.push(i);
        if (splitAction === "delete" && !specified.has(i)) keepIndices.push(i);
      }

      if (keepIndices.length === 0) {
        setError("Resulting PDF would have 0 pages. Adjust your page numbers.");
        setBusy(false);
        return;
      }

      const outDoc = await PDFDocument.create();
      const pages = await outDoc.copyPages(src, keepIndices);
      pages.forEach((p) => outDoc.addPage(p));
      const saved = await outDoc.save();
      triggerPdfDownload(
        saved,
        `toolvista-${splitAction}-${keepIndices.length}pages.pdf`,
      );
    } catch (e) {
      setError((e as Error).message || "Failed to process PDF pages.");
    } finally {
      setBusy(false);
    }
  };

  const totalMergedPages = queue.reduce((s, q) => s + q.pageCount, 0);

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-950">
        <button
          type="button"
          onClick={() => {
            setTab("merge");
            setError(null);
          }}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            tab === "merge"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          Merge Multiple PDFs
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("split");
            setError(null);
          }}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            tab === "split"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          Extract / Delete PDF Pages
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </div>
      )}

      {tab === "merge" ? (
        <div className="space-y-5">
          <div
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                mergeInputRef.current?.click();
              }
            }}
            onClick={() => mergeInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleAddMergeFiles(e.dataTransfer.files);
            }}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center transition hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <input
              ref={mergeInputRef}
              type="file"
              multiple
              accept="application/pdf,.pdf"
              className="hidden"
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => handleAddMergeFiles(e.target.files)}
            />
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Upload className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              Select or Drop PDF Files to Combine
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              100% browser-side merge — confidential bank &amp; ID PDFs never
              leave your device
            </p>
          </div>

          {queue.length > 0 && (
            <div className="space-y-3">
              <div className="space-y-2">
                {queue.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {idx + 1}. {item.file.name}
                      </div>
                      <div className="font-mono text-[11px] text-slate-400">
                        {item.pageCount}{" "}
                        {item.pageCount === 1 ? "page" : "pages"}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Move file ${idx + 1} up`}
                        onClick={() => moveQueue(idx, -1)}
                        disabled={idx === 0}
                        className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move file ${idx + 1} down`}
                        onClick={() => moveQueue(idx, 1)}
                        disabled={idx === queue.length - 1}
                        className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove file ${idx + 1}`}
                        onClick={() =>
                          setQueue((prev) =>
                            prev.filter((q) => q.id !== item.id),
                          )
                        }
                        className="rounded p-1 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={runMerge}
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
              >
                <FileDown className="h-4 w-4" />
                {busy
                  ? "Merging PDFs..."
                  : `Merge ${queue.length} Files (${totalMergedPages} Total Pages) & Download`}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                splitInputRef.current?.click();
              }
            }}
            onClick={() => splitInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleSelectSingle(e.dataTransfer.files?.[0]);
            }}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-9 text-center transition hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <input
              ref={splitInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => handleSelectSingle(e.target.files?.[0])}
            />
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Upload className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              {singlePdf
                ? `${singlePdf.file.name} (${singlePdf.pageCount} pages loaded)`
                : "Upload a PDF to Extract or Remove Pages"}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Click to choose a PDF document from your device
            </p>
          </div>

          {singlePdf && (
            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <label
                  htmlFor="PdfMergerSplitterClient0"
                  className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Action
                </label>
                <select
                  id="PdfMergerSplitterClient0"
                  value={splitAction}
                  onChange={(e) =>
                    setSplitAction(e.target.value as "extract" | "delete")
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="extract">
                    Keep / Extract Only Specified Pages
                  </option>
                  <option value="delete">
                    Delete / Remove Specified Pages
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="PdfMergerSplitterClient1"
                  className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Page Numbers (1 to {singlePdf.pageCount}, e.g. 1-3, 5)
                </label>
                <input
                  id="PdfMergerSplitterClient1"
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  placeholder="1-3, 5"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={runSplitOrDelete}
                  disabled={busy}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
                >
                  <FileDown className="h-4 w-4" />
                  {busy ? "Processing PDF..." : "Export Updated PDF"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
