import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, SITE_CONFIG, TOOLS } from "@/config/site";

const title = "About Us — Privacy-First Online Tools";
const description = `Learn how ${SITE_CONFIG.name} builds 33+ fast, accurate, and 100% browser-private online calculators, PDF/image converters, and developer utilities.`;
const url = "/about";
const images = ["/og-image.png"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: SITE_CONFIG.name, type: "website" },
  twitter: { title, description, images, card: "summary_large_image" },
};

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_CONFIG.name}`,
    url: `${SITE_CONFIG.domain}/about`,
    mainEntity: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      email: SITE_CONFIG.contactEmail,
    },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/50">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Our Mission &amp; Architecture
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            About {SITE_CONFIG.name}
          </h1>
        </div>

        <p className="text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
          <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}) is a modern
          all-in-one browser utility platform offering{" "}
          <strong>{TOOLS.length} precision tools</strong> across{" "}
          {CATEGORIES.length - 1} categories—built for students, developers,
          designers, financial planners, and everyday internet users.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Why We Built a Local-First Utility Box
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            Most legacy online utility websites suffer from three frustrating
            problems: they upload your private documents and API tokens to
            third-party cloud servers, stamp watermarks onto exported PDFs and
            images, or interrupt simple 5-second tasks with account sign-up
            walls. By leveraging modern Web APIs—HTML5 Canvas, Web Crypto
            (`SubtleCrypto`), and client-side document assembly—every utility on{" "}
            {SITE_CONFIG.name} runs directly on your own device in milliseconds.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            What&apos;s Inside {SITE_CONFIG.name}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
              const items = TOOLS.filter((t) => t.category === cat.id);
              return (
                <div
                  key={cat.id}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {cat.label} ({items.length})
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {items.map((i) => i.shortName).join(" • ")}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Accuracy &amp; Transparency Standards
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <li>
              <strong>Verified Formulas:</strong> Financial, tax, unit, and WCAG
              calculators display the exact industry formula alongside outputs.
            </li>
            <li>
              <strong>Zero Server File Retention:</strong> Confidential photos,
              scans, and developer tokens stay strictly inside browser RAM.
            </li>
            <li>
              <strong>Free Access Forever:</strong> No subscriptions, daily file
              caps, or forced sign-ups.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Explore All {TOOLS.length} Tools &rarr;
          </Link>
          <Link
            href="/contact"
            className="inline-flex rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            Contact Support
          </Link>
        </div>
      </article>
    </div>
  );
}
