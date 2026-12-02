import React from "react";
import Link from "next/link";
import { Terminal } from "lucide-react";
import { CATEGORIES, SITE_CONFIG, TOOLS } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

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
                      {t.name}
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

        {/* Crawl-Depth-1 Complete 33-Tool Internal Link Directory */}
        <div className="mt-8 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
          <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Complete {SITE_CONFIG.name} Directory ({TOOLS.length} Free Online Tools)
          </h3>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            {TOOLS.map((tool, idx) => (
              <React.Fragment key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="transition hover:text-blue-600 hover:underline dark:hover:text-blue-400"
                >
                  {tool.shortName}
                </Link>
                {idx < TOOLS.length - 1 && (
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    •
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-400 sm:flex-row dark:border-slate-800/80 dark:text-slate-500">
          <p>
            &copy; {year} {SITE_CONFIG.name} ({SITE_CONFIG.domain.replace("https://", "")}). All rights reserved.
          </p>
          <p>Press Ctrl+K anywhere to search all {TOOLS.length} tools</p>
        </div>
      </div>
    </footer>
  );
}
