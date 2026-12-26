"use client";

import React, { useMemo, useState } from "react";

const CURRENCIES = [
  {
    symbol: "Rs ",
    label: "PKR (Rs)",
    maxSlider: 20000000,
    step: 25000,
    defaultLoan: 500000,
  },
  {
    symbol: "₹",
    label: "INR (₹)",
    maxSlider: 10000000,
    step: 25000,
    defaultLoan: 500000,
  },
  {
    symbol: "$",
    label: "USD ($)",
    maxSlider: 500000,
    step: 1000,
    defaultLoan: 25000,
  },
  {
    symbol: "£",
    label: "GBP (£)",
    maxSlider: 500000,
    step: 1000,
    defaultLoan: 25000,
  },
  {
    symbol: "€",
    label: "EUR (€)",
    maxSlider: 500000,
    step: 1000,
    defaultLoan: 25000,
  },
  {
    symbol: "AED ",
    label: "AED",
    maxSlider: 2000000,
    step: 5000,
    defaultLoan: 100000,
  },
];

export function EmiCalculatorClient() {
  const [currency, setCurrency] = useState("Rs ");
  const [interestType, setInterestType] = useState<"reducing" | "flat">(
    "reducing",
  );
  const [principalInput, setPrincipalInput] = useState("500000");
  const [rateInput, setRateInput] = useState("14.5");
  const [tenureInput, setTenureInput] = useState("5");
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");

  const activeCurrency =
    CURRENCIES.find((c) => c.symbol === currency) || CURRENCIES[0];

  const principal = Math.max(0, Number(principalInput) || 0);
  const annualRate = Math.max(0, Number(rateInput) || 0);
  const maxTenure = tenureUnit === "years" ? 40 : 480;
  const tenureValue = Math.min(
    maxTenure,
    Math.max(1, Number(tenureInput) || 1),
  );

  const stats = useMemo(() => {
    const P = principal;
    const months =
      tenureUnit === "years"
        ? Math.max(1, Math.round(tenureValue * 12))
        : Math.max(1, Math.round(tenureValue));
    const yearsExact = months / 12;

    if (P <= 0) {
      return {
        P: 0,
        months,
        emi: 0,
        totalPayment: 0,
        totalInterest: 0,
        principalPct: 100,
        interestPct: 0,
        schedule: [],
      };
    }

    let emi = 0;
    let totalPayment = 0;
    let totalInterest = 0;

    const schedule: {
      year: number;
      principalPaid: number;
      interestPaid: number;
      endingBalance: number;
    }[] = [];

    if (interestType === "flat") {
      // Flat Rate Formula: Interest = P * (AnnualRate / 100) * Years
      totalInterest = P * (annualRate / 100) * yearsExact;
      totalPayment = P + totalInterest;
      emi = totalPayment / months;

      const monthlyPrin = P / months;
      const monthlyInt = totalInterest / months;
      let balance = P;
      const totalYears = Math.ceil(months / 12);

      for (let y = 1; y <= totalYears; y++) {
        const mStart = (y - 1) * 12 + 1;
        const mEnd = Math.min(y * 12, months);
        const count = mEnd - mStart + 1;
        const yPrin =
          mEnd === months ? balance : Math.min(balance, monthlyPrin * count);
        const yInt = monthlyInt * count;
        balance = Math.max(0, balance - yPrin);
        schedule.push({
          year: y,
          principalPaid: yPrin,
          interestPaid: yInt,
          endingBalance: balance,
        });
      }
    } else {
      // Standard Reducing-Balance Bank Formula
      const r = annualRate / 12 / 100;
      if (r === 0) {
        emi = P / months;
        totalPayment = P;
        totalInterest = 0;
      } else {
        // Stable for small positive interest rates.
        emi = (P * r) / -Math.expm1(-months * Math.log1p(r));
        totalPayment = emi * months;
        totalInterest = Math.max(0, totalPayment - P);
      }

      let balance = P;
      const totalYears = Math.ceil(months / 12);
      for (let y = 1; y <= totalYears; y++) {
        let yPrin = 0;
        let yInt = 0;
        const mStart = (y - 1) * 12 + 1;
        const mEnd = Math.min(y * 12, months);
        for (let m = mStart; m <= mEnd; m++) {
          const mInt = balance * r;
          const mPrin = m === months ? balance : Math.min(balance, emi - mInt);
          yInt += mInt;
          yPrin += mPrin;
          balance = Math.max(0, balance - mPrin);
        }
        schedule.push({
          year: y,
          principalPaid: yPrin,
          interestPaid: yInt,
          endingBalance: balance,
        });
      }
    }

    const principalPct = totalPayment > 0 ? (P / totalPayment) * 100 : 100;
    const interestPct = Math.max(0, 100 - principalPct);

    return {
      P,
      months,
      emi,
      totalPayment,
      totalInterest,
      principalPct,
      interestPct,
      schedule,
    };
  }, [principal, annualRate, tenureValue, tenureUnit, interestType]);

  const fmtWhole = (n: number) =>
    currency + Math.round(n).toLocaleString("en-US");

  const fmtExact = (n: number) =>
    currency +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Crisp Donut Stroke Math (no round linecap so small 1-3% slices are clearly visible)
  const circumference = 2 * Math.PI * 50;
  const principalDash = (stats.principalPct / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Top Row: Interest Method Switcher + Currency */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-center dark:border-zinc-800">
        <div>
          <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            Interest Method
          </span>
          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setInterestType("reducing")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                interestType === "reducing"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              Reducing Balance (Bank Loan)
            </button>
            <button
              type="button"
              onClick={() => setInterestType("flat")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                interestType === "flat"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              Flat Rate (Installment / Leasing)
            </button>
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            Currency
          </span>
          <div className="flex flex-wrap gap-1">
            {CURRENCIES.map((c) => (
              <button
                key={c.symbol}
                type="button"
                onClick={() => setCurrency(c.symbol)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                  currency === c.symbol
                    ? "bg-blue-600 text-white hover:bg-blue-700 "
                    : "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-7">
          {/* Loan Principal */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="mb-3 flex items-center justify-between gap-3">
              <label
                htmlFor="emi-principal"
                className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Loan Amount
              </label>
              <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 focus-within:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-zinc-400">
                <span className="text-xs text-zinc-400">{currency.trim()}</span>
                <input
                  id="emi-principal"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={principalInput}
                  onChange={(e) => setPrincipalInput(e.target.value)}
                  className="w-28 bg-transparent text-right font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:text-zinc-100"
                />
              </div>
            </div>
            <input
              aria-label="Loan amount"
              type="range"
              min={activeCurrency.step}
              max={activeCurrency.maxSlider}
              step={activeCurrency.step}
              value={Math.min(activeCurrency.maxSlider, Math.max(0, principal))}
              onChange={(e) => setPrincipalInput(e.target.value)}
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {(currency === "Rs " || currency === "₹"
                ? [
                    { label: "5L", val: 500000 },
                    { label: "10L", val: 1000000 },
                    { label: "25L", val: 2500000 },
                    { label: "50L", val: 5000000 },
                    { label: "1Cr", val: 10000000 },
                  ]
                : [
                    { label: "10K", val: 10000 },
                    { label: "25K", val: 25000 },
                    { label: "50K", val: 50000 },
                    { label: "100K", val: 100000 },
                    { label: "250K", val: 250000 },
                  ]
              ).map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setPrincipalInput(String(p.val))}
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-medium transition ${
                    principal === p.val
                      ? "bg-blue-600 text-white hover:bg-blue-700 "
                      : "border border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Annual Rate */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="mb-3 flex items-center justify-between gap-3">
              <label
                htmlFor="emi-rate"
                className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Interest Rate (% per annum)
              </label>
              <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 focus-within:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-zinc-400">
                <input
                  id="emi-rate"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  value={rateInput}
                  onChange={(e) =>
                    setRateInput(+e.target.value > 100 ? "100" : e.target.value)
                  }
                  className="w-16 bg-transparent text-right font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:text-zinc-100"
                />
                <span className="text-xs text-zinc-400">%</span>
              </div>
            </div>
            <input
              aria-label="Interest rate"
              type="range"
              min={0}
              max={100}
              step={0.25}
              value={Math.min(35, Math.max(0, annualRate))}
              onChange={(e) => setRateInput(e.target.value)}
            />
          </div>

          {/* Tenure */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="emi-tenure"
                className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Loan Tenure
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="emi-tenure"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={tenureUnit === "years" ? 40 : 480}
                  value={tenureInput}
                  onChange={(e) =>
                    setTenureInput(
                      +e.target.value > maxTenure
                        ? String(maxTenure)
                        : e.target.value,
                    )
                  }
                  className="w-16 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-center font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none focus:border-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-400"
                />
                <div className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                  <button
                    type="button"
                    onClick={() => {
                      if (tenureUnit === "months") {
                        setTenureInput(
                          String(Math.max(1, Math.round(tenureValue / 12))),
                        );
                        setTenureUnit("years");
                      }
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                      tenureUnit === "years"
                        ? "bg-blue-600 text-white hover:bg-blue-700 "
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    Years
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (tenureUnit === "years") {
                        setTenureInput(String(Math.round(tenureValue * 12)));
                        setTenureUnit("months");
                      }
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                      tenureUnit === "months"
                        ? "bg-blue-600 text-white hover:bg-blue-700 "
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    Months
                  </button>
                </div>
              </div>
            </div>
            <input
              aria-label="Loan tenure"
              type="range"
              min={1}
              max={maxTenure}
              step={1}
              value={Math.min(maxTenure, tenureValue)}
              onChange={(e) => setTenureInput(e.target.value)}
            />
          </div>
        </div>

        {/* Summary Card */}
        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950/70">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Monthly EMI
              </span>
              <span className="rounded border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                {interestType === "reducing" ? "Reducing Balance" : "Flat Rate"}
              </span>
            </div>
            <div className="mt-1.5 font-mono text-3xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
              {fmtWhole(stats.emi)}
            </div>
            <p className="mt-1 font-mono text-[11px] tabular-nums text-zinc-500">
              Exact: {fmtExact(stats.emi)} × {stats.months} mo
            </p>
          </div>

          {/* Executive Two-Tone Donut */}
          <div className="my-6 flex items-center gap-5">
            <div className="relative h-28 w-28 shrink-0">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="14"
                  className="text-amber-500"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="14"
                  strokeDasharray={`${principalDash} ${circumference}`}
                  className="text-blue-600 transition-all duration-300 dark:text-blue-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {stats.principalPct.toFixed(1)}%
                </span>
                <span className="text-[10px] text-slate-400">Principal</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-sm bg-blue-600 dark:bg-blue-500" />
                <div>
                  <div className="text-slate-500">
                    Principal ({stats.principalPct.toFixed(1)}%)
                  </div>
                  <div className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {fmtWhole(stats.P)}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-sm bg-amber-500" />
                <div>
                  <div className="text-slate-500">
                    Total Interest ({stats.interestPct.toFixed(1)}%)
                  </div>
                  <div className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {fmtExact(stats.totalInterest)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-200 pt-4 text-xs dark:border-zinc-800">
            <span className="text-zinc-500">Total Payable</span>
            <span className="font-mono text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {fmtExact(stats.totalPayment)}
            </span>
          </div>
        </div>
      </div>

      {/* Amortization Schedule */}
      <details className="group rounded-xl border border-zinc-200 bg-zinc-50/40 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium text-zinc-900 dark:text-zinc-100">
          <span>Annual Repayment Schedule ({stats.schedule.length} Years)</span>
          <span className="text-zinc-500 group-open:hidden">Show table</span>
          <span className="hidden text-zinc-500 group-open:inline">Hide</span>
        </summary>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
                <th className="py-2 font-medium">Year</th>
                <th className="py-2 font-medium">Principal Paid</th>
                <th className="py-2 font-medium">Interest Paid</th>
                <th className="py-2 text-right font-medium">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/70 font-mono tabular-nums dark:divide-zinc-800/70">
              {stats.schedule.map((row) => (
                <tr key={row.year}>
                  <td className="py-2 font-sans text-zinc-900 dark:text-zinc-100">
                    Year {row.year}
                  </td>
                  <td className="py-2 text-zinc-700 dark:text-zinc-300">
                    {fmtWhole(row.principalPaid)}
                  </td>
                  <td className="py-2 text-zinc-500">
                    {fmtWhole(row.interestPaid)}
                  </td>
                  <td className="py-2 text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {fmtWhole(row.endingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
