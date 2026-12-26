"use client";

import { useMemo, useState } from "react";
import { slugify } from "@/lib/text-tools";

export default function SlugGenerator() {
  const [text, setText] = useState("10 Best Street Foods in Delhi! (2026 Guide)");
  const [separator, setSeparator] = useState<"-" | "_">("-");
  const [copied, setCopied] = useState(false);

  const slugs = useMemo(
    () =>
      text
        .split("\n")
        .map((line) => slugify(line, separator))
        .filter(Boolean),
    [text, separator]
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(slugs.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <label htmlFor="slug-input" className="mb-1.5 block text-sm font-semibold text-slate-700">
        Title or text — one per line for bulk slugs
      </label>
      <textarea id="slug-input" value={text} onChange={(e) => setText(e.target.value)}
        rows={5} placeholder="Type your blog title, product name…"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200" />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-slate-700">Separator:</span>
        {[
          { v: "-" as const, label: "hyphen - (URLs / SEO)" },
          { v: "_" as const, label: "underscore _ (code / files)" },
        ].map((o) => (
          <button key={o.v} type="button" onClick={() => setSeparator(o.v)}
            aria-pressed={separator === o.v}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              separator === o.v
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
            }`}>
            {o.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Slug{slugs.length === 1 ? "" : "s"} ({slugs.length})
          </p>
          <button type="button" onClick={copy} disabled={slugs.length === 0}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-40">
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
        {slugs.length > 0 ? (
          <ul className="mt-2 space-y-1 break-all font-mono text-sm font-semibold text-emerald-800">
            {slugs.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-400">Your slug will appear here.</p>
        )}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        A slug is the readable part of a URL — <span className="font-mono">yourblog.com/best-street-foods-delhi</span>.
        Hyphens are what Google recommends for URLs; underscores suit file names and code.
        Accents are stripped (café → cafe) and punctuation is removed.
      </p>
    </div>
  );
}
