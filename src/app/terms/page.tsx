import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Disclaimer",
  description: `Terms of Use and Disclaimers for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Terms of Use &amp; Disclaimer
        </h1>

        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          1. License to Use
        </h2>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          All utilities and generated files on {SITE_CONFIG.name} may be used
          free of charge for personal, academic, and commercial purposes.
        </p>

        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          2. Financial, Tax &amp; Medical Disclaimer
        </h2>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          Loan, tax, margin, age, and BMI calculators are provided strictly for
          informational estimation. They do not constitute certified financial,
          tax, legal, or medical advice.
        </p>

        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          3. Limitation of Liability
        </h2>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          All tools are provided &ldquo;as is&rdquo; without warranties of any
          kind. {SITE_CONFIG.name} shall not be liable for any losses arising
          from reliance on tool outputs.
        </p>
      </article>
    </div>
  );
}
