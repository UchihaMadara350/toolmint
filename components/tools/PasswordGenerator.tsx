"use client";

import { useCallback, useEffect, useState } from "react";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?";

function randomPassword(
  length: number,
  useUpper: boolean,
  useLower: boolean,
  useNumbers: boolean,
  useSymbols: boolean
): string {
  let pool = "";
  if (useUpper) pool += UPPER;
  if (useLower) pool += LOWER;
  if (useNumbers) pool += NUMBERS;
  if (useSymbols) pool += SYMBOLS;
  if (!pool) return "";

  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += pool[bytes[i] % pool.length];
  }
  return out;
}

function strengthLabel(pw: string, poolSize: number): string {
  if (!pw) return "";
  const entropy = pw.length * Math.log2(poolSize || 1);
  if (entropy < 40) return "Weak";
  if (entropy < 60) return "Fair";
  if (entropy < 80) return "Strong";
  return "Very strong";
}

const toggleClass =
  "flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const poolSize =
    (useUpper ? UPPER.length : 0) +
    (useLower ? LOWER.length : 0) +
    (useNumbers ? NUMBERS.length : 0) +
    (useSymbols ? SYMBOLS.length : 0);

  const generate = useCallback(() => {
    setCopied(false);
    setPassword(randomPassword(length, useUpper, useLower, useNumbers, useSymbols));
  }, [length, useUpper, useLower, useNumbers, useSymbols]);

  useEffect(() => {
    generate();
  }, []); // generate once on mount; the button regenerates on demand

  const copy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — user can select manually.
    }
  };

  const strength = strengthLabel(password, poolSize);

  return (
    <div>
      <div
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"
        aria-live="polite"
      >
        <code className="flex-1 break-all rounded-lg bg-white px-4 py-3 font-mono text-lg text-slate-900">
          {password || "Select at least one character type"}
        </code>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={generate}
            className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Generate
          </button>
          <button
            type="button"
            onClick={copy}
            disabled={!password}
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </div>

      {password && (
        <p className="mt-3 text-sm font-medium text-slate-600">
          Strength:{" "}
          <span className="font-bold text-emerald-700">{strength}</span>
        </p>
      )}

      <div className="mt-6">
        <label htmlFor="pw-length" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Length: <span className="text-emerald-700">{length}</span> characters
        </label>
        <input
          id="pw-length"
          type="range"
          min={8}
          max={64}
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value, 10))}
          className="w-full accent-emerald-600"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {[
          { label: "Uppercase (A–Z)", value: useUpper, set: setUseUpper, id: "pw-upper" },
          { label: "Lowercase (a–z)", value: useLower, set: setUseLower, id: "pw-lower" },
          { label: "Numbers (0–9)", value: useNumbers, set: setUseNumbers, id: "pw-numbers" },
          { label: "Symbols (!@#$…)", value: useSymbols, set: setUseSymbols, id: "pw-symbols" },
        ].map((t) => (
          <label key={t.id} htmlFor={t.id} className={`${toggleClass} cursor-pointer`}>
            <span className="text-sm font-medium text-slate-700">{t.label}</span>
            <input
              id={t.id}
              type="checkbox"
              checked={t.value}
              onChange={(e) => t.set(e.target.checked)}
              className="h-5 w-5 accent-emerald-600"
            />
          </label>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Passwords are generated with your browser&apos;s cryptographic random number
        generator and never leave your device. Use 12+ characters with all four types for
        important accounts.
      </p>
    </div>
  );
}
