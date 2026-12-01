"use client";

import React, { useState } from "react";
import { SITE_CONFIG } from "@/config/site";

export function ContactFormClient() {
  const [submitted, setSubmitted] = useState(false);

  return submitted ? (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Message received
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
        Thanks for reaching out. You can also email us directly at{" "}
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="font-medium text-zinc-900 underline dark:text-zinc-100"
        >
          {SITE_CONFIG.contactEmail}
        </a>
        .
      </p>
    </div>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Name
          </label>
          <input
            type="text"
            required
            placeholder="Your name"
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Email
          </label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Message
        </label>
        <textarea
          rows={5}
          required
          placeholder="How can we help?"
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3.5 text-sm outline-none focus:border-zinc-900 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-zinc-900 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        Send Message
      </button>
    </form>
  );
}
