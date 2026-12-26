"use client";

import React, { useState } from "react";
import { Mail, Check } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Feature / New Tool Request");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedMail, setCopiedMail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[ToolVista] ${topic} — from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center gap-2.5 text-xs">
          <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-slate-600 dark:text-slate-400">
            Direct email:{" "}
            <strong className="font-mono text-slate-900 dark:text-white">
              {SITE_CONFIG.contactEmail}
            </strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
            setCopiedMail(true);
            setTimeout(() => setCopiedMail(false), 1500);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          {copiedMail ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied
            </>
          ) : (
            "Copy Email"
          )}
        </button>
      </div>

      {submitted && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-800 dark:text-emerald-300">
          Your email client has been opened with your message pre-filled to{" "}
          <strong>{SITE_CONFIG.contactEmail}</strong>. We typically respond
          within 24–48 business hours.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Your Name
            </label>
            <input aria-label="Your name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Your Email
            </label>
            <input aria-label="Your email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Subject Category
          </label>
          <select aria-label="Subject category"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          >
            <option>Feature / New Tool Request</option>
            <option>Bug or Calculation Report</option>
            <option>Advertising &amp; Partnership Inquiry</option>
            <option>Privacy or General Question</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Message
          </label>
          <textarea aria-label="Message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what tool you'd like to see next or describe any issue..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Compose &amp; Send Message
        </button>
      </form>
    </div>
  );
}
