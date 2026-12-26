"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const SAMPLE_JSON = `{
  "service": "ToolVista",
  "localFirst": true,
  "modules": ["finance", "media", "text", "developer"]
}`;

function sortObjectKeys(val: unknown): unknown {
  if (Array.isArray(val)) return val.map(sortObjectKeys);
  if (val !== null && typeof val === "object") {
    return Object.keys(val as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortObjectKeys((val as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return val;
}

export function JsonFormatterClient() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<number>(2);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const runFormat = (mode: "pretty" | "minify" | "sort") => {
    try {
      const parsed = JSON.parse(input);
      setError(null);
      if (mode === "minify") {
        setInput(JSON.stringify(parsed));
      } else if (mode === "sort") {
        setInput(JSON.stringify(sortObjectKeys(parsed), null, indent));
      } else {
        setInput(JSON.stringify(parsed, null, indent));
      }
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const copyJson = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => runFormat("pretty")}
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700 hover:bg-zinc-800 "
          >
            Format
          </button>
          <button
            type="button"
            onClick={() => runFormat("minify")}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            Minify
          </button>
          <button
            type="button"
            onClick={() => runFormat("sort")}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            Sort Keys
          </button>

          <select aria-label="Indentation"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-medium text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>

        <button
          type="button"
          onClick={copyJson}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copy
            </>
          )}
        </button>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/5 px-3.5 py-2.5 font-mono text-xs text-red-600 dark:text-red-400">
          Syntax error: {error}
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
          Valid JSON — {input.length.toLocaleString()} bytes
        </div>
      )}

      <textarea aria-label="JSON input"
        rows={14}
        spellCheck={false}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='{"key": "value"}'
        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
      />
    </div>
  );
}
