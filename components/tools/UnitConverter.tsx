"use client";

import { useMemo, useState } from "react";

interface Unit {
  id: string;
  label: string;
  toBase: number; // multiply by this to get base units
}

interface Category {
  id: string;
  label: string;
  baseLabel: string;
  units: Unit[];
  convert?: (value: number, from: string, to: string) => number;
}

const CATEGORIES: Category[] = [
  {
    id: "length",
    label: "Length",
    baseLabel: "m",
    units: [
      { id: "mm", label: "Millimetres (mm)", toBase: 0.001 },
      { id: "cm", label: "Centimetres (cm)", toBase: 0.01 },
      { id: "m", label: "Metres (m)", toBase: 1 },
      { id: "km", label: "Kilometres (km)", toBase: 1000 },
      { id: "in", label: "Inches (in)", toBase: 0.0254 },
      { id: "ft", label: "Feet (ft)", toBase: 0.3048 },
      { id: "yd", label: "Yards (yd)", toBase: 0.9144 },
      { id: "mi", label: "Miles (mi)", toBase: 1609.344 },
    ],
  },
  {
    id: "weight",
    label: "Weight",
    baseLabel: "kg",
    units: [
      { id: "mg", label: "Milligrams (mg)", toBase: 0.000001 },
      { id: "g", label: "Grams (g)", toBase: 0.001 },
      { id: "kg", label: "Kilograms (kg)", toBase: 1 },
      { id: "t", label: "Tonnes (t)", toBase: 1000 },
      { id: "oz", label: "Ounces (oz)", toBase: 0.028349523125 },
      { id: "lb", label: "Pounds (lb)", toBase: 0.45359237 },
      { id: "st", label: "Stones (st)", toBase: 6.35029318 },
    ],
  },
  {
    id: "temperature",
    label: "Temperature",
    baseLabel: "°C",
    units: [
      { id: "c", label: "Celsius (°C)", toBase: 1 },
      { id: "f", label: "Fahrenheit (°F)", toBase: 1 },
      { id: "k", label: "Kelvin (K)", toBase: 1 },
    ],
    convert: (value, from, to) => {
      let c: number;
      if (from === "c") c = value;
      else if (from === "f") c = ((value - 32) * 5) / 9;
      else c = value - 273.15;
      if (to === "c") return c;
      if (to === "f") return (c * 9) / 5 + 32;
      return c + 273.15;
    },
  },
  {
    id: "data",
    label: "Data storage",
    baseLabel: "B",
    units: [
      { id: "bit", label: "Bits (bit)", toBase: 0.125 },
      { id: "b", label: "Bytes (B)", toBase: 1 },
      { id: "kb", label: "Kilobytes (KB)", toBase: 1024 },
      { id: "mb", label: "Megabytes (MB)", toBase: 1024 ** 2 },
      { id: "gb", label: "Gigabytes (GB)", toBase: 1024 ** 3 },
      { id: "tb", label: "Terabytes (TB)", toBase: 1024 ** 4 },
    ],
  },
];

function formatResult(v: number): string {
  if (!isFinite(v)) return "—";
  if (v === 0) return "0";
  const abs = Math.abs(v);
  if (abs >= 1e12 || abs < 1e-6) return v.toExponential(6);
  const rounded = Number(v.toPrecision(8));
  return rounded.toLocaleString("en-IN", { maximumFractionDigits: 8 });
}

export default function UnitConverter() {
  const [categoryId, setCategoryId] = useState("length");
  const [fromId, setFromId] = useState("km");
  const [toId, setToId] = useState("mi");
  const [value, setValue] = useState("10");

  const category = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const selectCategory = (id: string) => {
    const cat = CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
    setCategoryId(id);
    setFromId(cat.units[0].id);
    setToId(cat.units[Math.min(3, cat.units.length - 1)].id);
  };

  const swap = () => {
    setFromId(toId);
    setToId(fromId);
  };

  const result = useMemo(() => {
    const n = parseFloat(value);
    if (Number.isNaN(n)) return null;
    if (category.convert) return category.convert(n, fromId, toId);
    const from = category.units.find((u) => u.id === fromId);
    const to = category.units.find((u) => u.id === toId);
    if (!from || !to) return null;
    return (n * from.toBase) / to.toBase;
  }, [value, category, fromId, toId]);

  const fromLabel = category.units.find((u) => u.id === fromId)?.label ?? "";
  const toLabel = category.units.find((u) => u.id === toId)?.label ?? "";

  const selectClass =
    "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Conversion category">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={categoryId === c.id}
            onClick={() => selectCategory(c.id)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              categoryId === c.id
                ? "bg-emerald-600 text-white"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <div>
          <label htmlFor="unit-value" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Value
          </label>
          <input
            id="unit-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="0"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        <button
          type="button"
          onClick={swap}
          aria-label="Swap units"
          className="rounded-xl border border-slate-300 px-4 py-2.5 font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          ⇄
        </button>
        <div className="grid gap-3 sm:grid-cols-1">
          <div>
            <label htmlFor="unit-from" className="mb-1.5 block text-sm font-semibold text-slate-700">
              From
            </label>
            <select id="unit-from" value={fromId} onChange={(e) => setFromId(e.target.value)} className={selectClass}>
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="unit-to" className="mb-1.5 block text-sm font-semibold text-slate-700">
              To
            </label>
            <select id="unit-to" value={toId} onChange={(e) => setToId(e.target.value)} className={selectClass}>
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center">
        <p className="text-sm font-medium text-emerald-700">
          {value || "0"} {fromLabel} =
        </p>
        <p className="mt-1 break-words text-3xl font-extrabold text-emerald-900">
          {result === null ? "—" : formatResult(result)}
        </p>
        <p className="mt-1 text-sm font-medium text-emerald-700">{toLabel}</p>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Conversions use exact international definitions (1 inch = 2.54 cm, 1 lb = 0.45359237
        kg). Data storage uses binary units where 1 KB = 1024 bytes.
      </p>
    </div>
  );
}
