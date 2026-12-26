"use client";

import React, { useMemo, useState } from "react";

export function CompoundInterestClient() {
  const [currency, setCurrency] = useState("$");
  const [initialInput, setInitialInput] = useState("5000");
  const [monthlyInput, setMonthlyInput] = useState("300");
  const [rateInput, setRateInput] = useState("10");
  const [yearsInput, setYearsInput] = useState("10");
  const [compoundFreq, setCompoundFreq] = useState<12 | 4 | 1>(12);

  const stats = useMemo(() => {
    const P = Math.max(0, Number(initialInput) || 0);
    const PMT = Math.max(0, Number(monthlyInput) || 0);
    const annualRate = Math.max(0, Number(rateInput) || 0) / 100;
    const years = Math.min(50, Math.max(1, Math.round(Number(yearsInput) || 1)));

    let balance = P;
    let totalContributed = P;
    const rows: {
      year: number;
      contributed: number;
      interest: number;
      total: number;
    }[] = [];

    for (let y = 1; y <= years; y++) {
      for (let m = 1; m <= 12; m++) {
        balance += PMT;
        totalContributed += PMT;
        if (compoundFreq === 12) {
          balance *= 1 + annualRate / 12;
        } else if (compoundFreq === 4 && m % 3 === 0) {
          balance *= 1 + annualRate / 4;
        } else if (compoundFreq === 1 && m === 12) {
          balance *= 1 + annualRate;
        }
      }
      rows.push({
        year: y,
        contributed: totalContributed,
        interest: Math.max(0, balance - totalContributed),
        total: balance,
      });
    }

    const totalInterest = Math.max(0, balance - totalContributed);
    return {
      finalBalance: balance,
      totalContributed,
      totalInterest,
      rows,
    };
  }, [initialInput, monthlyInput, rateInput, yearsInput, compoundFreq]);

  const fmt = (n: number) =>
    currency + Math.round(n).toLocaleString("en-US");

  const maxTotal = Math.max(1, stats.finalBalance);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="CompoundInterestClient0" className="mb-1 block text-xs font-medium text-slate-500">
                Currency
              </label>
              <select id="CompoundInterestClient0"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                {["$", "£", "€", "Rs ", "₹", "AED "].map((c) => (
                  <option key={c} value={c}>
                    {c.trim()}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="CompoundInterestClient1" className="mb-1 block text-xs font-medium text-slate-500">
                Compounding
              </label>
              <select id="CompoundInterestClient1"
                value={compoundFreq}
                onChange={(e) =>
                  setCompoundFreq(Number(e.target.value) as 12 | 4 | 1)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value={12}>Monthly (12×/yr)</option>
                <option value={4}>Quarterly (4×/yr)</option>
                <option value={1}>Annually (1×/yr)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="CompoundInterestClient2" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Initial Deposit
              </label>
              <input id="CompoundInterestClient2"
                type="number"
                inputMode="decimal"
                min={0}
                value={initialInput}
                onChange={(e) => setInitialInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="CompoundInterestClient3" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Monthly SIP / Deposit
              </label>
              <input id="CompoundInterestClient3"
                type="number"
                inputMode="decimal"
                min={0}
                value={monthlyInput}
                onChange={(e) => setMonthlyInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="CompoundInterestClient4" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Expected Annual Return (%)
              </label>
              <input id="CompoundInterestClient4"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                value={rateInput}
                onChange={(e) => setRateInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="CompoundInterestClient5" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Investment Horizon (Years)
              </label>
              <input id="CompoundInterestClient5"
                type="number"
                inputMode="numeric"
                min={1}
                max={50}
                value={yearsInput}
                onChange={(e) => setYearsInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Summary + Stacked Growth Bars */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Projected Future Value
            </span>
            <div className="mt-1 font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {fmt(stats.finalBalance)}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <span className="text-slate-400">Total Invested</span>
                <div className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {fmt(stats.totalContributed)}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
                <span className="text-emerald-700 dark:text-emerald-400">
                  Compound Returns
                </span>
                <div className="mt-0.5 font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                  +{fmt(stats.totalInterest)}
                </div>
              </div>
            </div>
          </div>

          {/* Mini Stacked Growth Chart */}
          <div className="mt-5">
            <div className="flex h-28 items-end gap-1 pt-2">
              {stats.rows.slice(-20).map((r) => {
                const cH = (r.contributed / maxTotal) * 100;
                const iH = (r.interest / maxTotal) * 100;
                return (
                  <div
                    key={r.year}
                    title={`Year ${r.year}: ${fmt(r.total)}`}
                    className="flex h-full flex-1 flex-col justify-end overflow-hidden rounded-t"
                  >
                    <div
                      style={{ height: `${iH}%` }}
                      className="w-full bg-emerald-500"
                    />
                    <div
                      style={{ height: `${cH}%` }}
                      className="w-full bg-blue-600"
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-blue-600" /> Principal
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-emerald-500" /> Compound Gains
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
