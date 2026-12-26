"use client";

import { useState } from "react";

type Mode = "encode" | "decode";

function encodeUnicode(text: string): string {
  return btoa(
    encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (_, hex: string) =>
      String.fromCharCode(Number(`0x${hex}`))
    )
  );
}

function decodeUnicode(b64: string): string {
  const binary = atob(b64.trim());
  const percent = binary
    .split("")
    .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
    .join("");
  return decodeURIComponent(percent);
}

export default function Base64Encoder() {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const run = (nextMode: Mode, text: string) => {
    setCopied(false);
    if (!text) {
      setOutput("");
      setError("");
      return;
    }
    try {
      if (nextMode === "encode") {
        setOutput(encodeUnicode(text));
        setError("");
      } else {
        setOutput(decodeUnicode(text));
        setError("");
      }
    } catch {
      setOutput("");
      setError(
        "That doesn't look like valid Base64. Check for missing characters or extra spaces."
      );
    }
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    run(next, input);
  };

  const handleInput = (text: string) => {
    setInput(text);
    run(mode, text);
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <div className="flex gap-2" role="tablist" aria-label="Encode or decode">
        {(["encode", "decode"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => switchMode(m)}
            className={`rounded-xl px-5 py-2 text-sm font-semibold capitalize transition ${
              mode === m
                ? "bg-emerald-600 text-white"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <label
        htmlFor="b64-input"
        className="mb-1.5 mt-5 block text-sm font-semibold text-slate-700"
      >
        {mode === "encode" ? "Text to encode" : "Base64 to decode"}
      </label>
      <textarea
        id="b64-input"
        value={input}
        onChange={(e) => handleInput(e.target.value)}
        rows={6}
        placeholder={mode === "encode" ? "Type or paste text…" : "Paste Base64…"}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
      />

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {output && (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">
              Result ({output.length} characters)
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {copied ? "Copied ✓" : "Copy result"}
            </button>
          </div>
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-emerald-100">
            {output}
          </pre>
        </div>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Base64 is an encoding, not encryption — anyone can decode it. It&apos;s handy
        for embedding images in code, data URLs and API payloads. Full Unicode text
        is supported, and everything runs locally in your browser.
      </p>
    </div>
  );
}
