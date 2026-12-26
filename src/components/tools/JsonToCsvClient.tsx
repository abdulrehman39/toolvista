"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeftRight, Copy, Check, FileDown } from "lucide-react";

const SAMPLE_JSON = JSON.stringify(
  [
    {
      id: 101,
      customer: "Ayesha Khan",
      plan: "Pro Annual",
      billing: { currency: "USD", amount: 240 },
      active: true,
    },
    {
      id: 102,
      customer: "Liam Carter",
      plan: "Team Monthly",
      billing: { currency: "USD", amount: 79 },
      active: true,
    },
    {
      id: 103,
      customer: "Sofia Martinez",
      plan: "Starter",
      billing: { currency: "EUR", amount: 29 },
      active: false,
    },
  ],
  null,
  2
);

function flattenRecord(
  obj: Record<string, unknown>,
  prefix = "",
  out: Record<string, string> = {}
): Record<string, string> {
  for (const [key, val] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      flattenRecord(val as Record<string, unknown>, path, out);
    } else if (Array.isArray(val)) {
      out[path] = JSON.stringify(val);
    } else if (val === null || val === undefined) {
      out[path] = "";
    } else {
      out[path] = String(val);
    }
  }
  return out;
}

function escapeCsvCell(val: string, delimiter: string): string {
  if (
    val.includes('"') ||
    val.includes("\n") ||
    val.includes("\r") ||
    val.includes(delimiter)
  ) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}

function parseCsvRows(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(cell);
        cell = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
        i++;
      } else if (ch === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

export function JsonToCsvClient() {
  const [mode, setMode] = useState<"json-to-csv" | "csv-to-json">("json-to-csv");
  const [delimiter, setDelimiter] = useState<"," | ";" | "\t">(",");
  const [input, setInput] = useState(SAMPLE_JSON);
  const [copied, setCopied] = useState(false);

  const conversion = useMemo(() => {
    if (!input.trim()) {
      return { output: "", headers: [] as string[], previewRows: [] as string[][], error: null as string | null };
    }

    try {
      if (mode === "json-to-csv") {
        const parsed = JSON.parse(input);
        const items: Record<string, unknown>[] = Array.isArray(parsed)
          ? parsed
          : typeof parsed === "object" && parsed !== null
            ? [parsed as Record<string, unknown>]
            : [];

        if (items.length === 0) {
          return {
            output: "",
            headers: [],
            previewRows: [],
            error: "Provide a non-empty JSON array of objects or a JSON object.",
          };
        }

        const flatRows = items.map((item) =>
          typeof item === "object" && item !== null
            ? flattenRecord(item as Record<string, unknown>)
            : { value: String(item) }
        );

        const headerSet = new Set<string>();
        flatRows.forEach((r) => Object.keys(r).forEach((k) => headerSet.add(k)));
        const headers = Array.from(headerSet);

        const previewRows = flatRows.map((r) => headers.map((h) => r[h] ?? ""));
        const csvLines = [
          headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter),
          ...previewRows.map((r) =>
            r.map((cell) => escapeCsvCell(cell, delimiter)).join(delimiter)
          ),
        ];

        return {
          output: csvLines.join("\n"),
          headers,
          previewRows,
          error: null,
        };
      } else {
        const rows = parseCsvRows(input, delimiter);
        if (rows.length < 2) {
          return {
            output: "",
            headers: rows[0] ?? [],
            previewRows: [],
            error: "Enter CSV text with a header row and at least one data row.",
          };
        }
        const headers = rows[0].map((h, idx) => h.trim() || `column_${idx + 1}`);
        const dataRows = rows.slice(1);
        const objects = dataRows.map((r) => {
          const obj: Record<string, unknown> = {};
          headers.forEach((h, idx) => {
            const raw = r[idx] ?? "";
            if (raw === "true") obj[h] = true;
            else if (raw === "false") obj[h] = false;
            else if (raw !== "" && !isNaN(Number(raw))) obj[h] = Number(raw);
            else obj[h] = raw;
          });
          return obj;
        });

        return {
          output: JSON.stringify(objects, null, 2),
          headers,
          previewRows: dataRows,
          error: null,
        };
      }
    } catch (err) {
      return {
        output: "",
        headers: [],
        previewRows: [],
        error: err instanceof Error ? err.message : "Invalid input format.",
      };
    }
  }, [input, mode, delimiter]);

  const switchDirection = () => {
    const nextMode = mode === "json-to-csv" ? "csv-to-json" : "json-to-csv";
    if (conversion.output) {
      setInput(conversion.output);
    }
    setMode(nextMode);
  };

  const handleCopy = async () => {
    if (!conversion.output) return;
    await navigator.clipboard.writeText(conversion.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    if (!conversion.output) return;
    const isCsv = mode === "json-to-csv";
    const blob = new Blob(
      [isCsv ? "\uFEFF" + conversion.output : conversion.output],
      { type: isCsv ? "text/csv;charset=utf-8;" : "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isCsv ? "toolvista-export.csv" : "toolvista-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setMode("json-to-csv")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                mode === "json-to-csv"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              JSON → CSV (Excel)
            </button>
            <button
              type="button"
              onClick={() => setMode("csv-to-json")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                mode === "csv-to-json"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              CSV → JSON
            </button>
          </div>

          <button
            type="button"
            onClick={switchDirection}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Swap Input/Output
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="JsonToCsvClient0" className="text-xs font-medium text-slate-500">Delimiter:</label>
          <select id="JsonToCsvClient0"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value as "," | ";" | "\t")}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={"\t"}>Tab (TSV)</option>
          </select>
        </div>
      </div>

      {/* Dual Editors */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {mode === "json-to-csv" ? "Input JSON (Nested objects auto-flatten)" : "Input CSV Data"}
            </label>
            <button
              type="button"
              onClick={() => {
                setMode("json-to-csv");
                setInput(SAMPLE_JSON);
              }}
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Load Sample JSON
            </button>
          </div>
          <textarea aria-label="Source data"
            rows={12}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {mode === "json-to-csv" ? "Output RFC 4180 CSV" : "Output Formatted JSON"}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!conversion.output}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                disabled={!conversion.output}
                className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
              >
                <FileDown className="h-3 w-3" />
                Download {mode === "json-to-csv" ? ".CSV" : ".JSON"}
              </button>
            </div>
          </div>

          {conversion.error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 font-mono text-xs text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">
              Syntax Error: {conversion.error}
            </div>
          ) : (
            <textarea aria-label="Converted data"
              rows={12}
              readOnly
              value={conversion.output}
              spellCheck={false}
              className="w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs leading-relaxed text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          )}
        </div>
      </div>

      {/* Live Spreadsheet Table Preview */}
      {conversion.headers.length > 0 && conversion.previewRows.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Live Table Preview ({conversion.previewRows.length} rows × {conversion.headers.length} columns)
          </div>
          <div className="max-h-64 overflow-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50">
                  {conversion.headers.map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-3 py-2 font-mono font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {conversion.previewRows.slice(0, 25).map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/80 dark:hover:bg-slate-900/40">
                    {conversion.headers.map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className="whitespace-nowrap px-3 py-2 font-mono text-slate-600 dark:text-slate-400"
                      >
                        {row[cIdx] ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
