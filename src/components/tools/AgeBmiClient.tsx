"use client";

import React, { useMemo, useState } from "react";

function parseIsoYmd(iso: string) {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const [y, m, d] = parts;
  return { y, m, d, utcMs: Date.UTC(y, m - 1, d) };
}

export function AgeBmiClient() {
  React.useEffect(() => {
    const now = new Date();
    const date = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
    setAsOfDate(date);
  }, []);
  const [dob, setDob] = useState("2000-01-15");
  const [asOfDate, setAsOfDate] = useState("");

  const [bmiUnit, setBmiUnit] = useState<"metric" | "imperial">("metric");
  const [heightCmInput, setHeightCmInput] = useState("172");
  const [weightKgInput, setWeightKgInput] = useState("68");
  const [heightFtInput, setHeightFtInput] = useState("5");
  const [heightInInput, setHeightInInput] = useState("8");
  const [weightLbsInput, setWeightLbsInput] = useState("154");

  const ageStats = useMemo(() => {
    const s = parseIsoYmd(dob);
    const e = parseIsoYmd(asOfDate);
    if (!s || !e || s.utcMs > e.utcMs) return null;

    let years = e.y - s.y;
    let months = e.m - s.m;
    let days = 0;

    if (e.d >= s.d) {
      days = e.d - s.d;
    } else {
      months--;
      // Days in month immediately preceding end month (UTC-safe)
      const prevMonthTotalDays = new Date(Date.UTC(e.y, e.m - 1, 0)).getUTCDate();
      // Clamp birth day to prevMonthTotalDays so e.g. Jan 31 -> Mar 1 = 1m 1d (never negative)
      const clampedStartDay = Math.min(s.d, prevMonthTotalDays);
      days = prevMonthTotalDays - clampedStartDay + e.d;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.round((e.utcMs - s.utcMs) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;

    // Next Birthday Countdown (UTC-safe, handles Feb 29 -> Feb 28/Mar 1 cleanly)
    const daysInBdayMonthThisYear = new Date(Date.UTC(e.y, s.m, 0)).getUTCDate();
    let nextBdayUtc = Date.UTC(
      e.y,
      s.m - 1,
      Math.min(s.d, daysInBdayMonthThisYear)
    );
    if (nextBdayUtc < e.utcMs) {
      const daysInBdayMonthNextYear = new Date(
        Date.UTC(e.y + 1, s.m, 0)
      ).getUTCDate();
      nextBdayUtc = Date.UTC(
        e.y + 1,
        s.m - 1,
        Math.min(s.d, daysInBdayMonthNextYear)
      );
    }
    const daysToBirthday = Math.round((nextBdayUtc - e.utcMs) / 86400000);

    return {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalHours,
      daysToBirthday,
    };
  }, [dob, asOfDate]);

  const bmiStats = useMemo(() => {
    let bmi = 0;
    let heightMeters = 0;

    if (bmiUnit === "metric") {
      const hCm = Math.max(50, Number(heightCmInput) || 170);
      const wKg = Math.max(1, Number(weightKgInput) || 0);
      heightMeters = hCm / 100;
      bmi = wKg / (heightMeters * heightMeters);
    } else {
      const ft = Math.max(1, Number(heightFtInput) || 5);
      const inches = Math.max(0, Number(heightInInput) || 0);
      const lbs = Math.max(1, Number(weightLbsInput) || 0);
      const totalInches = Math.max(20, ft * 12 + inches);
      heightMeters = totalInches * 0.0254;
      // Exact metric conversion via 0.45359237 kg/lb & 0.0254 m/in (more accurate than 703 rounding)
      const kg = lbs * 0.45359237;
      bmi = kg / (heightMeters * heightMeters);
    }

    let category = "Normal (18.5 – 24.9)";
    if (bmi < 18.5) category = "Underweight (< 18.5)";
    else if (bmi >= 25 && bmi < 30) category = "Overweight (25.0 – 29.9)";
    else if (bmi >= 30) category = "Obesity (≥ 30.0)";

    const minHealthyKg = (18.5 * heightMeters * heightMeters).toFixed(1);
    const maxHealthyKg = (24.9 * heightMeters * heightMeters).toFixed(1);
    const markerPct = Math.min(100, Math.max(0, ((bmi - 14) / 26) * 100));

    return { bmi, category, minHealthyKg, maxHealthyKg, markerPct };
  }, [
    bmiUnit,
    heightCmInput,
    weightKgInput,
    heightFtInput,
    heightInInput,
    weightLbsInput,
  ]);

  return (
    <div className="space-y-10">
      {/* Chronological Age */}
      <div>
        <h2 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Chronological Age
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label htmlFor="AgeBmiClient0" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Date of Birth
              </label>
              <input id="AgeBmiClient0"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm text-zinc-900 outline-none focus:border-blue-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
            <div>
              <label htmlFor="AgeBmiClient1" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Target Date
              </label>
              <input id="AgeBmiClient1"
                type="date"
                value={asOfDate}
                onChange={(e) => setAsOfDate(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm text-zinc-900 outline-none focus:border-blue-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
            {!ageStats ? (
              <p className="text-xs text-zinc-500">
                Date of birth must precede target date.
              </p>
            ) : (
              <>
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Exact Age
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {ageStats.years}y {ageStats.months}m {ageStats.days}d
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
                  <div className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="text-[11px] text-zinc-400">Weeks</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      {ageStats.totalWeeks.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="text-[11px] text-zinc-400">Days</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      {ageStats.totalDays.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="text-[11px] text-zinc-400">Hours</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      {ageStats.totalHours.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="text-[11px] text-zinc-400">Birthday</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      {ageStats.daysToBirthday === 0
                        ? "Today"
                        : `${ageStats.daysToBirthday}d`}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      {/* BMI Section */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Body Mass Index (BMI)
          </h2>
          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setBmiUnit("metric")}
              className={`rounded-md px-3 py-1 text-xs font-medium ${
                bmiUnit === "metric"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              Metric (cm / kg)
            </button>
            <button
              type="button"
              onClick={() => setBmiUnit("imperial")}
              className={`rounded-md px-3 py-1 text-xs font-medium ${
                bmiUnit === "imperial"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              Imperial (ft / lbs)
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {bmiUnit === "metric" ? (
            <div className="space-y-4">
              <div>
                <label htmlFor="AgeBmiClient2" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Height (cm)
                </label>
                <input id="AgeBmiClient2"
                  type="number"
                  inputMode="decimal"
                  min={50}
                  max={260}
                  value={heightCmInput}
                  onChange={(e) => setHeightCmInput(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="AgeBmiClient3" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Weight (kg)
                </label>
                <input id="AgeBmiClient3"
                  type="number"
                  inputMode="decimal"
                  min={10}
                  max={350}
                  step="any"
                  value={weightKgInput}
                  onChange={(e) => setWeightKgInput(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="AgeBmiClient4" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Feet
                  </label>
                  <input id="AgeBmiClient4"
                    type="number"
                    inputMode="numeric"
                    min={2}
                    max={8}
                    value={heightFtInput}
                    onChange={(e) => setHeightFtInput(e.target.value)}
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label htmlFor="AgeBmiClient5" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Inches
                  </label>
                  <input id="AgeBmiClient5"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={11}
                    value={heightInInput}
                    onChange={(e) => setHeightInInput(e.target.value)}
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="AgeBmiClient6" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Weight (lbs)
                </label>
                <input id="AgeBmiClient6"
                  type="number"
                  inputMode="decimal"
                  min={30}
                  max={700}
                  step="any"
                  value={weightLbsInput}
                  onChange={(e) => setWeightLbsInput(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>
            </div>
          )}

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  BMI Score
                </div>
                <div className="mt-1 font-mono text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {bmiStats.bmi.toFixed(1)}
                </div>
              </div>
              <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                {bmiStats.category}
              </span>
            </div>

            <div className="mt-6">
              <div className="relative h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  style={{ left: `${bmiStats.markerPct}%` }}
                  className="absolute -top-1.5 h-5 w-2 -translate-x-1/2 rounded-full bg-zinc-900 dark:bg-zinc-100"
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
              Healthy weight range:{" "}
              <strong className="font-mono text-zinc-900 dark:text-zinc-100">
                {bmiStats.minHealthyKg} kg – {bmiStats.maxHealthyKg} kg
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
