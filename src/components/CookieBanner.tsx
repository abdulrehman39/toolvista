"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { SITE_CONFIG } from "@/config/site";

const key = "tv_analytics_choice_v2";
export function CookieBanner() {
  const [visible, show] = useState(false);
  const [allowed, allow] = useState(false);
  const { gaMeasurementId, gtmId } = SITE_CONFIG.analytics;
  useEffect(() => {
    let value = null;
    try { value = localStorage.getItem(key); } catch {}
    allow(value === "yes");
    show(value !== "yes" && value !== "no");
    const open = () => show(true);
    window.addEventListener("tv-settings", open);
    return () => window.removeEventListener("tv-settings", open);
  }, []);
  function choose(next: boolean) {
    try { localStorage.setItem(key, next ? "yes" : "no"); } catch {}
    show(false);
    if (allowed && !next) window.location.reload();
    allow(next);
  }
  return <>
    {allowed && <>
      <Script id="tv-analytics">{`window.dataLayer=window.dataLayer||[];
        function gtag(){dataLayer.push(arguments);}
        gtag('js',new Date());gtag('config','${gaMeasurementId}');
        dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});`}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} />
      {gtmId && <Script src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`} />}
    </>}
    {visible && <aside aria-label="Analytics preferences" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-xl border bg-white p-4 text-sm text-slate-900 shadow-xl">
      We store your tool preferences on this device. May we use Google Analytics and Tag Manager to measure usage? You can change this in the footer. <Link href="/privacy-policy" className="underline">Privacy policy</Link>
      <div className="mt-3 flex flex-wrap gap-3">
        <button className="rounded-lg border p-2" onClick={()=>choose(false)}>Decline</button>
        <button className="rounded-lg border p-2" onClick={()=>choose(true)}>Allow analytics</button>
      </div>
    </aside>}
  </>;
}
