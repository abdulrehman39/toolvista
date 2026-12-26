"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

interface RegexPreset {
  label: string;
  pattern: string;
  flags: string;
  sample: string;
}

const PRESETS: RegexPreset[] = [
  {
    label: "Email Address",
    pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
    flags: "g",
    sample:
      "Contact billing@toolvista.app or support+vip@acme.co.uk for enterprise quotes. Invalid: user@localhost.",
  },
  {
    label: "HTTPS / Web URL",
    pattern: "https?:\\/\\/(?:www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,12}\\b[-a-zA-Z0-9()@:%_+.~#?&/=]*",
    flags: "gi",
    sample:
      "Docs live at https://toolvista.app/tools/regex-tester and staging at http://api.example.io/v2/status?ok=1",
  },
  {
    label: "IPv4 Address",
    pattern: "\\b(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\b",
    flags: "g",
    sample:
      "Edge nodes: 104.21.45.12, 192.168.1.1, and 1.1.1.1. Out of range: 999.25.10.1.",
  },
  {
    label: "ISO Date (YYYY-MM-DD)",
    pattern: "\\b(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])\\b",
    flags: "g",
    sample:
      "Invoice issued on 2026-04-15 and due by 2026-04-30. Invalid month: 2026-15-01.",
  },
  {
    label: "Hex Color Code",
    pattern: "#(?:[0-9a-fA-F]{3}){1,2}\\b",
    flags: "g",
    sample:
      "Brand palette: #2563eb (Royal Blue), #0b0f19 (Slate Dark), and shorthand #fff.",
  },
];

const ALL_FLAGS: { flag: string; title: string }[] = [
  { flag: "g", title: "Global (find all matches)" },
  { flag: "i", title: "Case-insensitive" },
  { flag: "m", title: "Multiline (^ and $ match lines)" },
  { flag: "s", title: "DotAll (. matches newline)" },
];

export function RegexTesterClient() {
  const [pattern, setPattern] = useState(PRESETS[0].pattern);
  const [flags, setFlags] = useState(PRESETS[0].flags);
  const [testText, setTestText] = useState(PRESETS[0].sample);
  const [copied, setCopied] = useState(false);

  const toggleFlag = (f: string) => {
    setFlags((prev) =>
      prev.includes(f) ? prev.replace(f, "") : prev + f
    );
  };

  const result = useMemo(() => {
    if (!pattern) {
      return {
        error: null as string | null,
        matches: [] as { full: string; index: number; groups: string[] }[],
        segments: [{ text: testText, isMatch: false, idx: -1 }],
      };
    }

    try {
      const safeFlags = flags.includes("g") ? flags : flags + "g";
      const rx = new RegExp(pattern, safeFlags);
      const rawMatches: { full: string; index: number; groups: string[] }[] = [];

      if (flags.includes("g")) {
        let m: RegExpExecArray | null;
        let guard = 0;
        while ((m = rx.exec(testText)) !== null && guard < 1000) {
          guard++;
          rawMatches.push({
            full: m[0],
            index: m.index,
            groups: m.slice(1).map((g) => g ?? ""),
          });
          if (m[0].length === 0) rx.lastIndex++;
        }
      } else {
        const single = new RegExp(pattern, flags).exec(testText);
        if (single) {
          rawMatches.push({
            full: single[0],
            index: single.index,
            groups: single.slice(1).map((g) => g ?? ""),
          });
        }
      }

      const segments: { text: string; isMatch: boolean; idx: number }[] = [];
      let cursor = 0;
      rawMatches.forEach((m, i) => {
        if (m.index > cursor) {
          segments.push({
            text: testText.slice(cursor, m.index),
            isMatch: false,
            idx: -1,
          });
        }
        if (m.full.length > 0) {
          segments.push({
            text: m.full,
            isMatch: true,
            idx: i + 1,
          });
          cursor = m.index + m.full.length;
        }
      });
      if (cursor < testText.length) {
        segments.push({
          text: testText.slice(cursor),
          isMatch: false,
          idx: -1,
        });
      }

      return { error: null, matches: rawMatches, segments };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Invalid regular expression.",
        matches: [],
        segments: [{ text: testText, isMatch: false, idx: -1 }],
      };
    }
  }, [pattern, flags, testText]);

  const handleCopyLiteral = async () => {
    await navigator.clipboard.writeText(`/${pattern}/${flags}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">Quick Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setPattern(p.pattern);
              setFlags(p.flags);
              setTestText(p.sample);
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Expression Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex min-w-[260px] flex-1 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-600 dark:border-slate-800 dark:bg-slate-950">
            <span className="select-none font-mono text-sm font-bold text-slate-400">/</span>
            <input aria-label="Regular expression"
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="Enter regular expression pattern..."
              spellCheck={false}
              className="w-full bg-transparent px-2 font-mono text-sm text-slate-900 outline-none dark:text-slate-100"
            />
            <span className="select-none font-mono text-sm font-bold text-slate-400">
              /{flags}
            </span>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            {ALL_FLAGS.map((f) => {
              const active = flags.includes(f.flag);
              return (
                <button
                  key={f.flag}
                  type="button"
                  title={f.title}
                  onClick={() => toggleFlag(f.flag)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                  }`}
                >
                  {f.flag}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopyLiteral}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Regex"}
          </button>
        </div>

        {result.error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 font-mono text-xs text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">
            {result.error}
          </div>
        )}
      </div>

      {/* Test String + Highlighted Output */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <label htmlFor="RegexTesterClient0" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Test String Input
          </label>
          <textarea id="RegexTesterClient0"
            rows={8}
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            spellCheck={false}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Live Match Highlighting
            </span>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              {result.matches.length} {result.matches.length === 1 ? "match" : "matches"}
            </span>
          </div>
          <div className="min-h-[190px] whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            {result.segments.map((seg, i) =>
              seg.isMatch ? (
                <mark
                  key={i}
                  className="rounded bg-blue-600/20 px-1 py-0.5 font-semibold text-blue-900 ring-1 ring-blue-500/40 dark:bg-blue-500/30 dark:text-blue-100"
                >
                  {seg.text}
                </mark>
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Match Inspector & Capture Groups */}
      {result.matches.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Match Inspector &amp; Capture Groups
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {result.matches.slice(0, 18).map((m, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Match #{idx + 1}</span>
                  <span>index {m.index}</span>
                </div>
                <div className="mt-1 truncate font-semibold text-slate-900 dark:text-slate-100">
                  {m.full}
                </div>
                {m.groups.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {m.groups.map((g, gIdx) => (
                      <span
                        key={gIdx}
                        className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] text-blue-800 dark:bg-blue-950 dark:text-blue-300"
                      >
                        ${gIdx + 1}: {g || "∅"}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
