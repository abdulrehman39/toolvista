"use client";

import React, { useMemo, useState } from "react";

const PLATFORMS = [
  { id: "pp_dom", label: "PayPal Standard (3.49% + $0.49)", pct: 3.49, fixed: 0.49 },
  { id: "pp_intl", label: "PayPal International (4.99% + $0.49)", pct: 4.99, fixed: 0.49 },
  { id: "stripe", label: "Stripe Cards (2.9% + $0.30)", pct: 2.9, fixed: 0.3 },
  { id: "upwork", label: "Upwork example (10%)", pct: 10, fixed: 0 },
  { id: "fiverr", label: "Fiverr Seller (20%)", pct: 20, fixed: 0 },
  { id: "custom", label: "Custom Fee Structure", pct: 3.5, fixed: 0.3 },
];

export function PaymentFeeClient() {
  const [platformId, setPlatformId] = useState("pp_intl");
  const [amountInput, setAmountInput] = useState("500");
  const [pctInput, setPctInput] = useState("4.99");
  const [fixedInput, setFixedInput] = useState("0.49");

  const selectPreset = (id: string) => {
    setPlatformId(id);
    const p = PLATFORMS.find((x) => x.id === id);
    if (p && id !== "custom") {
      setPctInput(String(p.pct));
      setFixedInput(String(p.fixed));
    }
  };

  const stats = useMemo(() => {
    const amt = Math.max(0, Number(amountInput) || 0);
    const pct = Math.min(99, Math.max(0, Number(pctInput) || 0));
    const fixed = Math.max(0, Number(fixedInput) || 0);

    // Scenario A: If you invoice `amt`
    const feeWhenInvoiced = amt > 0 ? (amt * pct) / 100 + fixed : 0;
    const netReceived = Math.max(0, amt - feeWhenInvoiced);

    // Scenario B: Reverse — How much to invoice so you receive exact `amt` net
    // Net = Gross * (1 - pct/100) - fixed  =>  Gross = (Net + fixed) / (1 - pct/100)
    const divisor = 1 - pct / 100;
    const mustInvoice = amt > 0 && divisor > 0 ? (amt + fixed) / divisor : 0;
    const feeOnReverse = Math.max(0, mustInvoice - amt);

    return { amt, feeWhenInvoiced, netReceived, mustInvoice, feeOnReverse };
  }, [amountInput, pctInput, fixedInput]);

  const fmt = (n: number) =>
    "$" +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="space-y-6">
      <p className="text-sm">Rates are examples. Check your agreement or <a className="underline" href="https://support.upwork.com/hc/en-us/articles/211062538-Learn-about-the-Freelancer-Service-Fee">Upwork contract fee</a> and edit the fields below.</p>
      <div className="flex flex-wrap gap-1.5">
        {PLATFORMS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(p.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              platformId === p.id
                ? "bg-blue-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="PaymentFeeClient0" className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
            Transaction / Target Amount ($)
          </label>
          <input id="PaymentFeeClient0"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="PaymentFeeClient1" className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
            Percentage Fee (%)
          </label>
          <input id="PaymentFeeClient1"
            type="number"
            inputMode="decimal"
            min={0}
            max={99}
            step="any"
            value={pctInput}
            onChange={(e) => {
              setPlatformId("custom");
              setPctInput(e.target.value);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="PaymentFeeClient2" className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
            Fixed Fee ($)
          </label>
          <input id="PaymentFeeClient2"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={fixedInput}
            onChange={(e) => {
              setPlatformId("custom");
              setFixedInput(e.target.value);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Dual Result Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            If You Charge {fmt(stats.amt)}
          </span>
          <div className="mt-1.5 text-xs text-slate-500">You Receive (Net Payout)</div>
          <div className="mt-0.5 font-mono text-3xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {fmt(stats.netReceived)}
          </div>
          <div className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-500 dark:border-slate-800">
            Platform Fee Deducted:{" "}
            <strong className="font-mono text-rose-600 dark:text-rose-400">
              −{fmt(stats.feeWhenInvoiced)}
            </strong>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-500/25 bg-blue-50/50 p-5 dark:border-blue-500/25 dark:bg-blue-950/20">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            To Receive Exact {fmt(stats.amt)} In Hand
          </span>
          <div className="mt-1.5 text-xs text-slate-500">You Should Invoice Client</div>
          <div className="mt-0.5 font-mono text-3xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
            {fmt(stats.mustInvoice)}
          </div>
          <div className="mt-3 border-t border-blue-500/15 pt-2.5 text-xs text-slate-500">
            Covers Exact Fee:{" "}
            <strong className="font-mono text-slate-800 dark:text-slate-200">
              {fmt(stats.feeOnReverse)}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
