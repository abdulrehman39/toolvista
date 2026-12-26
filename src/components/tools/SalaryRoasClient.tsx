"use client";

import React, { useMemo, useState } from "react";

export function SalaryRoasClient() {
  const [tab, setTab] = useState<"salary" | "roas">("salary");

  // Salary state
  const [payAmount, setPayAmount] = useState("35");
  const [payBasis, setPayBasis] = useState<"hourly" | "monthly" | "annual">("hourly");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  // ROAS state
  const [adSpend, setAdSpend] = useState("1500");
  const [adRevenue, setAdRevenue] = useState("5400");
  const [cogsPct, setCogsPct] = useState("40");

  const salaryBreakdown = useMemo(() => {
    const val = Math.max(0, Number(payAmount) || 0);
    const hpw = Math.max(1, Number(hoursPerWeek) || 40);
    const wpy = Math.max(1, Number(weeksPerYear) || 52);
    const totalHoursYear = hpw * wpy;

    let annual = 0;
    if (payBasis === "hourly") annual = val * totalHoursYear;
    else if (payBasis === "monthly") annual = val * 12;
    else annual = val;

    return {
      hourly: annual / totalHoursYear,
      daily: annual / (wpy * 5),
      weekly: annual / wpy,
      biweekly: annual / (wpy / 2),
      monthly: annual / 12,
      annual,
    };
  }, [payAmount, payBasis, hoursPerWeek, weeksPerYear]);

  const roasStats = useMemo(() => {
    const spend = Math.max(0, Number(adSpend) || 0);
    const rev = Math.max(0, Number(adRevenue) || 0);
    const cogsRate = Math.min(99, Math.max(0, Number(cogsPct) || 0));
    const marginRate = (100 - cogsRate) / 100;

    const currentRoas = spend > 0 ? rev / spend : 0;
    const breakEvenRoas = marginRate > 0 ? 1 / marginRate : 0;
    const grossProfitBeforeAds = rev * marginRate;
    const netProfitAfterAds = grossProfitBeforeAds - spend;

    return {
      currentRoas,
      breakEvenRoas,
      netProfitAfterAds,
      profitable: netProfitAfterAds >= 0,
    };
  }, [adSpend, adRevenue, cogsPct]);

  const fmtUsd = (n: number) =>
    "$" +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-950">
        <button
          type="button"
          onClick={() => setTab("salary")}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            tab === "salary"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          Salary ↔ Hourly Converter
        </button>
        <button
          type="button"
          onClick={() => setTab("roas")}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            tab === "roas"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          Ad ROAS &amp; Break-Even Calculator
        </button>
      </div>

      {tab === "salary" ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label htmlFor="SalaryRoasClient0" className="mb-1 block text-xs font-medium text-slate-500">
                Pay Amount ($)
              </label>
              <input id="SalaryRoasClient0"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="SalaryRoasClient1" className="mb-1 block text-xs font-medium text-slate-500">
                Pay Frequency
              </label>
              <select id="SalaryRoasClient1"
                value={payBasis}
                onChange={(e) =>
                  setPayBasis(e.target.value as "hourly" | "monthly" | "annual")
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="hourly">Per Hour</option>
                <option value="monthly">Per Month</option>
                <option value="annual">Per Year</option>
              </select>
            </div>
            <div>
              <label htmlFor="SalaryRoasClient2" className="mb-1 block text-xs font-medium text-slate-500">
                Hours / Week
              </label>
              <input id="SalaryRoasClient2"
                type="number"
                min={1}
                max={100}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="SalaryRoasClient3" className="mb-1 block text-xs font-medium text-slate-500">
                Weeks / Year
              </label>
              <input id="SalaryRoasClient3"
                type="number"
                min={1}
                max={52}
                value={weeksPerYear}
                onChange={(e) => setWeeksPerYear(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Hourly", val: salaryBreakdown.hourly },
              { label: "Daily (8h)", val: salaryBreakdown.daily },
              { label: "Weekly", val: salaryBreakdown.weekly },
              { label: "Bi-Weekly", val: salaryBreakdown.biweekly },
              { label: "Monthly", val: salaryBreakdown.monthly },
              { label: "Annual", val: salaryBreakdown.annual },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="text-[11px] text-slate-400">{item.label}</div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                  {fmtUsd(item.val)}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label htmlFor="SalaryRoasClient4" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Total Ad Spend ($)
              </label>
              <input id="SalaryRoasClient4"
                type="number"
                min={0}
                step="any"
                value={adSpend}
                onChange={(e) => setAdSpend(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="SalaryRoasClient5" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Ad-Attributed Revenue ($)
              </label>
              <input id="SalaryRoasClient5"
                type="number"
                min={0}
                step="any"
                value={adRevenue}
                onChange={(e) => setAdRevenue(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="SalaryRoasClient6" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Product COGS + Fulfillment Cost (% of Selling Price)
              </label>
              <input id="SalaryRoasClient6"
                type="number"
                min={0}
                max={99}
                step="any"
                value={cogsPct}
                onChange={(e) => setCogsPct(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-blue-600 p-4 text-white">
                <div className="text-[11px] uppercase opacity-80">
                  Actual ROAS
                </div>
                <div className="mt-1 font-mono text-2xl font-bold">
                  {roasStats.currentRoas.toFixed(2)}×
                </div>
                <div className="text-[11px] opacity-80">
                  {(roasStats.currentRoas * 100).toFixed(0)}% Return
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[11px] uppercase text-slate-400">
                  Break-Even ROAS
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {roasStats.breakEvenRoas.toFixed(2)}×
                </div>
                <div className="text-[11px] text-slate-400">
                  Minimum to not lose money
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-[11px] uppercase text-slate-400">
                Net Profit / Loss After COGS &amp; Ad Spend
              </div>
              <div
                className={`mt-1 font-mono text-2xl font-bold ${
                  roasStats.profitable
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {fmtUsd(roasStats.netProfitAfterAds)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
