/** Regex testing helpers: compile, find matches (with indices + groups), segment text for highlighting. */

export interface RegexMatch {
  index: number;
  text: string;
  groups: (string | undefined)[];
}

export interface RegexResult {
  ok: boolean;
  error?: string;
  matches: RegexMatch[];
  /** Alternating unmatched/matched text segments for highlighting. */
  segments: { text: string; matched: boolean }[];
}

export function testRegex(pattern: string, flags: string, input: string): RegexResult {
  let re: RegExp;
  try {
    re = new RegExp(pattern, flags);
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Invalid regular expression",
      matches: [],
      segments: [],
    };
  }

  const matches: RegexMatch[] = [];
  if (flags.includes("g")) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    let guard = 0;
    while ((m = re.exec(input)) !== null && guard < 100000) {
      guard++;
      matches.push({ index: m.index, text: m[0], groups: m.slice(1) });
      if (m[0].length === 0) {
        // Avoid infinite loops on zero-length matches.
        re.lastIndex++;
      }
    }
  } else {
    const m = re.exec(input);
    if (m) matches.push({ index: m.index, text: m[0], groups: m.slice(1) });
  }

  const segments: { text: string; matched: boolean }[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.index > cursor) {
      segments.push({ text: input.slice(cursor, m.index), matched: false });
    }
    segments.push({ text: m.text, matched: true });
    cursor = m.index + m.text.length;
  }
  if (cursor < input.length) {
    segments.push({ text: input.slice(cursor), matched: false });
  }

  return { ok: true, matches, segments };
}

export const REGEX_FLAGS = [
  { flag: "g", label: "Global (all matches)" },
  { flag: "i", label: "Case-insensitive" },
  { flag: "m", label: "Multiline (^ $ per line)" },
  { flag: "s", label: "Dot matches newlines" },
  { flag: "u", label: "Unicode" },
] as const;
