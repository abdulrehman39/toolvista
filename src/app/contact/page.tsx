import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { ContactFormClient } from "@/components/ContactFormClient";

const title = "Contact Support, Feedback & Tool Requests";
const description = `Contact the ${SITE_CONFIG.name} team for new online calculator requests, bug reports, feature suggestions, or business and advertising inquiries.`;
const url = "/contact";
const images = ["/og-image.png"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: SITE_CONFIG.name, type: "website" },
  twitter: { title, description, images, card: "summary_large_image" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/50">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Contact Us
        </h1>
        <p className="mt-2 mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Have a suggestion for a new utility, spotted a calculation edge case,
          or have an advertising question? Reach out below.
        </p>
        <ContactFormClient />
      </div>
    </div>
  );
}
