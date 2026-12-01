import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_CONFIG.name} for feedback, bug reports, or inquiries.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Contact
        </h1>
        <p className="mt-2 mb-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Have a feature request or spotted an issue? Send a note below or email{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
        <ContactFormClient />
      </div>
    </div>
  );
}
