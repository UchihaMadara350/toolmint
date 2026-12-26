"use client";

import { useMemo, useState } from "react";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

interface Category {
  label: string;
  range: string;
  color: string;
  advice: string;
}

function categorize(bmi: number): Category {
  if (bmi < 18.5)
    return {
      label: "Underweight",
      range: "Below 18.5",
      color: "bg-sky-500",
      advice: "You may be underweight. Consider a balanced diet — talk to a doctor or nutritionist.",
    };
  if (bmi < 25)
    return {
      label: "Normal weight",
      range: "18.5 – 24.9",
      color: "bg-emerald-500",
      advice: "Your BMI is in the healthy range. Keep up regular activity and balanced eating.",
    };
  if (bmi < 30)
    return {
      label: "Overweight",
      range: "25 – 29.9",
      color: "bg-amber-500",
      advice: "You are slightly above the healthy range. Small, steady lifestyle changes help.",
    };
  return {
    label: "Obese",
    range: "30 and above",
    color: "bg-red-500",
    advice: "Your BMI is in the obese range. Consider consulting a doctor for personalised guidance.",
  };
}

export default function BmiCalculator() {
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("65");

  const result = useMemo(() => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!(h > 0) || !(w > 0)) return null;
    const bmi = w / (h * h);
    return { bmi, category: categorize(bmi) };
  }, [height, weight]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bmi-height" className={labelClass}>
            Height (cm)
          </label>
          <input
            id="bmi-height"
            type="number"
            min="0"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="bmi-weight" className={labelClass}>
            Weight (kg)
          </label>
          <input
            id="bmi-weight"
            type="number"
            min="0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {result ? (
        <div className="mt-8 text-center">
          <p className="text-sm font-medium text-slate-500">Your BMI</p>
          <p className="mt-1 text-5xl font-extrabold text-slate-900">
            {result.bmi.toFixed(1)}
          </p>
          <span
            className={`mt-3 inline-block rounded-full px-4 py-1.5 text-sm font-bold text-white ${result.category.color}`}
          >
            {result.category.label} ({result.category.range})
          </span>

          <div className="mx-auto mt-6 max-w-md">
            <div className="flex h-3 overflow-hidden rounded-full" aria-hidden="true">
              <div className="bg-sky-500" style={{ width: "24%" }} />
              <div className="bg-emerald-500" style={{ width: "24%" }} />
              <div className="bg-amber-500" style={{ width: "22%" }} />
              <div className="bg-red-500" style={{ width: "30%" }} />
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>&lt;18.5</span>
              <span>18.5–24.9</span>
              <span>25–29.9</span>
              <span>30+</span>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-slate-600">
            {result.category.advice}
          </p>
          <p className="mx-auto mt-4 max-w-md text-xs text-slate-400">
            BMI = weight (kg) ÷ height (m)². It is a screening measure, not a diagnosis —
            athletes, pregnant women and older adults should consult a doctor rather than
            rely on BMI alone.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter your height and weight to calculate your BMI.
        </p>
      )}
    </div>
  );
}
