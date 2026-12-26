/** Cryptographically-random helpers for random number / name picker tools. */

/** Uniform integer in [min, max] inclusive, via crypto.getRandomValues. */
export function randomInt(min: number, max: number): number {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  const range = hi - lo + 1;
  if (range <= 1) return lo;
  // Rejection sampling avoids modulo bias.
  const limit = Math.floor(0x100000000 / range) * range;
  const buf = new Uint32Array(1);
  let x: number;
  do {
    crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return lo + (x % range);
}

export function randomInts(
  min: number,
  max: number,
  count: number,
  unique: boolean
): number[] {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  const range = hi - lo + 1;
  const wanted = unique ? Math.min(count, range) : count;
  const out: number[] = [];
  const seen = new Set<number>();
  while (out.length < wanted) {
    const v = randomInt(lo, hi);
    if (unique && seen.has(v)) continue;
    seen.add(v);
    out.push(v);
  }
  return out;
}

/** Fisher–Yates shuffle returning a new array. */
export function shuffled<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandom<T>(items: T[]): T | null {
  if (items.length === 0) return null;
  return items[randomInt(0, items.length - 1)];
}

/** Format milliseconds as MM:SS.cc (or H:MM:SS.cc past an hour). */
export function formatStopwatch(ms: number): string {
  const totalCs = Math.floor(Math.max(0, ms) / 10);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m).padStart(2, "0");
  const core = `${mm}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  return h > 0 ? `${h}:${core}` : core;
}
