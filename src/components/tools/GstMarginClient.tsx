"use client";

import React, { useMemo, useState } from "react";

const TAX_PRESETS = [5, 10, 12, 15, 17, 18, 20, 28];

export function GstMarginClient() {
  const [tab, setTab] = useState<"tax" | "margin">("tax");
  const [amountInput, setAmountInput] = useState("10000");
  const [taxRateInput, setTaxRateInput] = useState("18");
  const [taxMode, setTaxMode] = useState<"exclusive" | "inclusive">("exclusive");

  const [costInput, setCostInput] = useState("1200");
  const [sellingInput, setSellingInput] = useState("1800");

  const amount = Math.max(0, Number(amountInput) || 0);
  const taxRate = Math.max(0, Number(taxRateInput) || 0);
  const cost = Math.max(0, Number(costInput) || 0);
  const sellingPrice = Math.max(0, Number(sellingInput) || 0);

  const taxStats = useMemo(() => {
    if (taxMode === "exclusive") {
      const taxAmount = (amount * taxRate) / 100;
      const grossAmount = amount + taxAmount;
      return { netAmount: amount, taxAmount, grossAmount };
    } else {
      const netAmount = amount / (1 + taxRate / 100);
      const taxAmount = amount - netAmount;
      return { netAmount, taxAmount, grossAmount: amount };
    }
  }, [amount, taxRate, taxMode]);

  const marginStats = useMemo(() => {
    const profit = sellingPrice - cost;
    const grossMargin = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
    const markup = cost > 0 ? (profit / cost) * 100 : 0;
    return { profit, grossMargin, markup };
  }, [cost, sellingPrice]);

  const fmt = (n: number) =>
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
        <button
          type="button"
          onClick={() => setTab("tax")}
          className={`rounded-md px-4 py-1.5 text-xs font-medium transition ${
            tab === "tax"
              ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
              : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          GST / VAT / Sales Tax
        </button>
        <button
          type="button"
          onClick={() => setTab("margin")}
          className={`rounded-md px-4 py-1.5 text-xs font-medium transition ${
            tab === "margin"
              ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
              : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          Profit Margin &amp; Markup
        </button>
      </div>

      {tab === "tax" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTaxMode("exclusive")}
                className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                  taxMode === "exclusive"
                    ? "border-blue-600 bg-blue-600 text-white "
                    : "border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                }`}
              >
                Add Tax (Exclusive)
              </button>
              <button
                type="button"
                onClick={() => setTaxMode("inclusive")}
                className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                  taxMode === "inclusive"
                    ? "border-blue-600 bg-blue-600 text-white "
                    : "border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                }`}
              >
                Remove Tax (Inclusive)
              </button>
            </div>

            <div>
              <label htmlFor="GstMarginClient0" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {taxMode === "exclusive"
                  ? "Net Price (Before Tax)"
                  : "Gross Total (Tax Included)"}
              </label>
              <input id="GstMarginClient0"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="GstMarginClient1" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Tax Rate (%)
                </label>
                <input id="GstMarginClient1"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  value={taxRateInput}
                  onChange={(e) => setTaxRateInput(e.target.value)}
                  className="w-20 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-right font-mono text-xs font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TAX_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTaxRateInput(String(preset))}
                    className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition ${
                      taxRate === preset
                        ? "bg-blue-600 text-white hover:bg-blue-700 "
                        : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                    }`}
                  >
                    {preset}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Net Pre-Tax Amount
              </div>
              <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                {fmt(taxStats.netAmount)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Tax ({taxRate}%)
                </div>
                <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {fmt(taxStats.taxAmount)}
                </div>
                <div className="mt-1 text-[11px] text-zinc-400">
                  Half split: {fmt(taxStats.taxAmount / 2)}
                </div>
              </div>

              <div className="rounded-lg bg-blue-600 p-4 text-white hover:bg-blue-700 ">
                <div className="text-[11px] font-medium uppercase tracking-wider opacity-70">
                  Gross Invoice Total
                </div>
                <div className="mt-1 font-mono text-lg font-semibold tabular-nums">
                  {fmt(taxStats.grossAmount)}
                </div>
                <div className="mt-1 text-[11px] opacity-70">
                  Incl. {taxRate}% tax
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label htmlFor="GstMarginClient2" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Cost Price
              </label>
              <input id="GstMarginClient2"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={costInput}
                onChange={(e) => setCostInput(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>

            <div>
              <label htmlFor="GstMarginClient3" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Selling Price
              </label>
              <input id="GstMarginClient3"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={sellingInput}
                onChange={(e) => setSellingInput(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Net Profit / Loss
              </div>
              <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                {fmt(marginStats.profit)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-blue-600 p-4 text-white hover:bg-blue-700 ">
                <div className="text-[11px] font-medium uppercase tracking-wider opacity-70">
                  Gross Margin
                </div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums">
                  {marginStats.grossMargin.toFixed(2)}%
                </div>
              </div>

              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Markup
                </div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {marginStats.markup.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
