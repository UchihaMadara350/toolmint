"use client";

import { useMemo, useState } from "react";

function toTitleCase(s: string): string {
  return s.toLowerCase().replace(/(?:^|[\s\-–—(])\S/g, (m) => m.toUpperCase());
}

function toSentenceCase(s: string): string {
  return s
    .toLowerCase()
    .replace(/(^\s*\w|[.!?…]\s*\w)/g, (m) => m.toUpperCase());
}

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const variants = useMemo(
    () => [
      { id: "upper", label: "UPPERCASE", value: text.toUpperCase() },
      { id: "lower", label: "lowercase", value: text.toLowerCase() },
      { id: "title", label: "Title Case", value: toTitleCase(text) },
      { id: "sentence", label: "Sentence case", value: toSentenceCase(text) },
    ],
    [text]
  );

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard API unavailable — user can select manually.
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor="case-text" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Enter your text
        </label>
        <p className="text-xs text-slate-500">
          {words} word{words === 1 ? "" : "s"} · {text.length} characters
        </p>
      </div>
      <textarea
        id="case-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={7}
        placeholder="Type or paste text here…"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {variants.map((v) => (
          <div key={v.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {v.label}
              </p>
              <button
                type="button"
                onClick={() => copy(v.id, v.value)}
                disabled={!v.value}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
              >
                {copied === v.id ? "Copied ✓" : "Copy"}
              </button>
            </div>
            <p className="mt-2 max-h-28 min-h-12 overflow-y-auto text-sm leading-relaxed text-slate-800">
              {v.value || <span className="text-slate-400">—</span>}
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
    </div>
  );
}
