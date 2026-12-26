"use client";

import { useEffect, useRef, useState } from "react";
import { formatStopwatch } from "@/lib/random-tools";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";
const primaryBtn =
  "rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700";
const ghostBtn =
  "rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40";

function beep() {
  try {
    const AC = window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    [880, 880, 1320].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  } catch {
    /* audio unavailable — the display still shows 00:00 */
  }
}

export default function StopwatchTimer() {
  const [mode, setMode] = useState<"stopwatch" | "timer">("stopwatch");

  // Stopwatch
  const [elapsed, setElapsed] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const swStartRef = useRef(0);
  const swBaseRef = useRef(0);

  // Countdown timer
  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("0");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerDone, setTimerDone] = useState(false);
  const timerEndRef = useRef(0);

  useEffect(() => {
    if (!swRunning) return;
    const id = window.setInterval(() => {
      setElapsed(swBaseRef.current + (Date.now() - swStartRef.current));
    }, 31);
    return () => window.clearInterval(id);
  }, [swRunning]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      const left = Math.max(0, timerEndRef.current - Date.now());
      setRemaining(left);
      if (left <= 0) {
        setTimerRunning(false);
        setTimerDone(true);
        beep();
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const toggleStopwatch = () => {
    if (swRunning) {
      swBaseRef.current = elapsed;
      setSwRunning(false);
    } else {
      swStartRef.current = Date.now();
      setSwRunning(true);
    }
  };

  const resetStopwatch = () => {
    setSwRunning(false);
    swBaseRef.current = 0;
    setElapsed(0);
    setLaps([]);
  };

  const timerTotalMs = () =>
    Math.max(0, (parseInt(minutes, 10) || 0) * 60 + (parseInt(seconds, 10) || 0)) * 1000;

  const toggleTimer = () => {
    if (timerRunning) {
      setTimerRunning(false);
      return;
    }
    const startFrom = remaining !== null && remaining > 0 && !timerDone ? remaining : timerTotalMs();
    if (startFrom <= 0) return;
    setTimerDone(false);
    setRemaining(startFrom);
    timerEndRef.current = Date.now() + startFrom;
    setTimerRunning(true);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setTimerDone(false);
    setRemaining(null);
  };

  const shownTimer = remaining !== null ? remaining : timerTotalMs();

  return (
    <div>
      <div className="flex gap-2" role="tablist" aria-label="Stopwatch or timer">
        {[
          { v: "stopwatch" as const, label: "Stopwatch" },
          { v: "timer" as const, label: "Countdown timer" },
        ].map((o) => (
          <button key={o.v} type="button" role="tab" aria-selected={mode === o.v}
            onClick={() => setMode(o.v)}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
              mode === o.v
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}>
            {o.label}
          </button>
        ))}
      </div>

      {mode === "stopwatch" ? (
        <div className="mt-8 text-center">
          <p className="text-6xl font-extrabold tabular-nums text-slate-900 sm:text-7xl" aria-live="off">
            {formatStopwatch(elapsed)}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={toggleStopwatch} className={primaryBtn}>
              {swRunning ? "Pause" : elapsed > 0 ? "Resume" : "Start"}
            </button>
            <button type="button" disabled={elapsed === 0}
              onClick={() => setLaps((l) => [elapsed, ...l])} className={ghostBtn}>
              Lap
            </button>
            <button type="button" disabled={elapsed === 0 && !swRunning}
              onClick={resetStopwatch} className={ghostBtn}>
              Reset
            </button>
          </div>
          {laps.length > 0 && (
            <ol className="mx-auto mt-6 max-w-sm space-y-1.5 text-left">
              {laps.map((lap, i) => {
                const prev = laps[i + 1] ?? 0;
                return (
                  <li key={laps.length - i}
                    className="flex justify-between rounded-lg bg-slate-100 px-4 py-2 text-sm tabular-nums text-slate-700">
                    <span>Lap {laps.length - i}</span>
                    <span>+{formatStopwatch(lap - prev)}</span>
                    <span className="font-semibold text-slate-900">{formatStopwatch(lap)}</span>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      ) : (
        <div className="mt-8">
          <div className="mx-auto grid max-w-sm grid-cols-2 gap-4">
            <div>
              <label htmlFor="timer-min" className={labelClass}>Minutes</label>
              <input id="timer-min" type="number" min="0" max="999" value={minutes}
                disabled={timerRunning}
                onChange={(e) => { setMinutes(e.target.value); resetTimer(); }} className={inputClass} />
            </div>
            <div>
              <label htmlFor="timer-sec" className={labelClass}>Seconds</label>
              <input id="timer-sec" type="number" min="0" max="59" value={seconds}
                disabled={timerRunning}
                onChange={(e) => { setSeconds(e.target.value); resetTimer(); }} className={inputClass} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {[1, 5, 10, 25].map((m) => (
              <button key={m} type="button" disabled={timerRunning}
                onClick={() => { setMinutes(String(m)); setSeconds("0"); resetTimer(); }}
                className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40">
                {m} min
              </button>
            ))}
          </div>
          <p className={`mt-6 text-center text-6xl font-extrabold tabular-nums sm:text-7xl ${
            timerDone ? "text-emerald-600" : "text-slate-900"
          }`}>
            {formatStopwatch(shownTimer).slice(0, -3)}
          </p>
          {timerDone && (
            <p className="mt-2 text-center font-semibold text-emerald-700" role="alert">
              Time&apos;s up!
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={toggleTimer} className={primaryBtn}>
              {timerRunning ? "Pause" : remaining !== null && remaining > 0 && !timerDone ? "Resume" : "Start timer"}
            </button>
            <button type="button" onClick={resetTimer} className={ghostBtn}>Reset</button>
          </div>
        </div>
      )}

      <p className="mt-8 text-sm text-slate-500">
        Timing uses your device clock, so it stays accurate even if the tab slows down.
        Keep this tab open — browsers pause timers in fully closed tabs. For study
        sessions, try the Pomodoro timer instead.
      </p>
    </div>
  );
}
