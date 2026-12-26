"use client";

import { useState } from "react";

function findPosition(message: string): number | null {
  const m = /at position (\d+)/.exec(message);
  return m ? Number(m[1]) : null;
}

function lineCol(text: string, pos: number): { line: number; col: number } {
  const upto = text.slice(0, pos);
  const line = upto.split("\n").length;
  const col = pos - upto.lastIndexOf("\n");
  return { line, col };
}

const SAMPLE = `{
  "name": "Aarav Sharma",
  "age": 29,
  "city": "Jaipur",
  "skills": ["React", "Node.js", "Python"],
  "active": true,
  "address": {
    "pin": 302001,
    "country": "India"
  }
}`;

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const parse = (): unknown | null => {
    try {
      return JSON.parse(input);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Invalid JSON";
      const pos = findPosition(message);
      const where =
        pos !== null
          ? (() => {
              const { line, col } = lineCol(input, pos);
              return ` (line ${line}, column ${col})`;
            })()
          : "";
      setError(`Invalid JSON${where}: ${message}`);
      setOutput("");
      return null;
    }
  };

  const handleFormat = () => {
    setCopied(false);
    if (!input.trim()) {
      setError("Paste some JSON first.");
      setOutput("");
      return;
    }
    const parsed = parse();
    if (parsed !== null) {
      setError("");
      setOutput(JSON.stringify(parsed, null, 2));
    }
  };

  const handleMinify = () => {
    setCopied(false);
    if (!input.trim()) {
      setError("Paste some JSON first.");
      setOutput("");
      return;
    }
    const parsed = parse();
    if (parsed !== null) {
      setError("");
      setOutput(JSON.stringify(parsed));
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  };

  return (
    <div>
      <label htmlFor="json-input" className="mb-1.5 block text-sm font-semibold text-slate-700">
        Paste your JSON
      </label>
      <textarea
        id="json-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={9}
        spellCheck={false}
        placeholder='{"key": "value", ...}'
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleFormat}
          className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
        >
          Validate &amp; format
        </button>
        <button
          type="button"
          onClick={handleMinify}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          Minify
        </button>
        <button
          type="button"
          onClick={() => {
            setInput(SAMPLE);
            setError("");
            setOutput("");
            setCopied(false);
          }}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          Load sample
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          Clear
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 font-mono text-sm text-red-700">
          {error}
        </p>
      )}

      {output && (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Result</span>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {copied ? "Copied ✓" : "Copy result"}
            </button>
          </div>
          <pre className="max-h-96 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-emerald-100">
            {output}
          </pre>
        </div>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Validation happens entirely in your browser — your JSON is never sent to a
        server. Common errors: missing quotes around keys, trailing commas, and
        single quotes instead of double quotes.
      </p>
    </div>
  );
}
