"use client";

import { useMemo, useState } from "react";
import { generateLorem, countWords, type LoremMode } from "@/lib/lorem";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const MODES: { id: LoremMode; label: string }[] = [
  { id: "paragraphs", label: "Paragraphs" },
  { id: "sentences", label: "Sentences" },
  { id: "words", label: "Words" },
];

export default function LoremIpsumGenerator() {
  const [mode, setMode] = useState<LoremMode>("paragraphs");
  const [count, setCount] = useState("3");
  const [nonce, setNonce] = useState(0);
  const [copied, setCopied] = useState(false);

  const text = useMemo(() => {
    void nonce; // regenerate on demand
    const n = parseInt(count, 10);
    return generateLorem(mode, Number.isFinite(n) ? n : 3);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, count, nonce]);

  const words = useMemo(() => countWords(text), [text]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <span className={labelClass} id="lorem-mode-label">Generate</span>
          <div role="radiogroup" aria-labelledby="lorem-mode-label" className="flex rounded-xl border border-slate-300 p-1">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  mode === m.id ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="lorem-count" className={labelClass}>
            How many
          </label>
          <input
            id="lorem-count"
            type="number"
            min="1"
            max="1000"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className={`${inputClass} w-28`}
          />
        </div>
        <button
          type="button"
          onClick={() => setNonce((n) => n + 1)}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Regenerate
        </button>
        <button
          type="button"
          onClick={copy}
          className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          {copied ? "Copied" : "Copy text"}
        </button>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="whitespace-pre-wrap leading-relaxed text-slate-700">{text}</p>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        {words.toLocaleString("en-IN")} words generated. Lorem ipsum is classic placeholder
        text from a 1st-century Latin work by Cicero — designers use it because it looks
        like real copy without distracting readers with meaningful words.
      </p>
    </div>
  );
}
