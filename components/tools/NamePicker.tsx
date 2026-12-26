"use client";

import { useMemo, useRef, useState } from "react";
import { pickRandom, shuffled } from "@/lib/random-tools";

export default function NamePicker() {
  const [text, setText] = useState("Aarav\nPriya\nRohan\nSneha\nKaran\nAnanya");
  const [winner, setWinner] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [removeWinner, setRemoveWinner] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const timerRef = useRef<number | null>(null);

  const names = useMemo(
    () => text.split("\n").map((s) => s.trim()).filter(Boolean),
    [text]
  );

  const pick = () => {
    if (names.length === 0 || spinning) return;
    setSpinning(true);
    setWinner(null);
    let ticks = 0;
    const totalTicks = 18;
    timerRef.current = window.setInterval(() => {
      ticks++;
      setHighlight(pickRandom(names));
      if (ticks >= totalTicks) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        const chosen = pickRandom(names);
        setHighlight(null);
        setWinner(chosen);
        setSpinning(false);
        if (chosen) {
          setHistory((h) => [chosen, ...h].slice(0, 20));
          if (removeWinner) {
            const remaining = [...names];
            remaining.splice(remaining.indexOf(chosen), 1);
            setText(remaining.join("\n"));
          }
        }
      }
    }, 90);
  };

  const shuffleList = () => {
    setText(shuffled(names).join("\n"));
    setWinner(null);
  };

  return (
    <div>
      <label htmlFor="picker-names" className="mb-1.5 block text-sm font-semibold text-slate-700">
        Names — one per line ({names.length} entered)
      </label>
      <textarea id="picker-names" value={text} onChange={(e) => setText(e.target.value)}
        rows={8} placeholder={"One name per line…"}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200" />

      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
        <input type="checkbox" checked={removeWinner}
          onChange={(e) => setRemoveWinner(e.target.checked)} className="h-4 w-4 accent-emerald-600" />
        Remove winner after each pick (no repeat winners)
      </label>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={pick} disabled={names.length === 0 || spinning}
          className="rounded-xl bg-emerald-600 px-8 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40">
          {spinning ? "Picking…" : "🎲 Pick a random name"}
        </button>
        <button type="button" onClick={shuffleList} disabled={names.length < 2 || spinning}
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40">
          Shuffle list
        </button>
      </div>

      {(highlight || winner) && (
        <div className={`mt-6 rounded-xl p-6 text-center ${winner ? "bg-emerald-50" : "bg-slate-100"}`}
          aria-live="polite">
          <p className="text-sm font-medium text-slate-500">{winner ? "Winner" : "Picking…"}</p>
          <p className={`mt-1 break-words text-4xl font-extrabold ${winner ? "text-emerald-900" : "text-slate-600"}`}>
            {winner ?? highlight}
          </p>
        </div>
      )}

      {history.length > 0 && (
        <p className="mt-4 text-sm text-slate-500">
          Previous picks: {history.join(" · ")}
        </p>
      )}

      <p className="mt-6 text-sm text-slate-500">
        The pick uses cryptographic randomness, so every name has an equal chance — fair
        for classroom questions, giveaway winners, team selection and who pays for chai.
        Names never leave your browser.
      </p>
    </div>
  );
}
