"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check, Trash2 } from "lucide-react";

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "that",
  "this",
  "with",
  "you",
  "are",
  "from",
  "your",
  "have",
  "not",
  "was",
  "but",
  "all",
  "can",
  "into",
  "our",
  "more",
]);

export function WordCounterClient() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const wordsArr = trimmed ? trimmed.split(/\s+/) : [];
    const words = wordsArr.length;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    // Split on sentence-ending punctuation followed by whitespace or end-of-text (avoids splitting decimals like 3.14)
    const sentences = trimmed
      ? trimmed
          .split(/[.!?]+(?:\s+|$)/)
          .filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;
    const readMinutes = words === 0 ? 0 : Math.ceil(words / 200);
    const speakMinutes = words === 0 ? 0 : Math.ceil(words / 130);

    const freq: Record<string, number> = {};
    for (const raw of wordsArr) {
      const clean = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.length >= 3 && !STOP_WORDS.has(clean)) {
        freq[clean] = (freq[clean] || 0) + 1;
      }
    }
    const topKeywords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({
        word,
        count,
        pct: words > 0 ? ((count / words) * 100).toFixed(1) : "0",
      }));

    return {
      words,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readMinutes,
      speakMinutes,
      topKeywords,
    };
  }, [text]);

  const transform = (type: string) => {
    if (!text) return;
    if (type === "upper") setText(text.toUpperCase());
    if (type === "lower") setText(text.toLowerCase());
    if (type === "title") {
      setText(text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()));
    }
    if (type === "sentence") {
      setText(
        text
          .toLowerCase()
          .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase())
      );
    }
    if (type === "trim") {
      setText(text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim());
    }
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Words", val: stats.words },
          { label: "Characters", val: stats.chars },
          { label: "No Spaces", val: stats.charsNoSpaces },
          { label: "Sentences", val: stats.sentences },
          { label: "Paragraphs", val: stats.paragraphs },
          { label: "Read Time", val: `${stats.readMinutes}m` },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
          >
            <div className="text-[11px] text-zinc-400">{item.label}</div>
            <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {item.val}
            </div>
          </div>
        ))}
      </div>

      <textarea aria-label="Text to count"
        rows={9}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text..."
        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 text-sm leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "upper", label: "UPPERCASE" },
            { id: "lower", label: "lowercase" },
            { id: "title", label: "Title Case" },
            { id: "sentence", label: "Sentence case" },
            { id: "trim", label: "Trim spaces" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => transform(btn.id)}
              className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={copyText}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 hover:bg-zinc-800 "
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
          <button
            type="button"
            onClick={() => setText("")}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      {stats.topKeywords.length > 0 && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="mb-2.5 flex items-center justify-between text-[11px] font-medium text-zinc-400">
            <span>Keyword Density</span>
            <span>Speaking time: ~{stats.speakMinutes}m</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stats.topKeywords.map((kw) => (
              <span
                key={kw.word}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <span>{kw.word}</span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {kw.count}× ({kw.pct}%)
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
