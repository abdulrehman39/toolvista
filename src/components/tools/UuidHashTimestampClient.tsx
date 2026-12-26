"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw, Copy, Check } from "lucide-react";

function makeUuidV4() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function UuidHashTimestampClient() {
  const [tab, setTab] = useState<"uuid" | "hash" | "epoch">("uuid");
  const [copied, setCopied] = useState<string | null>(null);

  // UUID state
  const [uuidCount, setUuidCount] = useState(5);
  const [upperCase, setUpperCase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  // Hash state
  const [hashInput, setHashInput] = useState("ToolVista local-first security");
  const [digests, setDigests] = useState<Record<string, string>>({});

  // Epoch state
  const [epochInput, setEpochInput] = useState(() =>
    String(Math.floor(Date.now() / 1000))
  );

  const regenUuids = useCallback(() => {
    const c = Math.max(1, Math.min(50, uuidCount));
    const list = Array.from({ length: c }, () => {
      let id = makeUuidV4();
      if (noHyphens) id = id.replace(/-/g, "");
      if (upperCase) id = id.toUpperCase();
      return id;
    });
    setUuids(list);
  }, [uuidCount, upperCase, noHyphens]);

  useEffect(() => {
    regenUuids();
  }, [regenUuids]);

  useEffect(() => {
    let active = true;
    const enc = new TextEncoder().encode(hashInput);
    const algos = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
    Promise.all(
      algos.map(async (alg) => {
        const buf = await crypto.subtle.digest(alg, enc);
        const hex = Array.from(new Uint8Array(buf), (b) =>
          b.toString(16).padStart(2, "0")
        ).join("");
        return [alg, hex] as const;
      })
    ).then((entries) => {
      if (active) setDigests(Object.fromEntries(entries));
    });
    return () => {
      active = false;
    };
  }, [hashInput]);

  const parsedEpochDate = (() => {
    const raw = Number(epochInput.trim());
    if (!epochInput.trim() || isNaN(raw)) return null;
    // Auto-detect seconds vs milliseconds
    const ms = Math.abs(raw) > 1e11 ? raw : raw * 1000;
    const d = new Date(ms);
    return isNaN(d.getTime()) ? null : d;
  })();

  const copyText = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-5">
      <div className="inline-flex flex-wrap rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
        {[
          { id: "uuid", label: "UUID v4 Generator" },
          { id: "hash", label: "SHA-256 / 512 Hash" },
          { id: "epoch", label: "Unix Timestamp" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as "uuid" | "hash" | "epoch")}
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

      {tab === "uuid" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500">Quantity:</span>
                <input aria-label="UUID quantity"
                  type="number"
                  min={1}
                  max={50}
                  value={uuidCount}
                  onChange={(e) => setUuidCount(Number(e.target.value) || 1)}
                  className="w-16 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={upperCase}
                  onChange={(e) => setUpperCase(e.target.checked)}
                  className="accent-blue-600 dark:accent-blue-500"
                />
                UPPERCASE
              </label>

              <label className="flex cursor-pointer items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={noHyphens}
                  onChange={(e) => setNoHyphens(e.target.checked)}
                  className="accent-blue-600 dark:accent-blue-500"
                />
                No hyphens
              </label>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={regenUuids}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Regenerate
              </button>
              <button
                type="button"
                onClick={() => copyText("all-uuid", uuids.join("\n"))}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 "
              >
                {copied === "all-uuid" ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied All
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy All
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {uuids.map((id, i) => (
              <button
                key={i}
                type="button"
                onClick={() => copyText(`u-${i}`, id)}
                className="flex min-w-0 break-all items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2 font-mono text-xs text-zinc-900 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <span className="truncate">{id}</span>
                <span className="font-sans text-[11px] text-zinc-400">
                  {copied === `u-${i}` ? "Copied" : "Copy"}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === "hash" && (
        <div className="space-y-4">
          <div>
            <label htmlFor="UuidHashTimestampClient0" className="mb-1.5 block text-xs font-medium text-zinc-500">
              Input String (Hashed locally via Web Crypto)
            </label>
            <textarea id="UuidHashTimestampClient0"
              rows={3}
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="space-y-2.5">
            {Object.entries(digests).map(([alg, hex]) => (
              <div
                key={alg}
                className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70"
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-zinc-500">
                    {alg}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(alg, hex)}
                    className="text-xs font-medium text-zinc-700 hover:underline dark:text-zinc-300"
                  >
                    {copied === alg ? "Copied" : "Copy"}
                  </button>
                </div>
                <code className="block break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">
                  {hex}
                </code>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "epoch" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[220px]">
              <label htmlFor="UuidHashTimestampClient1" className="mb-1.5 block text-xs font-medium text-zinc-500">
                Unix Timestamp (Seconds or Milliseconds)
              </label>
              <input id="UuidHashTimestampClient1"
                type="text"
                value={epochInput}
                onChange={(e) => setEpochInput(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                setEpochInput(String(Math.floor(Date.now() / 1000)))
              }
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-blue-700 "
            >
              Set Current Epoch
            </button>
          </div>

          {parsedEpochDate ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "ISO 8601 (UTC)", val: parsedEpochDate.toISOString() },
                { label: "Local Time", val: parsedEpochDate.toString() },
                {
                  label: "Unix Seconds",
                  val: String(Math.floor(parsedEpochDate.getTime() / 1000)),
                },
                {
                  label: "Unix Milliseconds",
                  val: String(parsedEpochDate.getTime()),
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => copyText(item.label, item.val)}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 text-left hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <span className="text-[11px] text-zinc-400">
                    {item.label} {copied === item.label ? "• Copied" : ""}
                  </span>
                  <span className="mt-1 break-all font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.val}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-zinc-500">
              Enter a valid numeric Unix timestamp.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
