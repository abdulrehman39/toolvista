"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft, Pin } from "lucide-react";
import { TOOLS } from "@/config/site";
import { useAppPreferences } from "@/components/Providers";
import { ToolIcon } from "@/components/ToolIcon";

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, pinnedSlugs } = useAppPreferences();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setSelectedIdx(0);
      const dialog = dialogRef.current!;
      dialog.showModal();
      inputRef.current?.focus();
      return () => dialog.close();
    }
  }, [commandOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Put pinned tools first when query is empty
      return [...TOOLS].sort((a, b) => {
        const ap = pinnedSlugs.includes(a.slug) ? -1 : 0;
        const bp = pinnedSlugs.includes(b.slug) ? -1 : 0;
        return ap - bp;
      });
    }
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query, pinnedSlugs]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (commandOpen) document.getElementById("tool-result-" + selectedIdx)?.scrollIntoView({ block: "nearest" });
  }, [commandOpen, selectedIdx, query]);

  if (!commandOpen) return null;

  const launch = (slug: string) => {
    setCommandOpen(false);
    router.push(`/tools/${slug}`);
  };

  return (
    <dialog ref={dialogRef} aria-label="Find a tool"
      onCancel={() => setCommandOpen(false)}
      onClick={() => setCommandOpen(false)}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.target !== inputRef.current) return;
          if (e.key === "ArrowDown" && results.length) {
            e.preventDefault();
            setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIdx((i) => Math.max(0, i - 1));
          } else if (e.key === "Enter" && results[selectedIdx]) {
            e.preventDefault();
            launch(results[selectedIdx].slug);
          }
        }}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        {/* Search Input */}
        <div className="flex items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input aria-label="Search tools"
            ref={inputRef}
            role="combobox" aria-expanded="true" aria-controls="tool-results"
            aria-activedescendant={results[selectedIdx] ? "tool-result-" + selectedIdx : undefined}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any tool (EMI, PDF, Code to Image, JWT, Diff)..."
            className="w-full bg-transparent px-3 py-3.5 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 dark:border-zinc-800"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div id="tool-results" role="listbox" aria-label="Tools" className="max-h-[min(55dvh,360px)] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-zinc-500">
              No matching tool found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((tool, idx) => {
              const active = idx === selectedIdx;
              const isPinned = pinnedSlugs.includes(tool.slug);
              return (
                <button
                  key={tool.slug} id={"tool-result-" + idx} role="option" aria-selected={active} tabIndex={-1}
                  type="button"
                  onMouseMove={() => setSelectedIdx(idx)}
                  onClick={() => launch(tool.slug)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition ${
                    active
                      ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <ToolIcon name={tool.iconName} className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                        <span className="truncate">{tool.name}</span>
                        {isPinned && (
                          <Pin className="h-3 w-3 shrink-0 text-zinc-400" />
                        )}
                      </div>
                      <div className="truncate text-[11px] text-zinc-400">
                        {tool.categoryLabel}
                      </div>
                    </div>
                  </div>
                  {active && (
                    <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50">
          <span>↑↓ Navigate • Enter to open</span>
          <span>{TOOLS.length} local-first tools</span>
        </div>
      </div>
    </dialog>
  );
}
