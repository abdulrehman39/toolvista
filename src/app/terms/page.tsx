import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

const title = "Terms of Use, Service & Legal Disclaimers";
const description = `Read the official Terms of Service, Acceptable Use Policy, and Financial, Tax, and Health Disclaimers for ${SITE_CONFIG.name} (${SITE_CONFIG.domain}).`;
const url = "/terms";
const images = ["/og-image.png"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: SITE_CONFIG.name, type: "website" },
  twitter: { title, description, images, card: "summary_large_image" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/50">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Terms of Use &amp; Disclaimers
          </h1>
          <p className="mt-1.5 font-mono text-xs text-slate-400">
            Last Updated: December 1, 2026 • {SITE_CONFIG.domain}
          </p>
        </div>

        <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
          By accessing and using <strong>{SITE_CONFIG.name}</strong> (
          {SITE_CONFIG.domain}), you agree to comply with and be bound by the
          following Terms of Use and Disclaimers.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            1. Free License to Use Outputs
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            All calculators, converters, and client-generated outputs on{" "}
            {SITE_CONFIG.name}—including compressed images, merged PDFs, CSS
            snippets, code cards, and static PNG/SVG QR codes—may be used free
            of charge for personal, academic, and commercial projects.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            2. Acceptable Use &amp; Third-Party Rights
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            You agree to use all utilities lawfully and ethically. Design and
            social mockup tools are provided strictly for UI prototyping,
            educational slides, and formatting your own content—you may not use
            generated mockups to impersonate individuals, fabricate defamatory
            statements, or mislead third parties. When previewing public video
            thumbnails, all copyrights remain with the respective content
            owners.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            3. Financial, Tax &amp; Health Estimation Disclaimer
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            Tools such as the EMI &amp; Loan Calculator, GST/Tax &amp; Profit
            Margin Calculator, and Exact Age &amp; BMI Calculator are provided
            strictly for <strong>informational and educational estimation</strong>.
            Nothing on {SITE_CONFIG.name} constitutes certified financial,
            banking, accounting, tax, legal, or medical advice. Always verify
            official loan contracts, tax filings, and health assessments with
            qualified professionals.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            4. No Warranties &amp; Limitation of Liability
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            While we test every mathematical formula and browser encoder for
            accuracy, all software on {SITE_CONFIG.name} is provided &ldquo;as
            is&rdquo; and &ldquo;as available&rdquo; without warranties of any
            kind. {SITE_CONFIG.name} shall not be held liable for any direct,
            indirect, or consequential damages arising from the use of or
            inability to use our tools.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            5. Updates &amp; Contact
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            We may update these Terms periodically as new utilities are added.
            Questions may be directed to{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-blue-600 underline underline-offset-2 dark:text-blue-400"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
