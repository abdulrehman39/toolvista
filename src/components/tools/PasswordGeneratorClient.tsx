"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";

const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  num: "0123456789",
  sym: "!@#$%^&*()-_=+[]{};:,.<>?",
};

function cryptoRand(max: number) {
  const arr = new Uint32Array(1);
  window.crypto.getRandomValues(arr);
  return arr[0] % max;
}

export function PasswordGeneratorClient() {
  const [length, setLength] = useState(18);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNum, setUseNum] = useState(true);
  const [useSym, setUseSym] = useState(true);
  const [noAmbiguous, setNoAmbiguous] = useState(false);

  const [password, setPassword] = useState("");
  const [bulk, setBulk] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const activePoolInfo = useMemo(() => {
    const clean = (s: string) =>
      noAmbiguous ? s.replace(/[0O1lI]/g, "") : s;
    const groups: string[] = [];
    if (useUpper) groups.push(clean(SETS.upper));
    if (useLower) groups.push(clean(SETS.lower));
    if (useNum) groups.push(clean(SETS.num));
    if (useSym) groups.push(SETS.sym);
    if (groups.length === 0) groups.push(clean(SETS.lower));
    return {
      groups,
      pool: groups.join(""),
    };
  }, [useUpper, useLower, useNum, useSym, noAmbiguous]);

  const buildOne = useCallback(
    (pool: string, groups: string[]) => {
      const req = groups.map((g) => g[cryptoRand(g.length)]);
      const chars = [...req];
      while (chars.length < length) {
        chars.push(pool[cryptoRand(pool.length)]);
      }
      for (let i = chars.length - 1; i > 0; i--) {
        const j = cryptoRand(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      return chars.slice(0, length).join("");
    },
    [length]
  );

  const generate = useCallback(() => {
    const { pool, groups } = activePoolInfo;
    setPassword(buildOne(pool, groups));
    setBulk(Array.from({ length: 4 }, () => buildOne(pool, groups)));
  }, [activePoolInfo, buildOne]);

  useEffect(() => {
    generate();
  }, [generate]);

  const entropy = Math.round(length * Math.log2(activePoolInfo.pool.length));

  const strength =
    entropy >= 100
      ? { label: "Very Strong", pct: 100, bar: "bg-emerald-500" }
      : entropy >= 72
      ? { label: "Strong", pct: 78, bar: "bg-blue-600" }
      : entropy >= 50
      ? { label: "Moderate", pct: 52, bar: "bg-amber-500" }
      : { label: "Weak", pct: 25, bar: "bg-rose-500" };

  const copyMain = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-950">
        <input aria-label="Generated password"
          type="text"
          readOnly
          value={password}
          className="flex-1 bg-transparent font-mono text-base font-semibold tracking-wider text-zinc-900 outline-none sm:text-lg dark:text-zinc-100"
        />
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={copyMain}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700 hover:bg-zinc-800 "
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
            onClick={generate}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <RefreshCw className="h-3.5 w-3.5" /> New
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="mb-2 flex justify-between text-xs font-medium">
              <span className="text-zinc-600 dark:text-zinc-400">Length</span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                {length}
              </span>
            </div>
            <input aria-label="Password length"
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { label: "Uppercase (A–Z)", checked: useUpper, set: setUseUpper },
              { label: "Lowercase (a–z)", checked: useLower, set: setUseLower },
              { label: "Numbers (0–9)", checked: useNum, set: setUseNum },
              { label: "Symbols (!@#$%)", checked: useSym, set: setUseSym },
              {
                label: "Exclude ambiguous (0/O, 1/l)",
                checked: noAmbiguous,
                set: setNoAmbiguous,
              },
            ].map((opt) => (
              <label
                key={opt.label}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <input
                  type="checkbox"
                  checked={opt.checked}
                  onChange={(e) => opt.set(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-blue-600 dark:accent-blue-500"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Entropy ({activePoolInfo.pool.length} char pool)
              </div>
              <div className="mt-0.5 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {entropy} bits
              </div>
            </div>
            <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {strength.label}
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              style={{ width: `${strength.pct}%` }}
              className={`h-full transition-all ${strength.bar}`}
            />
          </div>

          <div className="pt-1">
            <div className="mb-2 text-[11px] font-medium text-zinc-400">
              Alternatives (click to copy)
            </div>
            <div className="grid gap-1.5">
              {bulk.map((b, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => navigator.clipboard.writeText(b)}
                  className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  <span className="truncate">{b}</span>
                  <span className="ml-2 font-sans text-[10px] text-zinc-400">
                    Copy
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
