/**
 * Minimal sanitizer for rendered Markdown HTML: strips active elements,
 * inline event handlers and javascript:/data: URLs so pasted Markdown
 * cannot run script in the preview (or in copied HTML).
 */
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<\s*(script|iframe|object|embed|form|link|meta|base|title)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|iframe|object|embed|form|link|meta|base|title)\b[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s(href|src|xlink:href|action|formaction)\s*=\s*("|')\s*(javascript|data\s*:\s*text\/html|vbscript)\s*:[^"']*\2/gi,
      ' $1="#"'
    )
    .replace(/\sstyle\s*=\s*("[^"]*"|'[^']*')/gi, "");
}
