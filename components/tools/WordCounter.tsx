"use client";

import { useMemo, useState } from "react";
import { formatNum } from "@/lib/format";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const sentences =
      trimmed === "" ? 0 : trimmed.split(/[.!?…]+/).filter((s) => s.trim().length > 0).length;
    const paragraphs =
      trimmed === "" ? 0 : trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length;
    const readingMinutes = words / 200;
    const readingTime =
      readingMinutes < 1 && words > 0
        ? `${Math.max(1, Math.round(readingMinutes * 60))} sec`
        : `${readingMinutes < 1 ? 0 : readingMinutes.toFixed(1)} min`;
    return { words, characters, charactersNoSpaces, sentences, paragraphs, readingTime };
  }, [text]);

  const cards: [string, string][] = [
    ["Words", formatNum(stats.words)],
    ["Characters", formatNum(stats.characters)],
    ["Characters (no spaces)", formatNum(stats.charactersNoSpaces)],
    ["Sentences", formatNum(stats.sentences)],
    ["Paragraphs", formatNum(stats.paragraphs)],
    ["Reading time", stats.readingTime],
  ];

  return (
    <div>
      <label htmlFor="wordcounter-text" className="mb-1.5 block text-sm font-semibold text-slate-700">
        Paste or type your text
      </label>
      <textarea
        id="wordcounter-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        placeholder="Start typing or paste your text here…"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
      />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-slate-100 p-4 text-center">
            <p className="text-2xl font-extrabold text-slate-900">{value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
              {label}
            </p>
          </div>
        ))}
      </div>

      {text && (
        <button
          type="button"
          onClick={() => setText("")}
          className="mt-4 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          Clear text
        </button>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Reading time is estimated at 200 words per minute. Your text never leaves your
        browser — nothing is uploaded or stored.
      </p>
    </div>
  );
}
