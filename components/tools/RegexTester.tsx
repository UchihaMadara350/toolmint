"use client";

import { useMemo, useState } from "react";
import { testRegex, REGEX_FLAGS } from "@/lib/regex-test";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const QUICK_PATTERNS: { label: string; pattern: string; flags: string }[] = [
  { label: "Email", pattern: "[\\w.-]+@[\\w-]+\\.[a-z]{2,}", flags: "gi" },
  { label: "Indian mobile", pattern: "\\+91[\\s-]?[6-9]\\d{9}", flags: "g" },
  { label: "Date (dd/mm/yyyy)", pattern: "\\b\\d{2}/\\d{2}/\\d{4}\\b", flags: "g" },
  { label: "Hashtag", pattern: "#\\w+", flags: "g" },
];

export default function RegexTester() {
  const [pattern, setPattern] = useState("[a-z]+@[a-z]+\\.com");
  const [flags, setFlags] = useState("gi");
  const [testString, setTestString] = useState(
    "Contact us at hello@example.com or support@test.com for help."
  );

  const toggleFlag = (f: string) =>
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, "") : prev + f));

  const result = useMemo(
    () => testRegex(pattern, flags, testString),
    [pattern, flags, testString]
  );

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="regex-pattern" className={labelClass}>
            Regular expression
          </label>
          <input
            id="regex-pattern"
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            spellCheck={false}
            placeholder="e.g. \d{10}"
            className={`${inputClass} font-mono`}
          />
        </div>
        <fieldset>
          <legend className={labelClass}>Flags</legend>
          <div className="flex flex-wrap gap-2">
            {REGEX_FLAGS.map(({ flag, label }) => (
              <label
                key={flag}
                title={label}
                className={`cursor-pointer rounded-lg border px-3 py-2 font-mono text-sm font-bold transition ${
                  flags.includes(flag)
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={flags.includes(flag)}
                  onChange={() => toggleFlag(flag)}
                  className="sr-only"
                />
                {flag}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="py-1.5 text-sm text-slate-500">Try:</span>
        {QUICK_PATTERNS.map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={() => {
              setPattern(q.pattern);
              setFlags(q.flags);
            }}
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
          >
            {q.label}
          </button>
        ))}
      </div>

      <label htmlFor="regex-test-string" className={`${labelClass} mt-5`}>
        Test string
      </label>
      <textarea
        id="regex-test-string"
        rows={4}
        value={testString}
        onChange={(e) => setTestString(e.target.value)}
        placeholder="Paste the text to test against…"
        className={`${inputClass} font-mono text-sm`}
      />

      <div className="mt-5">
        {!result.ok ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
            Invalid regular expression: {result.error}
          </p>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {result.matches.length} match{result.matches.length === 1 ? "" : "es"}
              </h2>
            </div>
            <div
              aria-label="Highlighted matches"
              className="mt-2 whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-7"
            >
              {result.segments.length > 0 ? (
                result.segments.map((s, i) =>
                  s.matched ? (
                    <mark key={i} className="rounded bg-emerald-200 px-0.5 text-emerald-900">
                      {s.text}
                    </mark>
                  ) : (
                    <span key={i} className="text-slate-600">
                      {s.text}
                    </span>
                  )
                )
              ) : (
                <span className="font-sans text-slate-400">No matches — matches will highlight here.</span>
              )}
            </div>

            {result.matches.length > 0 && (
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <caption className="sr-only">Match details</caption>
                  <thead className="bg-slate-50">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 text-left font-semibold text-slate-700">#</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-semibold text-slate-700">Match</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-semibold text-slate-700">Index</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-semibold text-slate-700">Groups</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.matches.map((m, i) => (
                      <tr key={i} className="bg-white">
                        <td className="px-4 py-2 text-slate-500">{i + 1}</td>
                        <td className="px-4 py-2 font-mono font-medium text-slate-900">{m.text || <span className="text-slate-400">(empty)</span>}</td>
                        <td className="px-4 py-2 font-mono text-slate-600">{m.index}</td>
                        <td className="px-4 py-2 font-mono text-xs text-slate-600">
                          {m.groups.length > 0 ? m.groups.map((g) => g ?? "—").join(", ") : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Patterns use your browser's JavaScript regex engine, so what you test here behaves
        exactly like <code className="rounded bg-slate-100 px-1 font-mono">new RegExp()</code> in
        code. Everything runs locally — your test strings never leave the browser.
      </p>
    </div>
  );
}
