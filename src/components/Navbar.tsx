"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, Terminal, Search } from "lucide-react";
import { CATEGORIES, SITE_CONFIG, TOOLS } from "@/config/site";
import { useAppPreferences } from "@/components/Providers";
import { ToolIcon } from "@/components/ToolIcon";

export function Navbar() {
  const pathname = usePathname();
  const {
    darkMode,
    toggleDarkMode,
    showAdPreview,
    toggleAdPreview,
    setCommandOpen,
  } = useAppPreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLocalDev, setIsLocalDev] = useState(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const h = window.location.hostname;
      setIsLocalDev(h === "localhost" || h === "127.0.0.1");
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b0f19]/90">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Left: Brand + Quick Nav */}
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm transition-transform group-hover:scale-105">
              <Terminal className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <Link
              href="/"
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/"
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
              }`}
            >
              All Tools ({TOOLS.length})
            </Link>
            <Link
              href="/about"
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/about"
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/contact"
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Right: Ctrl+K Search + Theme + Ad Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden w-64 items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition hover:border-blue-500/50 sm:flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:border-blue-500/50"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Search {TOOLS.length} tools...
            </span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-950">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Search tools"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 sm:hidden dark:border-slate-800 dark:text-slate-400"
          >
            <Search className="h-4 w-4" />
          </button>

          {isLocalDev && (
            <button
              type="button"
              onClick={toggleAdPreview}
              title="Toggle AdSense layout placeholders (Local Dev Only)"
              className={`hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition lg:inline-flex ${
                showAdPreview
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-transparent text-slate-500 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              Ads: {showAdPreview ? "On" : "Off"}
            </button>
          )}

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0b0f19]">
          <div className="space-y-4">
            {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
              <div key={cat.id}>
                <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {cat.label}
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {TOOLS.filter((t) => t.category === cat.id).map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                    >
                      <ToolIcon
                        name={tool.iconName}
                        className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                      />
                      {tool.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
