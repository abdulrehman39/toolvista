import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} covering client-side execution, cookies, and Google AdSense disclosures.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Privacy Policy
        </h1>
        <p className="text-xs text-zinc-400">Last updated: November 2026</p>

        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          <strong>{SITE_CONFIG.name}</strong> is engineered around local-first
          privacy. This policy outlines what technical metadata may be processed
          when visiting our website.
        </p>

        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          1. Local Browser Processing
        </h2>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          All calculators, image compressors, PDF converters, QR generators,
          word counters, JSON validators, and password generators execute inside
          your browser. Files, images, numbers, and text entered into our tools
          are never uploaded to or stored on our servers.
        </p>

        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          2. Advertising &amp; Cookies (Google AdSense)
        </h2>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          Third-party vendors, including Google, use cookies (such as the
          DoubleClick DART cookie) to serve ads based on prior visits to this or
          other websites. Users may opt out of personalized advertising by
          visiting{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          3. Local Storage &amp; Access Logs
        </h2>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          We store UI preferences (such as theme selection) in browser{" "}
          <code>localStorage</code>. Hosting providers log standard anonymized
          HTTP request metadata strictly for security and reliability.
        </p>
      </article>
    </div>
  );
}
