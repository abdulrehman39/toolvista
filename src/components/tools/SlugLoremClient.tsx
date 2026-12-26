"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

const LOREM_SENTENCES = [
  "Clean interfaces reduce cognitive friction and help teams focus on high-leverage decisions.",
  "Every browser utility executes locally in memory so confidential documents never cross the network.",
  "Consistent typographic hierarchy pairs crisp sans-serif headings with tabular monospace numerals.",
  "Static pre-rendering ensures instant page loads and predictable search engine indexing across routes.",
  "Minimal monochrome borders age gracefully compared to short-lived decorative color trends.",
  "Modular client components keep interactive state isolated while preserving fast initial paint times.",
];

export function SlugLoremClient() {
  const [tab, setTab] = useState<"slug" | "lines" | "lorem">("slug");
  const [copied, setCopied] = useState(false);

  // Slug state
  const [titleInput, setTitleInput] = useState(
    "How to Build Fast & Private Next.js Web Tools (2026 Guide!)",
  );
  const [sep, setSep] = useState<"-" | "_">("-");

  // Lines state
  const [linesText, setLinesText] = useState(
    "apple\nbanana\napple\ncherry\n\nbanana\ndate",
  );

  // Lorem state
  const [loremCount, setLoremCount] = useState(3);
  const [loremUnit, setLoremUnit] = useState<"paragraphs" | "sentences">(
    "paragraphs",
  );

  const slugOut = useMemo(() => {
    return titleInput
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s_-]/g, "")
      .trim()
      .replace(/[\s_-]+/g, sep);
  }, [titleInput, sep]);

  const loremOut = useMemo(() => {
    const count = Math.max(1, Math.min(20, loremCount));
    if (loremUnit === "sentences") {
      return Array.from(
        { length: count },
        (_, i) => LOREM_SENTENCES[i % LOREM_SENTENCES.length],
      ).join(" ");
    }
    return Array.from({ length: count }, (_, p) => {
      return [0, 1, 2, 3]
        .map((k) => LOREM_SENTENCES[(p * 3 + k) % LOREM_SENTENCES.length])
        .join(" ");
    }).join("\n\n");
  }, [loremCount, loremUnit]);

  const runLineOp = (
    op: "dedupe" | "sortAsc" | "sortDesc" | "nonEmpty" | "number",
  ) => {
    let arr = linesText.split("\n");
    if (op === "nonEmpty") arr = arr.filter((l) => l.trim().length > 0);
    if (op === "dedupe") arr = Array.from(new Set(arr));
    if (op === "sortAsc") arr = [...arr].sort((a, b) => a.localeCompare(b));
    if (op === "sortDesc") arr = [...arr].sort((a, b) => b.localeCompare(a));
    if (op === "number") arr = arr.map((l, i) => `${i + 1}. ${l}`);
    setLinesText(arr.join("\n"));
  };

  const copyOut = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
        {[
          { id: "slug", label: "URL Slugify" },
          { id: "lines", label: "Line Dedupe & Sort" },
          { id: "lorem", label: "Placeholder Copy" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as "slug" | "lines" | "lorem")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
              tab === t.id
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "slug" && (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="SlugLoremClient0"
              className="mb-1.5 block text-xs font-medium text-zinc-500"
            >
              Article Headline or Page Title
            </label>
            <input
              id="SlugLoremClient0"
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">Separator:</span>
            <button
              type="button"
              onClick={() => setSep("-")}
              className={`rounded px-2.5 py-1 font-mono text-xs ${
                sep === "-"
                  ? "bg-blue-600 text-white hover:bg-blue-700 "
                  : "border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              Hyphen (-)
            </button>
            <button
              type="button"
              onClick={() => setSep("_")}
              className={`rounded px-2.5 py-1 font-mono text-xs ${
                sep === "_"
                  ? "bg-blue-600 text-white hover:bg-blue-700 "
                  : "border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              Underscore (_)
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <code className="truncate font-mono text-sm text-zinc-900 dark:text-zinc-100">
              {slugOut || "clean-url-slug"}
            </code>
            <button
              type="button"
              onClick={() => copyOut(slugOut)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 "
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? "Copied" : "Copy Slug"}
            </button>
          </div>
        </div>
      )}

      {tab === "lines" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              { op: "dedupe", label: "Remove Duplicate Lines" },
              { op: "nonEmpty", label: "Remove Empty Lines" },
              { op: "sortAsc", label: "Sort A → Z" },
              { op: "sortDesc", label: "Sort Z → A" },
              { op: "number", label: "Number Lines" },
            ].map((b) => (
              <button
                key={b.op}
                type="button"
                onClick={() =>
                  runLineOp(
                    b.op as
                      | "dedupe"
                      | "sortAsc"
                      | "sortDesc"
                      | "nonEmpty"
                      | "number",
                  )
                }
                className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {b.label}
              </button>
            ))}
          </div>

          <textarea
            aria-label="Text lines"
            rows={8}
            value={linesText}
            onChange={(e) => setLinesText(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>{linesText.split("\n").length} total lines</span>
            <button
              type="button"
              onClick={() => copyOut(linesText)}
              className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 "
            >
              {copied ? "Copied" : "Copy Lines"}
            </button>
          </div>
        </div>
      )}

      {tab === "lorem" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <input
              aria-label="Quantity"
              type="number"
              min={1}
              max={20}
              value={loremCount}
              onChange={(e) => setLoremCount(Number(e.target.value) || 1)}
              className="w-20 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs font-semibold text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
            <select
              aria-label="Text unit"
              value={loremUnit}
              onChange={(e) =>
                setLoremUnit(e.target.value as "paragraphs" | "sentences")
              }
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="paragraphs">Paragraphs</option>
              <option value="sentences">Sentences</option>
            </select>

            <button
              type="button"
              onClick={() => copyOut(loremOut)}
              className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700 "
            >
              {copied ? "Copied" : "Copy Text"}
            </button>
          </div>

          <textarea
            aria-label="Generated text"
            rows={7}
            readOnly
            value={loremOut}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs leading-relaxed text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
          />
        </div>
      )}
    </div>
  );
}
