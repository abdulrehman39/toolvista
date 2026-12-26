"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check, Monitor, Smartphone, Share2, RotateCcw } from "lucide-react";

function estimatePixelWidth(text: string, basePxPerChar: number): number {
  let width = 0;
  for (const ch of text) {
    if ("MW@#%&QGO".includes(ch)) width += basePxPerChar * 1.35;
    else if ("il1|.,:;!'` ".includes(ch)) width += basePxPerChar * 0.52;
    else if (ch >= "A" && ch <= "Z") width += basePxPerChar * 1.15;
    else width += basePxPerChar;
  }
  return Math.round(width);
}

export function SeoSerpPreviewClient() {
  const [siteName, setSiteName] = useState("ToolVista");
  const [url, setUrl] = useState("https://toolvista.app/tools/invoice-generator");
  const [title, setTitle] = useState(
    "Free PDF Invoice Generator Online — Instant A4 Download | ToolVista"
  );
  const [description, setDescription] = useState(
    "Create professional, watermark-free A4 PDF invoices in seconds. Add your logo, itemized billing, discounts, and GST/VAT tax 100% locally in your browser."
  );
  const [ogImage, setOgImage] = useState("https://toolvista.app/og-image.png");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const titleChars = title.length;
    const titlePx = estimatePixelWidth(title, 9.2);
    const descChars = description.length;
    const descPx = estimatePixelWidth(description, 5.8);

    const maxTitlePx = 580;
    const maxDescPx = device === "desktop" ? 920 : 680;

    return {
      titleChars,
      titlePx,
      maxTitlePx,
      titleOk: titlePx >= 260 && titlePx <= maxTitlePx,
      titleOver: titlePx > maxTitlePx,
      descChars,
      descPx,
      maxDescPx,
      descOk: descPx >= 400 && descPx <= maxDescPx,
      descOver: descPx > maxDescPx,
    };
  }, [title, description, device]);

  const parsedBreadcrumb = useMemo(() => {
    try {
      const u = new URL(url.startsWith("http") ? url : `https://${url}`);
      const segments = u.pathname.split("/").filter(Boolean);
      return {
        origin: u.origin,
        domain: u.hostname,
        crumb:
          segments.length > 0
            ? `${u.origin} › ${segments.join(" › ")}`
            : u.origin,
      };
    } catch {
      return {
        origin: "https://example.com",
        domain: "example.com",
        crumb: url || "https://example.com",
      };
    }
  }, [url]);

  const truncatedTitle = useMemo(() => {
    if (metrics.titlePx <= metrics.maxTitlePx) return title;
    const maxLen = Math.max(25, Math.floor((title.length * metrics.maxTitlePx) / metrics.titlePx) - 2);
    return title.slice(0, maxLen).trimEnd() + "...";
  }, [title, metrics.titlePx, metrics.maxTitlePx]);

  const truncatedDesc = useMemo(() => {
    if (metrics.descPx <= metrics.maxDescPx) return description;
    const maxLen = Math.max(
      60,
      Math.floor((description.length * metrics.maxDescPx) / metrics.descPx) - 3
    );
    return description.slice(0, maxLen).trimEnd() + "...";
  }, [description, metrics.descPx, metrics.maxDescPx]);

  const metaHtml = useMemo(() => {
    const esc = (s: string) =>
      s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return [
      `<!-- Primary SEO Meta Tags -->`,
      `<title>${esc(title)}</title>`,
      `<meta name="title" content="${esc(title)}" />`,
      `<meta name="description" content="${esc(description)}" />`,
      `<link rel="canonical" href="${esc(url)}" />`,
      ``,
      `<!-- Open Graph / Facebook / LinkedIn / WhatsApp -->`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(siteName)}" />`,
      `<meta property="og:url" content="${esc(url)}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:image" content="${esc(ogImage)}" />`,
      ``,
      `<!-- X (Twitter) Card -->`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:url" content="${esc(url)}" />`,
      `<meta name="twitter:title" content="${esc(title)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    ].join("\n");
  }, [siteName, url, title, description, ogImage]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(metaHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    setSiteName("ToolVista");
    setUrl("https://toolvista.app/tools/invoice-generator");
    setTitle("Free PDF Invoice Generator Online — Instant A4 Download | ToolVista");
    setDescription(
      "Create professional, watermark-free A4 PDF invoices in seconds. Add your logo, itemized billing, discounts, and GST/VAT tax 100% locally in your browser."
    );
    setOgImage("https://toolvista.app/og-image.png");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="SeoSerpPreviewClient0" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Site / Brand Name
              </label>
              <input id="SeoSerpPreviewClient0"
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="ToolVista"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="SeoSerpPreviewClient1" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Canonical Page URL
              </label>
              <input id="SeoSerpPreviewClient1"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/page"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          {/* SEO Title */}
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                SEO Meta Title
              </label>
              <span
                className={`font-mono font-semibold ${
                  metrics.titleOver
                    ? "text-rose-600 dark:text-rose-400"
                    : metrics.titleOk
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400"
                }`}
              >
                {metrics.titleChars} chars • ~{metrics.titlePx} / {metrics.maxTitlePx}px
              </span>
            </div>
            <input aria-label="Page title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter target SEO title..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full transition-all ${
                  metrics.titleOver
                    ? "bg-rose-500"
                    : metrics.titleOk
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                }`}
                style={{
                  width: `${Math.min(100, (metrics.titlePx / metrics.maxTitlePx) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Meta Description */}
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Meta Description
              </label>
              <span
                className={`font-mono font-semibold ${
                  metrics.descOver
                    ? "text-rose-600 dark:text-rose-400"
                    : metrics.descOk
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400"
                }`}
              >
                {metrics.descChars} chars • ~{metrics.descPx} / {metrics.maxDescPx}px
              </span>
            </div>
            <textarea aria-label="Meta description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write compelling search snippet copy..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full transition-all ${
                  metrics.descOver
                    ? "bg-rose-500"
                    : metrics.descOk
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                }`}
                style={{
                  width: `${Math.min(100, (metrics.descPx / metrics.maxDescPx) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* OG Image URL */}
          <div>
            <label htmlFor="SeoSerpPreviewClient2" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Open Graph / Social Image URL (1200×630 recommended)
            </label>
            <input id="SeoSerpPreviewClient2"
              type="url"
              value={ogImage}
              onChange={(e) => setOgImage(e.target.value)}
              placeholder="https://example.com/og-image.png"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied Meta HTML!" : "Copy Full Meta + OG HTML"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample
            </button>
          </div>
        </div>

        {/* Right Live Previews */}
        <div className="space-y-4 lg:col-span-6">
          {/* Google SERP Simulator */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-3 flex flex-wrap items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Google Search Result Preview
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setDevice("desktop")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    device === "desktop"
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <Monitor className="h-3 w-3" />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setDevice("mobile")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    device === "mobile"
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <Smartphone className="h-3 w-3" />
                  Mobile
                </button>
              </div>
            </div>

            <div
              className={`rounded-lg border border-slate-100 bg-white p-4 dark:border-slate-900 dark:bg-[#10141d] ${
                device === "mobile" ? "max-w-[380px]" : "w-full"
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {(siteName.trim()[0] || "T").toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                    {siteName || parsedBreadcrumb.domain}
                  </div>
                  <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {parsedBreadcrumb.crumb}
                  </div>
                </div>
              </div>

              <div className="cursor-pointer text-[19px] font-normal leading-snug text-[#1a0dab] hover:underline dark:text-[#8ab4f8]">
                {truncatedTitle || "Untitled Page"}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[#4d5156] dark:text-[#bdc1c6]">
                {truncatedDesc || "Add a meta description to preview how Google summarizes your page."}
              </p>
            </div>
          </div>

          {/* Social OpenGraph / X Card Preview */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Share2 className="h-3.5 w-3.5 text-blue-600" />
              Open Graph / X / WhatsApp Link Card
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-6 text-center">
                <div>
                  <span className="inline-block rounded-full bg-blue-600/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                    1200 × 630 OG IMAGE
                  </span>
                  <p className="mt-1.5 line-clamp-2 text-sm font-bold text-white">
                    {siteName || parsedBreadcrumb.domain}
                  </p>
                </div>
              </div>
              <div className="p-3">
                <div className="text-[11px] uppercase tracking-wide text-slate-500">
                  {parsedBreadcrumb.domain}
                </div>
                <div className="mt-0.5 line-clamp-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {title || "Untitled Page"}
                </div>
                <div className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {description}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Generated HTML Code Output */}
      <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 text-slate-100">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-slate-400">
            &lt;head&gt; SEO &amp; Open Graph Snippet
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
          >
            {copied ? "Copied" : "Copy Snippet"}
          </button>
        </div>
        <pre className="max-h-56 overflow-auto font-mono text-[11px] leading-relaxed text-blue-200">
          {metaHtml}
        </pre>
      </div>
    </div>
  );
}
