"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const SAMPLES = [
  "The quick brown fox jumps over the lazy dog near the riverbank. Pack my box with five dozen liquor jugs and watch the sunset paint the evening sky in shades of gold and crimson.",
  "Technology has changed the way we work and communicate. Every morning, millions of people open their laptops and join a global conversation that never truly sleeps or pauses.",
  "A journey of a thousand miles begins with a single step. The morning sun rose slowly over the quiet village, and birds sang their cheerful songs from the tall green trees.",
  "Practice makes perfect when learning to type quickly. Keep your fingers on the home row, look at the screen instead of the keyboard, and let steady rhythm guide your hands.",
];

const DURATIONS = [30, 60, 120];

interface TestResult {
  wpm: number;
  accuracy: number;
  correctChars: number;
  typedChars: number;
  duration: number;
}

export default function TypingSpeedTest() {
  const [duration, setDuration] = useState(60);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);
  const timerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const typedRef = useRef("");

  const sample = SAMPLES[sampleIndex % SAMPLES.length];
  const sampleRef = useRef(sample);
  sampleRef.current = sample;

  const finish = (finalTyped: string, secs: number) => {
    const text = sampleRef.current;
    const minutes = secs / 60;
    let correct = 0;
    for (let i = 0; i < finalTyped.length; i++) {
      if (finalTyped[i] === text[i]) correct++;
    }
    setResult({
      wpm: minutes > 0 ? Math.round(correct / 5 / minutes) : 0,
      accuracy: finalTyped.length > 0 ? (correct / finalTyped.length) * 100 : 0,
      correctChars: correct,
      typedChars: finalTyped.length,
      duration: secs,
    });
    setSecondsLeft(null);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const start = () => {
    setResult(null);
    setTyped("");
    typedRef.current = "";
    setSecondsLeft(duration);
    if (timerRef.current) window.clearInterval(timerRef.current);
    const total = duration;
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          if (timerRef.current) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          // Defer: updaters must stay pure.
          window.setTimeout(() => finish(typedRef.current, total), 0);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    inputRef.current?.focus();
  };

  const reset = (newDuration?: number, newSample?: number) => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (newDuration !== undefined) setDuration(newDuration);
    if (newSample !== undefined) setSampleIndex(newSample);
    setTyped("");
    typedRef.current = "";
    setSecondsLeft(null);
    setResult(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const running = secondsLeft !== null;

  const chars = useMemo(
    () =>
      sample.split("").map((ch, i) => {
        let cls = "text-slate-400";
        if (i < typed.length) {
          cls = typed[i] === ch ? "text-emerald-700" : "bg-red-100 text-red-700 rounded";
        }
        return (
          <span key={i} className={cls}>
            {ch}
          </span>
        );
      }),
    [sample, typed]
  );

  const progress = running ? ((duration - secondsLeft) / duration) * 100 : 0;

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="typing-duration" className={labelClass}>
            Duration
          </label>
          <select
            id="typing-duration"
            value={duration}
            onChange={(e) => reset(parseInt(e.target.value, 10))}
            disabled={running}
            className={`${inputClass} w-auto`}
          >
            {DURATIONS.map((d) => (
              <option key={d} value={d}>
                {d} seconds
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => reset(undefined, sampleIndex + 1)}
          disabled={running}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          New text
        </button>
        {!running && (
          <button
            type="button"
            onClick={start}
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            {result ? "Try again" : "Start test"}
          </button>
        )}
        {running && (
          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold tabular-nums text-slate-900" aria-live="polite">
              {secondsLeft}s
            </span>
            <div className="h-2.5 w-40 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
      </div>

      {result ? (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-5 text-center">
              <p className="text-sm font-medium text-emerald-800">Speed</p>
              <p className="mt-1 text-3xl font-extrabold text-emerald-900">
                {result.wpm} <span className="text-base font-semibold">WPM</span>
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Accuracy</p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900">
                {result.accuracy.toFixed(1)}%
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-5 text-center">
              <p className="text-sm font-medium text-slate-600">Characters</p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900">
                {result.correctChars}
                <span className="text-base font-semibold text-slate-500">/{result.typedChars}</span>
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            WPM counts a "word" as 5 correct characters over {result.duration} seconds.
            Accuracy is correct characters divided by total typed characters.
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <div
            aria-hidden="true"
            className="rounded-xl border border-slate-200 bg-slate-50 p-5 font-mono text-lg leading-8"
          >
            {chars}
          </div>
          <label htmlFor="typing-input" className={`${labelClass} mt-4`}>
            Type the text above here — the timer starts when you press Start
          </label>
          <textarea
            id="typing-input"
            ref={inputRef}
            rows={4}
            value={typed}
            disabled={!running}
            onChange={(e) => {
              const v = e.target.value.slice(0, sampleRef.current.length);
              typedRef.current = v;
              setTyped(v);
            }}
            placeholder={running ? "Type here…" : "Press Start test, then type here…"}
            className={`${inputClass} font-mono text-lg leading-8 disabled:bg-slate-50`}
          />
          <p className="mt-3 text-sm text-slate-500">
            Type exactly what you see, including punctuation. Mistyped characters are
            highlighted in the sample text as you go.
          </p>
        </div>
      )}
    </div>
  );
}
