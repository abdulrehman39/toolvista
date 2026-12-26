"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ArrowUpRight,
  Pin,
  Clock,
  LayoutGrid,
  List,
  Shuffle,
} from "lucide-react";
import {
  CATEGORIES,
  TOOLS,
  type ToolCategory,
  type ToolMeta,
} from "@/config/site";
import { CATEGORY_ACCENTS } from "@/config/palette";
import { useAppPreferences } from "@/components/Providers";
import { ToolIcon } from "@/components/ToolIcon";
import { AdSlot } from "@/components/AdSlot";

function SpotlightToolCard({
  tool,
  isPinned,
  onTogglePin,
  compact,
}: {
  tool: ToolMeta;
  isPinned: boolean;
  onTogglePin: (slug: string, name: string) => void;
  compact: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>(
    { x: 0, y: 0, active: false }
  );
  const accent = CATEGORY_ACCENTS[tool.category];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  if (compact) {
    return (
      <div className="group relative flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${accent.iconBox} ${accent.iconBoxHover}`}
          >
            <ToolIcon name={tool.iconName} className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate font-display text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                <Link href={`/tools/${tool.slug}`} className="after:absolute after:inset-0">
                  {tool.name}
                </Link>
              </h3>
              {tool.isNew && (
                <span className="rounded bg-blue-50 px-1.5 py-0.2 font-mono text-[9px] font-semibold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  NEW
                </span>
              )}
            </div>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {tool.description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onTogglePin(tool.slug, tool.shortName)}
            title={isPinned ? "Unpin" : "Pin"}
            className={`relative z-20 flex h-7 w-7 items-center justify-center rounded-md border transition ${
              isPinned
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-transparent text-slate-400 hover:border-slate-200 hover:text-slate-700 dark:hover:border-slate-700 dark:hover:text-slate-200"
            }`}
          >
            <Pin className="h-3.5 w-3.5" />
          </button>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/45 hover:shadow-lg hover:shadow-blue-950/[0.05] dark:border-slate-800/90 dark:bg-slate-900/55 dark:hover:border-blue-500/45 dark:hover:shadow-black/40"
    >
      {/* Subtle Cobalt Spotlight Overlay */}
      <div
        aria-hidden="true"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(37, 99, 235, 0.08), transparent 75%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 group-hover:scale-105 ${accent.iconBox} ${accent.iconBoxHover}`}
          >
            <ToolIcon name={tool.iconName} className="h-4 w-4" />
          </div>

          <div className="flex items-center gap-1.5">
            {tool.isNew && (
              <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                NEW
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onTogglePin(tool.slug, tool.shortName);
              }}
              title={isPinned ? "Unpin tool" : "Pin to top"}
              className={`relative z-20 flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                isPinned
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-transparent text-slate-400 hover:border-slate-200 hover:text-slate-800 dark:hover:border-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Pin className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4">
          <span
            className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${accent.label}`}
          >
            {tool.categoryLabel}
          </span>
          <h3 className="mt-1 font-display text-base font-semibold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
            <Link
              href={`/tools/${tool.slug}`}
              className="after:absolute after:inset-0 after:z-10"
            >
              {tool.name}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {tool.description}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-0 mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500 dark:border-slate-800/80 dark:text-slate-400"
      >
        <span className="font-mono text-[11px]">Instant • Local</span>
        <span className="inline-flex items-center gap-1 font-semibold text-blue-600 transition-transform duration-150 group-hover:translate-x-0.5 dark:text-blue-400">
          Open{" "}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
}

function parseCategoryParam(raw: string | null): "all" | ToolCategory {
  if (raw && CATEGORIES.some((c) => c.id !== "all" && c.id === raw)) {
    return raw as ToolCategory;
  }
  return "all";
}

function UrlQuerySync({
  onSync,
}: {
  onSync: (q: string | null, cat: string | null) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onSync(searchParams.get("q"), searchParams.get("cat"));
  }, [searchParams, onSync]);
  return null;
}

export function HomeExplorer() {
  const router = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<"all" | ToolCategory>("all");
  const [compactView, setCompactView] = useState(false);
  const { pinnedSlugs, togglePin, recentSlugs } = useAppPreferences();

  const handleUrlSync = useCallback((qParam: string | null, catParam: string | null) => {
    if (qParam !== null) {
      setQuery(qParam);
    }
    setActiveCat(parseCategoryParam(catParam));
    if (catParam) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleSelectCategory = (nextCat: "all" | ToolCategory) => {
    setActiveCat(nextCat);
    const params = new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : ""
    );
    if (nextCat === "all") {
      params.delete("cat");
    } else {
      params.set("cat", nextCat);
    }
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pinnedTools = useMemo(
    () => TOOLS.filter((t) => pinnedSlugs.includes(t.slug)),
    [pinnedSlugs]
  );

  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((s) => TOOLS.find((t) => t.slug === s))
        .filter((t): t is ToolMeta => Boolean(t))
        .slice(0, 5),
    [recentSlugs]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const catMatch = activeCat === "all" || tool.category === activeCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, activeCat]);

  const openRandomTool = () => {
    const pick = TOOLS[Math.floor(Math.random() * TOOLS.length)];
    if (pick) router.push(`/tools/${pick.slug}`);
  };

  const gridClasses = compactView
    ? "grid grid-cols-1 gap-2.5 md:grid-cols-2"
    : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      <Suspense fallback={null}>
        <UrlQuerySync onSync={handleUrlSync} />
      </Suspense>
      {/* Executive Slate + Subtle Cobalt Dot-Matrix Hero */}
      <section className="bg-dot-matrix border-b border-slate-200/90 bg-white py-12 sm:py-16 dark:border-slate-800/80 dark:bg-[#0b0f19]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-50/80 px-3 py-1 font-mono text-[11px] font-medium text-blue-700 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                {TOOLS.length} Browser-Native Utilities • No account required
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                Free Online Tools for PDF, Calculators &amp; Code.
              </h1>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Fast, private utilities that execute directly inside your
                browser tab. Pin your daily tools, press{" "}
                <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Ctrl K
                </kbd>{" "}
                to jump anywhere, or filter instantly below.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={openRandomTool}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
              >
                <Shuffle className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Surprise Tool
              </button>

              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setCompactView(false)}
                  title="Card Grid View"
                  className={`flex h-7 w-8 items-center justify-center rounded-lg transition ${
                    !compactView
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCompactView(true)}
                  title="Compact List View"
                  className={`flex h-7 w-8 items-center justify-center rounded-lg transition ${
                    compactView
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Search & Category Filter Row */}
          <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input aria-label="Search tools"
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to filter tools..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-xs font-medium text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              />
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block dark:border-slate-800 dark:bg-slate-900">
                /
              </kbd>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = activeCat === cat.id;
                const count =
                  cat.id === "all"
                    ? TOOLS.length
                    : TOOLS.filter((t) => t.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200"
                    }`}
                  >
                    {cat.id !== "all" && !active && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          CATEGORY_ACCENTS[cat.id].dot
                        }`}
                      />
                    )}
                    <span>{cat.shortLabel}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "text-blue-100" : "text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <AdSlot
          slotKey="headerLeaderboard"
          label="Directory Top Banner (728×90 / Responsive)"
        />

        {/* Pinned Favorites Row */}
        {!query && activeCat === "all" && pinnedTools.length > 0 && (
          <section className="animate-fade-up mb-10">
            <div className="mb-3.5 flex items-center gap-1.5 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Pin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Pinned Tools
            </div>
            <div className={gridClasses}>
              {pinnedTools.map((tool) => (
                <SpotlightToolCard
                  key={tool.slug}
                  tool={tool}
                  isPinned={true}
                  onTogglePin={togglePin}
                  compact={compactView}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recently Used Quick Chips */}
        {!query && activeCat === "all" && recentTools.length > 0 && (
          <section className="mb-9">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Recently Opened
            </div>
            <div className="flex flex-wrap gap-2">
              {recentTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <ToolIcon
                    name={tool.iconName}
                    className={`h-3.5 w-3.5 ${
                      CATEGORY_ACCENTS[tool.category].label
                    }`}
                  />
                  {tool.shortName}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Directory Sections */}
        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900/40">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No tools matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleSelectCategory("all");
              }}
              className="mt-3 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Reset filter
            </button>
          </div>
        ) : !query && activeCat === "all" ? (
          <div className="space-y-12">
            {CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
              const catTools = TOOLS.filter((t) => t.category === cat.id);
              const catAccent = CATEGORY_ACCENTS[cat.id as ToolCategory];
              return (
                <section key={cat.id} className="animate-fade-up">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${catAccent.dot}`}
                      />
                      <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                        {cat.label}
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {catTools.length} tools
                    </span>
                  </div>
                  <div className={gridClasses}>
                    {catTools.map((tool) => (
                      <SpotlightToolCard
                        key={tool.slug}
                        tool={tool}
                        isPinned={pinnedSlugs.includes(tool.slug)}
                        onTogglePin={togglePin}
                        compact={compactView}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className={`animate-fade-up ${gridClasses}`}>
            {filteredTools.map((tool) => (
              <SpotlightToolCard
                key={tool.slug}
                tool={tool}
                isPinned={pinnedSlugs.includes(tool.slug)}
                onTogglePin={togglePin}
                compact={compactView}
              />
            ))}
          </div>
        )}

        <AdSlot
          slotKey="inContentRectangle"
          format="rectangle"
          label="Mid-Directory Display Unit"
        />

        {/* Brand & Semantic SEO Authority Block */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/40">
          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
            Why Choose ToolVista for Free Online Tools &amp; Calculators?
          </h2>
          <div className="mt-3 grid gap-6 text-xs leading-6 text-slate-600 sm:grid-cols-2 sm:text-sm dark:text-slate-400">
            <p>
              <strong>ToolVista (toolvista.app)</strong> is an all-in-one suite
              of 33+ fast, free online tools engineered for students, freelancers,
              developers, designers, business owners, and everyday web users. From
              watermark-free{" "}
              <Link
                href="/tools/invoice-generator"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                PDF Invoice Generation
              </Link>
              ,{" "}
              <Link
                href="/tools/emi-calculator"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                EMI &amp; Loan Calculators
              </Link>
              , and{" "}
              <Link
                href="/tools/payment-fee-calculator"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                PayPal / Stripe Fee Calculators
              </Link>{" "}
              to instant{" "}
              <Link
                href="/tools/pdf-merger-splitter"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                PDF Merging &amp; Splitting
              </Link>{" "}
              and{" "}
              <Link
                href="/tools/passport-photo-maker"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                300 DPI Passport Photo Cropping
              </Link>
              , every utility opens immediately with zero account registration,
              zero watermarks, and zero daily limits.
            </p>
            <p>
              Unlike traditional cloud utilities that upload your private files
              to remote servers, ToolVista processes images, PDFs, QR codes,{" "}
              <Link
                href="/tools/jwt-decoder"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                JWT tokens
              </Link>
              , and{" "}
              <Link
                href="/tools/password-generator"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                cryptographic passwords
              </Link>{" "}
              100% locally inside your web browser using HTML5 Canvas and Web
              Crypto APIs—delivering desktop-grade speed and complete data
              privacy on mobile and desktop alike.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
