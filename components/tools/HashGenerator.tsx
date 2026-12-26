"use client";

import { useMemo, useState } from "react";
import { md5Hex, sha256Hex } from "@/lib/hash";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function HashGenerator() {
  const [text, setText] = useState("hello world");
  const [copied, setCopied] = useState<string | null>(null);

  const hashes = useMemo(
    () => [
      { name: "SHA-256", value: sha256Hex(text) },
      { name: "MD5", value: md5Hex(text) },
    ],
    [text]
  );

  const copy = async (name: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(name);
    window.setTimeout(() => setCopied((c) => (c === name ? null : c)), 1500);
  };

  return (
    <div>
      <label htmlFor="hash-input" className={labelClass}>
        Text to hash
      </label>
      <textarea
        id="hash-input"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste any text…"
        className={`${inputClass} font-mono`}
      />

      <div className="mt-6 space-y-4">
        {hashes.map((h) => (
          <div key={h.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-slate-800">{h.name}</p>
              <button
                type="button"
                onClick={() => copy(h.name, h.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                {copied === h.name ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="mt-2 break-all font-mono text-sm leading-relaxed text-slate-700">
              {h.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <p className="font-bold">Which one should you use?</p>
        <p className="mt-1">
          SHA-256 is the safe default for checksums and file verification. MD5 is broken
          for security purposes (collisions can be forged) — use it only when a legacy
          system specifically asks for an MD5 checksum.
        </p>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Hashing runs entirely in your browser with a dependency-free implementation —
        your text is never uploaded. The same input always produces the same hash, and
        even a one-character change produces a completely different value.
      </p>
    </div>
  );
}
