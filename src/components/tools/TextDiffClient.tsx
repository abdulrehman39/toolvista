"use client";

import React, { useMemo, useState } from "react";

interface DiffLine {
  type: "same" | "add" | "del";
  text: string;
}

function computeLineDiff(oldText: string, newText: string): DiffLine[] {
  const a = oldText.split("\n");
  const b = newText.split("\n");
  const m = a.length;
  const n = b.length;

  // Guard huge inputs from quadratic blowup
  if (m * n > 250000) {
    return [
      ...a.map((t) => ({ type: "del" as const, text: t })),
      ...b.map((t) => ({ type: "add" as const, text: t })),
    ];
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array(n + 1).fill(0)
  );
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] =
        a[i] === b[j]
          ? 1 + dp[i + 1][j + 1]
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      result.push({ type: "same", text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: "del", text: a[i] });
      i++;
    } else {
      result.push({ type: "add", text: b[j] });
      j++;
    }
  }
  while (i < m) result.push({ type: "del", text: a[i++] });
  while (j < n) result.push({ type: "add", text: b[j++] });
  return result;
}

export function TextDiffClient() {
  const [left, setLeft] = useState(
    `const PORT = 3000;\nconst REGION = "us-east-1";\nconst RETRIES = 2;\nexport default { PORT, REGION, RETRIES };`
  );
  const [right, setRight] = useState(
    `const PORT = 8080;\nconst REGION = "us-east-1";\nconst TIMEOUT_MS = 5000;\nexport default { PORT, REGION, TIMEOUT_MS };`
  );

  const diff = useMemo(() => computeLineDiff(left, right), [left, right]);
  const added = diff.filter((d) => d.type === "add").length;
  const removed = diff.filter((d) => d.type === "del").length;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="TextDiffClient0" className="mb-1.5 block text-xs font-medium text-zinc-500">
            Original Text (A)
          </label>
          <textarea id="TextDiffClient0"
            rows={7}
            spellCheck={false}
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
        <div>
          <label htmlFor="TextDiffClient1" className="mb-1.5 block text-xs font-medium text-zinc-500">
            Modified Text (B)
          </label>
          <textarea id="TextDiffClient1"
            rows={7}
            spellCheck={false}
            value={right}
            onChange={(e) => setRight(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Unified Diff View */}
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Line-by-Line Comparison
          </span>
          <div className="flex gap-3 font-mono text-xs">
            <span className="text-emerald-600 dark:text-emerald-400">
              +{added} added
            </span>
            <span className="text-red-600 dark:text-red-400">
              −{removed} removed
            </span>
          </div>
        </div>

        <div className="max-h-[360px] overflow-y-auto bg-white py-2 font-mono text-xs dark:bg-zinc-950">
          {diff.map((line, idx) => (
            <div
              key={idx}
              className={`flex px-4 py-1 ${
                line.type === "add"
                  ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                  : line.type === "del"
                  ? "bg-red-500/10 text-red-800 dark:text-red-300"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <span className="mr-3 w-4 select-none opacity-60">
                {line.type === "add" ? "+" : line.type === "del" ? "−" : " "}
              </span>
              <span className="whitespace-pre-wrap break-all">
                {line.text || " "}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
