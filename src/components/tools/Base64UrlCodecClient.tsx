"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check, ArrowUpDown } from "lucide-react";

function utf8ToBase64(str: string) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function base64ToUtf8(b64: string) {
  const bin = atob(b64.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function unescapeHtml(s: string) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

export function Base64UrlCodecClient() {
  const [format, setFormat] = useState<"base64" | "url" | "html">("base64");
  const [direction, setDirection] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState(
    "https://toolvista.app/search?q=fast local tools & privacy=100%"
  );
  const [copied, setCopied] = useState(false);

  const { output, error } = useMemo(() => {
    try {
      if (!input) return { output: "", error: null };
      if (format === "base64") {
        return {
          output:
            direction === "encode"
              ? utf8ToBase64(input)
              : base64ToUtf8(input),
          error: null,
        };
      }
      if (format === "url") {
        return {
          output:
            direction === "encode"
              ? encodeURIComponent(input)
              : decodeURIComponent(input),
          error: null,
        };
      }
      return {
        output:
          direction === "encode" ? escapeHtml(input) : unescapeHtml(input),
        error: null,
      };
    } catch (e) {
      return { output: "", error: (e as Error).message || "Malformed input" };
    }
  }, [input, format, direction]);

  const swapDirection = () => {
    if (!error && output) setInput(output);
    setDirection((d) => (d === "encode" ? "decode" : "encode"));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
          {[
            { id: "base64", label: "Base64 (UTF-8)" },
            { id: "url", label: "URL Component" },
            { id: "html", label: "HTML Entities" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFormat(f.id as "base64" | "url" | "html")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                format === f.id
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setDirection("encode")}
              className={`rounded-md px-3 py-1 text-xs font-medium ${
                direction === "encode"
                  ? "bg-blue-600 text-white hover:bg-blue-700 "
                  : "text-zinc-500"
              }`}
            >
              Encode
            </button>
            <button
              type="button"
              onClick={() => setDirection("decode")}
              className={`rounded-md px-3 py-1 text-xs font-medium ${
                direction === "decode"
                  ? "bg-blue-600 text-white hover:bg-blue-700 "
                  : "text-zinc-500"
              }`}
            >
              Decode
            </button>
          </div>

          <button
            type="button"
            onClick={swapDirection}
            title="Swap output back into input"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <ArrowUpDown className="h-3.5 w-3.5" /> Swap
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="Base64UrlCodecClient0" className="mb-1.5 block text-xs font-medium text-zinc-500">
            Input ({direction === "encode" ? "Plain Text" : "Encoded String"})
          </label>
          <textarea id="Base64UrlCodecClient0"
            rows={8}
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-medium text-zinc-500">
              Result ({direction === "encode" ? "Encoded" : "Decoded"})
            </label>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(output);
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 hover:underline dark:text-zinc-300"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
          </div>
          {error ? (
            <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 font-mono text-xs text-red-600 dark:text-red-400">
              Decode Error: {error}
            </div>
          ) : (
            <textarea aria-label="Converted output"
              rows={8}
              readOnly
              value={output}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-100/60 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100"
            />
          )}
        </div>
      </div>
    </div>
  );
}
