"use client";

import React from "react";
import Link from "next/link";
import { Terminal, ChevronDown } from "lucide-react";
import { CATEGORIES, SITE_CONFIG, TOOLS } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTopSmooth = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#090d16]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white">
                <Terminal className="h-3.5 w-3.5" />
              </div>
              <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {TOOLS.length} browser-native online tools built for instant speed,
              precision formulas, and 100% local-first privacy.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Tool Categories
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/?cat=${c.id}`}
                    onClick={scrollTopSmooth}
                    className="transition hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Most Searched Tools
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              {[
                "invoice-generator",
                "emi-calculator",
                "payment-fee-calculator",
                "pdf-merger-splitter",
                "passport-photo-maker",
                "image-compressor",
                "typing-speed-test",
                "json-to-csv",
              ].map((slug) => {
                const t = TOOLS.find((x) => x.slug === slug);
                if (!t) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/tools/${slug}`}
                      className="transition hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {t.shortName}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Legal &amp; Company
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-blue-600 dark:hover:text-blue-400"
                >
                  About {SITE_CONFIG.name}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Terms &amp; Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="transition hover:text-blue-600 dark:hover:text-blue-400"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Collapsible SEO Index (Closed by default for minimal UI, 100% crawlable in HTML) */}
        <details className="group mt-8 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200">
            <span>Browse all {TOOLS.length} tools A–Z (Quick SEO Index)</span>
            <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-500 sm:grid-cols-4 dark:text-slate-400">
            {TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="truncate transition hover:text-blue-600 hover:underline dark:hover:text-blue-400"
              >
                {tool.shortName}
              </Link>
            ))}
          </div>
        </details>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-400 sm:flex-row dark:border-slate-800/80 dark:text-slate-500">
          <p>
            &copy; {year} {SITE_CONFIG.name} ({SITE_CONFIG.domain.replace("https://", "")}). All rights reserved.
          </p>
          <p>Press Ctrl+K anywhere to search all {TOOLS.length} tools</p>
        </div>
      </div>
    </footer>
  );
}
