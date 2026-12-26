import React from "react";
import Link from "next/link";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, TOOLS, type ToolMeta } from "@/config/site";
import { CATEGORY_ACCENTS } from "@/config/palette";
import { AdSlot } from "@/components/AdSlot";
import { ToolIcon } from "@/components/ToolIcon";
import { ToolClientTracker } from "@/components/ToolClientTracker";

export interface FAQItem {
  question: string;
  answer: string;
}

interface ToolLayoutProps {
  tool: ToolMeta;
  children: React.ReactNode;
  guideTitle: string;
  guideParagraphs: string[];
  stepsTitle?: string;
  steps?: string[];
  formulaBox?: {
    title: string;
    expression: string;
    caption: string;
  };
  faqs: FAQItem[];
}

export function ToolLayout({
  tool,
  children,
  guideTitle,
  guideParagraphs,
  stepsTitle = "How it works",
  steps,
  formulaBox,
  faqs,
}: ToolLayoutProps) {
  const categoryPeers = TOOLS.filter((t) => t.category === tool.category);
  const sameCategoryOthers = categoryPeers.filter((t) => t.slug !== tool.slug);
  const others = TOOLS.filter(
    (t) => t.category !== tool.category && t.slug !== tool.slug
  );
  const relatedTools = [...sameCategoryOthers, ...others].slice(0, 3);
  const accent = CATEGORY_ACCENTS[tool.category];

  const toolUrl = `${SITE_CONFIG.domain}/tools/${tool.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_CONFIG.name,
            item: SITE_CONFIG.domain,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: tool.categoryLabel,
            item: `${SITE_CONFIG.domain}/?cat=${tool.category}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: tool.name,
            item: toolUrl,
          },
        ],
      },
      {
        "@type": "WebApplication",
        name: `${tool.name} — ${SITE_CONFIG.name}`,
        alternateName: tool.keywords,
        keywords: tool.keywords.join(", "),
        description: tool.description,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript. Works in all modern browsers.",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        url: toolUrl,
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.domain,
        },
      },
      ...(steps && steps.length > 0
        ? [
            {
              "@type": "HowTo",
              name: `How to use ${tool.name}`,
              step: steps.map((s, idx) => ({
                "@type": "HowToStep",
                position: idx + 1,
                text: s,
              })),
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="animate-fade-up mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
      >
        <Link
          href="/"
          className="transition hover:text-blue-600 dark:hover:text-blue-400"
        >
          Directory
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <Link
          href={`/?cat=${tool.category}`}
          className={`transition hover:underline ${accent.label}`}
        >
          {tool.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          {tool.shortName}
        </span>
      </nav>

      {/* Header + Share/Pin Actions */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3.5">
          <div
            className={`mt-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border sm:flex ${accent.iconBox}`}
          >
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {tool.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {tool.description}
            </p>
          </div>
        </div>
        <ToolClientTracker slug={tool.slug} toolName={tool.shortName} />
      </div>

      {/* Category Sibling Switcher Strip */}
      {categoryPeers.length > 1 && (
        <div className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1">
          {categoryPeers.map((peer) => {
            const active = peer.slug === tool.slug;
            return (
              <Link
                key={peer.slug}
                href={`/tools/${peer.slug}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <ToolIcon name={peer.iconName} className="h-3.5 w-3.5" />
                {peer.shortName}
              </Link>
            );
          })}
        </div>
      )}

      {/* Top Ad Unit */}
      <AdSlot
        slotKey="headerLeaderboard"
        label={`Top Banner Unit — ${tool.categoryLabel}`}
      />

      {/* Main Tool Workspace */}
      <section data-tool={tool.slug} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/55">
        {children}
      </section>

      {/* Mid Ad Unit */}
      <AdSlot
        slotKey="inContentRectangle"
        format="rectangle"
        label="In-Content Display Unit"
      />

      {/* Documentation & FAQs */}
      <article className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/40">
        <h2 className="font-display text-lg font-semibold tracking-tight text-slate-900 sm:text-xl dark:text-white">
          {guideTitle}
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
          {guideParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {formulaBox && (
          <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-50/50 p-4 dark:border-blue-500/20 dark:bg-blue-950/20">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {formulaBox.title}
            </div>
            <div className="mt-1.5 font-mono text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
              {formulaBox.expression}
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {formulaBox.caption}
            </p>
          </div>
        )}

        {steps && steps.length > 0 && (
          <div className="mt-8">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {stepsTitle}
            </h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-slate-400"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-600 font-mono text-[11px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="mb-4 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Frequently Asked Questions
          </h3>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-slate-900 dark:text-slate-100">
                  <span>{faq.question}</span>
                  <span className="font-mono text-blue-600 transition-transform group-open:rotate-45 dark:text-blue-400">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </article>

      {/* Related Tools */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Explore Next
          </h2>
          <Link
            href="/"
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            View all {TOOLS.length} tools &rarr;
          </Link>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-3">
          {relatedTools.map((rel) => {
            const relAccent = CATEGORY_ACCENTS[rel.category];
            return (
              <div
                key={rel.slug}
                className="group relative rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-500/40"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${relAccent.iconBox} ${relAccent.iconBoxHover}`}
                  >
                    <ToolIcon name={rel.iconName} className="h-4 w-4" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                  <Link
                    href={`/tools/${rel.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {rel.name}
                  </Link>
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                  {rel.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <AdSlot slotKey="footerBanner" label="Footer Display Unit" />
    </div>
  );
}
