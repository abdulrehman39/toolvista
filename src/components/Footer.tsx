import React from "react";
import Link from "next/link";
import { Terminal } from "lucide-react";
import { CATEGORIES, SITE_CONFIG, TOOLS } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-zinc-200 bg-white dark:border-zinc-800/90 dark:bg-[#09090b]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white">
                <Terminal className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {TOOLS.length} browser-native utilities built for speed, accuracy,
              and local-first privacy.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Categories
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <li key={c.id}>
                  <Link
                    href="/"
                    className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Popular Tools
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              {[
                "code-to-image",
                "emi-calculator",
                "image-compressor",
                "image-to-pdf",
                "jwt-decoder",
                "text-diff-checker",
              ].map((slug) => {
                const t = TOOLS.find((x) => x.slug === slug);
                if (!t) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/tools/${slug}`}
                      className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      {t.shortName}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Legal &amp; Info
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Terms &amp; Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-400 sm:flex-row dark:border-zinc-800/80 dark:text-zinc-500">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Press Ctrl+K anywhere to jump between tools</p>
        </div>
      </div>
    </footer>
  );
}
