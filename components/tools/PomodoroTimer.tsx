"use client";

import { useEffect, useRef, useState } from "react";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

type Phase = "idle" | "focus" | "shortBreak" | "longBreak";

const PHASE_LABEL: Record<Exclude<Phase, "idle">, string> = {
  focus: "Focus",
  shortBreak: "Short break",
  longBreak: "Long break",
};

/**
 * Short completion chime. The AudioContext is created inside the Start
 * click handler (a user gesture), so autoplay policies are satisfied —
 * no sound ever plays without the user pressing a button first.
 */
function playChime(ctx: AudioContext) {
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const t = now + i * 0.18;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.55);
  });
}

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function PomodoroTimer() {
  const [focusMin, setFocusMin] = useState(25);
  const [shortMin, setShortMin] = useState(5);
  const [longMin, setLongMin] = useState(15);
  const [cyclesBeforeLong, setCyclesBeforeLong] = useState(4);

  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [completedFocus, setCompletedFocus] = useState(0);
  const [running, setRunning] = useState(false);

  const audioRef = useRef<AudioContext | null>(null);
  const endAtRef = useRef(0);
  const tickRef = useRef<number | null>(null);
  // Mutable snapshot so the interval callback never goes stale.
  const stateRef = useRef({ phase, focusMin, shortMin, longMin, cyclesBeforeLong, completedFocus });
  stateRef.current = { phase, focusMin, shortMin, longMin, cyclesBeforeLong, completedFocus };

  const clearTick = () => {
    if (tickRef.current) {
      window.clearInterval(tickRef.current);
      tickRef.current = null;
    }
  };

  useEffect(() => clearTick, []);

  const phaseDuration = (p: Exclude<Phase, "idle">) => {
    const s = stateRef.current;
    return p === "focus" ? s.focusMin * 60 : p === "shortBreak" ? s.shortMin * 60 : s.longMin * 60;
  };

  const advancePhase = () => {
    const s = stateRef.current;
    if (audioRef.current) playChime(audioRef.current);
    if (s.phase === "focus") {
      const done = s.completedFocus + 1;
      setCompletedFocus(done);
      const next: Exclude<Phase, "idle"> =
        done % s.cyclesBeforeLong === 0 ? "longBreak" : "shortBreak";
      setPhase(next);
      const secs = next === "longBreak" ? s.longMin * 60 : s.shortMin * 60;
      setSecondsLeft(secs);
      endAtRef.current = Date.now() + secs * 1000;
    } else {
      setPhase("focus");
      const secs = s.focusMin * 60;
      setSecondsLeft(secs);
      endAtRef.current = Date.now() + secs * 1000;
    }
  };

  const startTicking = () => {
    clearTick();
    tickRef.current = window.setInterval(() => {
      const left = Math.max(0, Math.round((endAtRef.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) advancePhase();
    }, 250);
  };

  /** User gesture: create the AudioContext here so the chime is allowed. */
  const start = () => {
    try {
      if (!audioRef.current) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioRef.current = new AC();
      }
      if (audioRef.current.state === "suspended") void audioRef.current.resume();
    } catch {
      audioRef.current = null; // No audio — the timer still works.
    }
    setPhase("focus");
    setCompletedFocus(0);
    const secs = Math.max(1, Math.round(focusMin)) * 60;
    setSecondsLeft(secs);
    endAtRef.current = Date.now() + secs * 1000;
    setRunning(true);
    startTicking();
  };

  const togglePause = () => {
    if (running) {
      clearTick();
      setRunning(false);
    } else if (phase !== "idle") {
      endAtRef.current = Date.now() + secondsLeft * 1000;
      setRunning(true);
      startTicking();
    }
  };

  const skip = () => {
    if (phase === "idle") return;
    advancePhase();
  };

  const resetAll = () => {
    clearTick();
    setRunning(false);
    setPhase("idle");
    setCompletedFocus(0);
    setSecondsLeft(Math.max(1, Math.round(focusMin)) * 60);
  };

  const totalForProgress = phase === "idle" ? 1 : phaseDuration(phase);
  const progress = phase === "idle" ? 0 : ((totalForProgress - secondsLeft) / totalForProgress) * 100;

  const numInput = (
    id: string,
    label: string,
    value: number,
    set: (n: number) => void,
    min: number,
    max: number
  ) => (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        disabled={phase !== "idle"}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          if (Number.isFinite(n)) set(Math.min(max, Math.max(min, n)));
        }}
        className={`${inputClass} disabled:bg-slate-50`}
      />
    </div>
  );

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {numInput("pom-focus", "Focus (minutes)", focusMin, setFocusMin, 1, 180)}
        {numInput("pom-short", "Short break (minutes)", shortMin, setShortMin, 1, 60)}
        {numInput("pom-long", "Long break (minutes)", longMin, setLongMin, 1, 90)}
        {numInput("pom-cycles", "Focus sessions per long break", cyclesBeforeLong, setCyclesBeforeLong, 1, 12)}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          {phase === "idle" ? "Ready" : PHASE_LABEL[phase]}
        </p>
        <p className="mt-2 text-6xl font-extrabold tabular-nums text-slate-900" aria-live="polite">
          {formatClock(secondsLeft)}
        </p>
        <div className="mx-auto mt-4 h-2.5 max-w-md overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full transition-all ${phase === "focus" ? "bg-emerald-500" : "bg-sky-500"}`}
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {phase === "idle" ? (
            <button
              type="button"
              onClick={start}
              className="rounded-xl bg-emerald-600 px-8 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              Start focus session
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={togglePause}
                className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                {running ? "Pause" : "Resume"}
              </button>
              <button
                type="button"
                onClick={skip}
                className="rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Skip phase
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Reset
              </button>
            </>
          )}
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-slate-600">
          <span>
            <strong className="text-slate-900">{completedFocus}</strong> focus sessions completed
          </span>
          <span aria-hidden="true" className="text-slate-300">|</span>
          <span>
            <strong className="text-slate-900">
              {Math.round((completedFocus * focusMin) / 60 * 10) / 10}h
            </strong>{" "}
            focused today
          </span>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        The Pomodoro Technique splits work into focused intervals with short rests: by
        default 25 minutes of focus, a 5-minute break, and a longer 15-minute break after
        every 4 focus sessions. A gentle chime marks each phase change. The timer keeps
        running in this tab even if you switch windows.
      </p>
    </div>
  );
}
