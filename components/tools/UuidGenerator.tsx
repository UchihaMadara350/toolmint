"use client";

import { useState } from "react";

function makeUuid(uppercase: boolean): string {
  const id = crypto.randomUUID();
  return uppercase ? id.toUpperCase() : id;
}

export default function UuidGenerator() {
  const [ids, setIds] = useState<string[]>(() => [makeUuid(false)]);
  const [uppercase, setUppercase] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const regenerate = (count: number) => {
    setIds(Array.from({ length: count }, () => makeUuid(uppercase)));
    setCopiedIndex(null);
    setCopiedAll(false);
  };

  const toggleCase = () => {
    const next = !uppercase;
    setUppercase(next);
    setIds((prev) =>
      prev.map((id) => (next ? id.toUpperCase() : id.toLowerCase()))
    );
  };

  const copyOne = async (id: string, index: number) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedIndex(index);
      setCopiedAll(false);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(ids.join("\n"));
      setCopiedAll(true);
      setCopiedIndex(null);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {[1, 10, 50].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => regenerate(n)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              ids.length === n
                ? "bg-emerald-600 text-white"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100"
            }`}
          >
            Generate {n}
          </button>
        ))}
        <label className="ml-1 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={toggleCase}
            className="h-4 w-4 accent-emerald-600"
          />
          UPPERCASE
        </label>
      </div>

      <ul className="mt-4 space-y-2">
        {ids.map((id, i) => (
          <li
            key={`${id}-${i}`}
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-100 px-4 py-2.5"
          >
            <code className="truncate font-mono text-sm text-slate-800">{id}</code>
            <button
              type="button"
              onClick={() => copyOne(id, i)}
              className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              {copiedIndex === i ? "Copied ✓" : "Copy"}
            </button>
          </li>
        ))}
      </ul>

      {ids.length > 1 && (
        <button
          type="button"
          onClick={copyAll}
          className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
        >
          {copiedAll ? "Copied ✓" : `Copy all ${ids.length}`}
        </button>
      )}

      <p className="mt-6 text-sm text-slate-500">
        UUIDs are version 4, generated with your browser&apos;s cryptographic random
        number generator — safe for database keys, API tokens and unique filenames.
        They never leave your device.
      </p>
    </div>
  );
}
