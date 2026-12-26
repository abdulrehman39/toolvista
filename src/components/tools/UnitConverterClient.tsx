"use client";

import React, { useMemo, useState } from "react";

type GroupKey = "length" | "weight" | "temp" | "data" | "area" | "speed";

interface UnitDef {
  id: string;
  label: string;
  toBase: (v: number) => number;
  fromBase: (b: number) => number;
}

const UNIT_GROUPS: Record<GroupKey, { label: string; units: UnitDef[] }> = {
  length: {
    label: "Length",
    units: [
      { id: "m", label: "Meters (m)", toBase: (v) => v, fromBase: (b) => b },
      { id: "km", label: "Kilometers (km)", toBase: (v) => v * 1000, fromBase: (b) => b / 1000 },
      { id: "cm", label: "Centimeters (cm)", toBase: (v) => v / 100, fromBase: (b) => b * 100 },
      { id: "mm", label: "Millimeters (mm)", toBase: (v) => v / 1000, fromBase: (b) => b * 1000 },
      { id: "in", label: "Inches (in)", toBase: (v) => v * 0.0254, fromBase: (b) => b / 0.0254 },
      { id: "ft", label: "Feet (ft)", toBase: (v) => v * 0.3048, fromBase: (b) => b / 0.3048 },
      { id: "yd", label: "Yards (yd)", toBase: (v) => v * 0.9144, fromBase: (b) => b / 0.9144 },
      { id: "mi", label: "Miles (mi)", toBase: (v) => v * 1609.344, fromBase: (b) => b / 1609.344 },
    ],
  },
  weight: {
    label: "Weight",
    units: [
      { id: "kg", label: "Kilograms (kg)", toBase: (v) => v, fromBase: (b) => b },
      { id: "g", label: "Grams (g)", toBase: (v) => v / 1000, fromBase: (b) => b * 1000 },
      { id: "mg", label: "Milligrams (mg)", toBase: (v) => v / 1e6, fromBase: (b) => b * 1e6 },
      { id: "lb", label: "Pounds (lb)", toBase: (v) => v * 0.45359237, fromBase: (b) => b / 0.45359237 },
      { id: "oz", label: "Ounces (oz)", toBase: (v) => v * 0.02834952, fromBase: (b) => b / 0.02834952 },
      { id: "t", label: "Metric Tons (t)", toBase: (v) => v * 1000, fromBase: (b) => b / 1000 },
    ],
  },
  temp: {
    label: "Temperature",
    units: [
      { id: "c", label: "Celsius (°C)", toBase: (v) => v, fromBase: (b) => b },
      {
        id: "f",
        label: "Fahrenheit (°F)",
        toBase: (v) => ((v - 32) * 5) / 9,
        fromBase: (b) => (b * 9) / 5 + 32,
      },
      {
        id: "k",
        label: "Kelvin (K)",
        toBase: (v) => v - 273.15,
        fromBase: (b) => b + 273.15,
      },
    ],
  },
  data: {
    label: "Data Storage",
    units: [
      { id: "b", label: "Bytes (B)", toBase: (v) => v, fromBase: (b) => b },
      { id: "kb", label: "Kilobytes (KB)", toBase: (v) => v * 1024, fromBase: (b) => b / 1024 },
      { id: "mb", label: "Megabytes (MB)", toBase: (v) => v * 1048576, fromBase: (b) => b / 1048576 },
      { id: "gb", label: "Gigabytes (GB)", toBase: (v) => v * 1073741824, fromBase: (b) => b / 1073741824 },
      { id: "tb", label: "Terabytes (TB)", toBase: (v) => v * 1099511627776, fromBase: (b) => b / 1099511627776 },
    ],
  },
  area: {
    label: "Area",
    units: [
      { id: "sqm", label: "Square Meters (m²)", toBase: (v) => v, fromBase: (b) => b },
      { id: "sqft", label: "Square Feet (ft²)", toBase: (v) => v * 0.09290304, fromBase: (b) => b / 0.09290304 },
      { id: "sqyd", label: "Square Yards (yd²)", toBase: (v) => v * 0.83612736, fromBase: (b) => b / 0.83612736 },
      { id: "acre", label: "Acres", toBase: (v) => v * 4046.85642, fromBase: (b) => b / 4046.85642 },
      { id: "ha", label: "Hectares (ha)", toBase: (v) => v * 10000, fromBase: (b) => b / 10000 },
      { id: "marla", label: "Marla (272.25 ft²)", toBase: (v) => v * 25.29285, fromBase: (b) => b / 25.29285 },
      { id: "kanal", label: "Kanal (20 Marla)", toBase: (v) => v * 505.857, fromBase: (b) => b / 505.857 },
    ],
  },
  speed: {
    label: "Speed",
    units: [
      { id: "kmh", label: "km / hour", toBase: (v) => v / 3.6, fromBase: (b) => b * 3.6 },
      { id: "mph", label: "miles / hour", toBase: (v) => v * 0.44704, fromBase: (b) => b / 0.44704 },
      { id: "ms", label: "meters / sec", toBase: (v) => v, fromBase: (b) => b },
      { id: "kn", label: "Knots", toBase: (v) => v * 0.514444, fromBase: (b) => b / 0.514444 },
    ],
  },
};

