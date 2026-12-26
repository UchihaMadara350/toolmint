"use client";

import { useMemo, useState } from "react";
import { marked } from "marked";
import { sanitizeHtml } from "@/lib/markdown-sanitize";

const SAMPLE = `## Welcome to the Markdown preview

Type **Markdown** on the left and watch it render here live.

## Features

- Bullet lists like this one
- *Italic*, **bold** and \`inline code\`
- [Links](https://toolmint-tools.vercel.app)

### Code blocks

\`\`\`js
function hello(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

> Blockquotes look like this.

| Tables | Work too |
|--------|----------|
| Cell 1 | Cell 2   |
`;

export default function MarkdownPreview() {
  const [text, setText] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => {
    try {
      return sanitizeHtml(marked.parse(text, { async: false, breaks: true, gfm: true }));
    } catch {
      return "<p>Could not render this Markdown.</p>";
    }
  }, [text]);

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  const copyHtml = async () => {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="md-input" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Markdown ({words} words)
          </label>
          <textarea
            id="md-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={18}
            spellCheck={false}
            placeholder="# Type Markdown here…"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Preview</span>
            <button
              type="button"
              onClick={copyHtml}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {copied ? "Copied ✓" : "Copy HTML"}
            </button>
          </div>
          <div
            aria-label="Rendered Markdown preview"
            dangerouslySetInnerHTML={{ __html: html }}
            className="h-[442px] overflow-auto rounded-xl border border-slate-200 bg-white px-5 py-4 text-slate-800 [&_a]:text-emerald-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-emerald-300 [&_blockquote]:bg-slate-50 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:italic [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:text-rose-700 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h2]:mb-2 [&_h2]:mt-5 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-bold [&_hr]:my-4 [&_hr]:border-slate-200 [&_li]:ml-5 [&_li]:list-disc [&_ol_li]:list-decimal [&_p]:my-2 [&_pre]:my-3 [&_pre]:overflow-auto [&_pre]:rounded-xl [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-emerald-100 [&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-1.5 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Rendering happens entirely in your browser — your Markdown is never uploaded.
        Raw HTML is sanitised before preview: scripts, iframes, inline event handlers
        and javascript: links are stripped from both the preview and copied HTML.
      </p>
    </div>
  );
}
