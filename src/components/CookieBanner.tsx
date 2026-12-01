"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("tv_pro_cookie_ok");
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-2xl flex-col items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-lg sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
        We use local storage for UI preferences and standard advertising cookies
        to keep all tools free. See our{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem("tv_pro_cookie_ok", "1");
          setVisible(false);
        }}
        className="shrink-0 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        Accept
      </button>
    </div>
  );
}