function formatSmart(n: number) {
  if (!isFinite(n)) return "—";
  if (Math.abs(n) === 0) return "0";
  if (Math.abs(n) >= 1e7 || Math.abs(n) < 1e-4) return n.toExponential(4);
  return Number(n.toFixed(6)).toLocaleString("en-US", {
    maximumFractionDigits: 6,
  });
}

export function UnitConverterClient() {
  const [group, setGroup] = useState<GroupKey>("length");
  const [fromUnit, setFromUnit] = useState("m");
  const [valInput, setValInput] = useState("100");

  const currentUnits = UNIT_GROUPS[group].units;
  const activeFrom =
    currentUnits.find((u) => u.id === fromUnit) || currentUnits[0];

  const rows = useMemo(() => {
    const num = Number(valInput);
    if (valInput.trim() === "" || isNaN(num)) return [];
    const base = activeFrom.toBase(num);
    return currentUnits.map((u) => ({
      id: u.id,
      label: u.label,
      value: formatSmart(u.fromBase(base)),
    }));
  }, [valInput, activeFrom, currentUnits]);

  return (
    <div className="space-y-6">
      {/* Category Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(UNIT_GROUPS) as GroupKey[]).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => {
              setGroup(g);
              setFromUnit(UNIT_GROUPS[g].units[0].id);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              group === g
                ? "bg-blue-600 text-white hover:bg-blue-700 "
                : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {UNIT_GROUPS[g].label}
          </button>
        ))}
      </div>

      {/* Input Row */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="UnitConverterClient0" className="mb-1.5 block text-xs font-medium text-zinc-500">
            Input Value
          </label>
          <input id="UnitConverterClient0"
            type="number"
            inputMode="decimal"
            step="any"
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div>
          <label htmlFor="UnitConverterClient1" className="mb-1.5 block text-xs font-medium text-zinc-500">
            Source Unit
          </label>
          <select id="UnitConverterClient1"
            value={activeFrom.id}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          >
            {currentUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* All Equivalent Units Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => navigator.clipboard.writeText(r.value)}
            title="Click to copy value"
            className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
              r.id === activeFrom.id
                ? "border-blue-600 bg-blue-600 text-white "
                : "border-zinc-200 bg-zinc-50/70 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60"
            }`}
          >
            <span
              className={`text-xs ${
                r.id === activeFrom.id
                  ? "opacity-80"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {r.label}
            </span>
            <span className="font-mono text-sm font-semibold tabular-nums">
              {r.value}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
