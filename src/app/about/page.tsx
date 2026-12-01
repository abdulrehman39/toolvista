import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_CONFIG.name} — fast, accurate, and private browser tools.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          About {SITE_CONFIG.name}
        </h1>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          <strong>{SITE_CONFIG.name}</strong> is a lightweight suite of online
          calculators, document converters, and developer tools built to run
          directly inside your browser without uploading files to external
          servers.
        </p>

        <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Design Philosophy
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          <li>
            <strong>Local Execution:</strong> Images, PDFs, loan numbers, and
            passwords stay in your browser memory.
          </li>
          <li>
            <strong>Transparent Formulas:</strong> Every financial and health
            tool documents its exact mathematical formula.
          </li>
          <li>
            <strong>Free Access:</strong> No sign-ups, watermarks, or usage
            caps.
          </li>
        </ul>

        <div className="pt-3">
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Contact Support &rarr;
          </Link>
        </div>
      </article>
    </div>
  );
}
