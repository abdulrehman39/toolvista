import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

const title = "Privacy Policy — Local Data Protection";
const description = `Official Privacy Policy for ${SITE_CONFIG.name} covering 100% client-side file privacy, Google Analytics (GA4), AdSense cookies, GDPR, and CCPA rights.`;
const url = "/privacy-policy";
const images = ["/og-image.png"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: SITE_CONFIG.name, type: "website" },
  twitter: { title, description, images, card: "summary_large_image" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/50">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-1.5 font-mono text-xs text-slate-400">
            Effective Date: December 1, 2026 • Domain: {SITE_CONFIG.domain}
          </p>
        </div>

        <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
          At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}), visitor
          privacy is a foundational engineering principle. This Privacy Policy
          explains what information is—and is not—collected when you access our
          website and how third-party analytics and advertising partners operate
          under industry standards.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            1. 100% Client-Side Tool Execution (Zero File Uploads)
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            All 33+ calculators, invoice makers, PDF mergers, image compressors, multi-image to PDF
            converters, QR code generators, color extractors, text diff
            checkers, JSON validators, JWT inspectors, and password generators
            on {SITE_CONFIG.name} run <strong>exclusively inside your local web
            browser</strong>. Images, PDF documents, financial figures, source
            code snippets, tokens, and passwords entered into our tools are{" "}
            <strong>never uploaded to, stored on, or transmitted to our servers</strong>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            2. Local Browser Storage (`localStorage`)
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            To improve usability without requiring user accounts, we use your
            browser&apos;s local storage strictly on your own device to remember
            non-personal interface preferences, including Light/Dark theme
            selection, pinned favorite tools, recently opened tools, and analytics
            consent choices. You can clear these at any time via your browser
            settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            3. Analytics &amp; Traffic Measurement (Google Analytics 4)
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            If you opt in through Analytics settings in the footer, we use Google Analytics 4 (GA4) and Google Tag Manager to understand
            aggregate, anonymized usage trends—such as which tool pages are
            visited most frequently, device categories, and general geographic
            regions—so we can improve performance and build better utilities.
            Google Analytics uses first-party cookies to report visitor
            interactions without personally identifying individual users. You
            may opt out at any time using the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400"
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            4. Advertising &amp; Google AdSense Cookie Disclosure
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            To keep all tools on {SITE_CONFIG.name} 100% free, we may display
            advertisements served by third-party vendors, including{" "}
            <strong>Google AdSense</strong>:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <li>
              Third-party vendors, including Google, use cookies (such as the
              DoubleClick DART cookie) to serve ads based on a user&apos;s prior
              visits to this website or other websites on the internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its
              partners to serve relevant ads to users based on their visit to{" "}
              {SITE_CONFIG.name} and/or other sites on the internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400"
              >
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400"
              >
                aboutads.info
              </a>
              .
            </li>
            <li>
              Learn more at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400"
              >
                How Google uses information from sites or apps that use our
                services
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            5. Edge Security &amp; Infrastructure Logs
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            Our website is delivered and protected via Cloudflare&apos;s global
            edge network. Standard technical request metadata (such as browser
            user-agent, HTTP status, timestamp, and IP-level firewall checks) is
            processed automatically to mitigate DDoS attacks and malicious
            automated bot traffic.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            6. GDPR (EEA / UK), CCPA &amp; Children&apos;s Privacy
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            Visitors in the European Economic Area (EEA), the United Kingdom,
            California, and worldwide retain full rights to manage browser
            cookies, withdraw consent for personalized advertising, and request
            information regarding data practices. {SITE_CONFIG.name} does not
            knowingly collect personal information from children under the age
            of 13.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            7. Contact Us
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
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
