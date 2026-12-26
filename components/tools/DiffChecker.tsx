"use client";

import { useMemo, useState } from "react";
import { diffLines, DIFF_LINE_LIMIT } from "@/lib/text-tools";

const areaClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

export default function DiffChecker() {
  const [a, setA] = useState("The quick brown fox\njumps over the lazy dog.\nThis line stays the same.");
  const [b, setB] = useState("The quick red fox\njumps over the lazy dog.\nThis line stays the same.\nA brand new line.");

  const diff = useMemo(() => diffLines(a, b), [a, b]);
  const counts = useMemo(() => {
    if (!diff) return null;
    return {
      added: diff.filter((l) => l.type === "added").length,
      removed: diff.filter((l) => l.type === "removed").length,
      same: diff.filter((l) => l.type === "same").length,
    };
  }, [diff]);

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="diff-a" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Original text
          </label>
          <textarea id="diff-a" value={a} onChange={(e) => setA(e.target.value)} rows={10}
            spellCheck={false} placeholder="Paste the first version…" className={areaClass} />
        </div>
        <div>
          <label htmlFor="diff-b" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Changed text
          </label>
          <textarea id="diff-b" value={b} onChange={(e) => setB(e.target.value)} rows={10}
            spellCheck={false} placeholder="Paste the second version…" className={areaClass} />
        </div>
      </div>

      {diff === null ? (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          Each side is limited to {DIFF_LINE_LIMIT.toLocaleString("en-IN")} lines so the
          comparison stays instant. Trim the text and try again.
        </p>
      ) : (
        <>
          <p className="mt-6 text-sm font-semibold text-slate-700" aria-live="polite">
            <span className="text-emerald-700">+{counts?.added} added</span>
            {" · "}
            <span className="text-red-600">−{counts?.removed} removed</span>
            {" · "}
            <span className="text-slate-500">{counts?.same} unchanged</span>
            {counts && counts.added === 0 && counts.removed === 0 && (
              <span className="text-emerald-700"> — the two texts are identical ✓</span>
            )}
          </p>
          <div className="mt-3 max-h-96 overflow-auto rounded-xl border border-slate-200 font-mono text-sm">
            {diff.map((line, i) => (
              <div key={i}
                className={`flex gap-3 px-4 py-1 ${
                  line.type === "added"
                    ? "bg-emerald-50 text-emerald-900"
                    : line.type === "removed"
                      ? "bg-red-50 text-red-800"
                      : "text-slate-600"
                }`}>
                <span aria-hidden="true" className="select-none font-bold">
                  {line.type === "added" ? "+" : line.type === "removed" ? "−" : " "}
                </span>
                <span className="whitespace-pre-wrap break-all">{line.text || " "}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Comparison is line by line and runs entirely in your browser — safe for code,
        contracts and config files. Nothing is uploaded.
      </p>
    </div>
  );
}
