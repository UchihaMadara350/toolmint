"use client";

import { useMemo, useState } from "react";
import { mifflinStJeor, tdee, calorieTargets, ACTIVITY_LEVELS, type Sex } from "@/lib/bmr";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function BmrTdeeCalculator() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [age, setAge] = useState("30");
  const [sex, setSex] = useState<Sex>("male");
  const [activityId, setActivityId] = useState("moderate");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    const level = ACTIVITY_LEVELS.find((l) => l.id === activityId);
    if (!(w > 0) || !(h > 0) || !(a > 0) || !level || !isFinite(w + h + a)) return null;
    const bmr = mifflinStJeor(w, h, a, sex);
    const tdeeValue = tdee(bmr, level.multiplier);
    return { bmr, tdee: tdeeValue, targets: calorieTargets(tdeeValue), level };
  }, [weight, height, age, sex, activityId]);

  const kcal = (v: number) => `${Math.round(v).toLocaleString("en-IN")} kcal`;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="bmr-weight" className={labelClass}>
            Weight (kg)
          </label>
          <input
            id="bmr-weight"
            type="number"
            min="0"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="bmr-height" className={labelClass}>
            Height (cm)
          </label>
          <input
            id="bmr-height"
            type="number"
            min="0"
            step="0.1"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="bmr-age" className={labelClass}>
            Age (years)
          </label>
          <input
            id="bmr-age"
            type="number"
            min="1"
            max="120"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <span className={labelClass} id="bmr-sex-label">Sex</span>
          <div role="radiogroup" aria-labelledby="bmr-sex-label" className="flex rounded-xl border border-slate-300 p-1">
            {(["male", "female"] as Sex[]).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={sex === s}
                onClick={() => setSex(s)}
                className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold capitalize transition ${
                  sex === s ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bmr-activity" className={labelClass}>
            Activity level
          </label>
          <select
            id="bmr-activity"
            value={activityId}
            onChange={(e) => setActivityId(e.target.value)}
            className={inputClass}
          >
            {ACTIVITY_LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} — {l.description}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result ? (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">BMR (at rest)</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">{kcal(result.bmr)}</p>
              <p className="mt-1 text-xs text-emerald-700">Mifflin-St Jeor equation</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">TDEE (daily burn)</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">{kcal(result.tdee)}</p>
              <p className="mt-1 text-xs text-emerald-700">{result.level.label} × {result.level.multiplier}</p>
            </div>
          </div>

          <h3 className="mt-8 text-lg font-bold text-slate-900">Daily calorie targets</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
              <p className="text-sm font-semibold text-slate-600">Lose weight</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">{kcal(result.targets.lose)}</p>
              <p className="mt-1 text-xs text-slate-500">~500 kcal deficit per day</p>
            </div>
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-5 text-center">
              <p className="text-sm font-semibold text-slate-600">Maintain weight</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">{kcal(result.targets.maintain)}</p>
              <p className="mt-1 text-xs text-slate-500">Eat at your TDEE</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
              <p className="text-sm font-semibold text-slate-600">Gain weight</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">{kcal(result.targets.gain)}</p>
              <p className="mt-1 text-xs text-slate-500">~300 kcal surplus per day</p>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            BMR is what your body burns at complete rest; TDEE adds your activity on top.
            These are estimates from population equations, not medical advice — talk to a
            doctor or dietitian before starting a diet plan.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-center text-slate-500">
          Enter valid weight, height and age to see your BMR and TDEE.
        </p>
      )}
    </div>
  );
}
