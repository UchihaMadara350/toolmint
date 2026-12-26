"use client";

import { useState } from "react";

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const to = (n: number) =>
    clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase();
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, Math.round(l * 100)];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h = ((h % 360) + 360) % 360;
  s = clamp(s, 0, 100) / 100;
  l = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0,
    g = 0,
    b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}

function luminance(r: number, g: number, b: number): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(r: number, g: number, b: number, against: [number, number, number]): number {
  const l1 = luminance(r, g, b);
  const l2 = luminance(...against);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export default function ColorConverter() {
  const [rgb, setRgb] = useState<[number, number, number]>([127, 176, 105]);
  const [hexInput, setHexInput] = useState("#7FB069");
  const [copied, setCopied] = useState<string | null>(null);

  const hex = rgbToHex(...rgb);
  const [h, s, l] = rgbToHsl(...rgb);
  const rgbStr = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  const hslStr = `hsl(${h}, ${s}%, ${l}%)`;

  const onHexChange = (v: string) => {
    setHexInput(v);
    const parsed = hexToRgb(v);
    if (parsed) setRgb(parsed);
  };

  const onRgbChange = (i: number, v: string) => {
    const n = v === "" ? 0 : Number(v);
    if (Number.isNaN(n)) return;
    const next: [number, number, number] = [...rgb];
    next[i] = clamp(Math.round(n), 0, 255);
    setRgb(next);
    setHexInput(rgbToHex(...next));
  };

  const onHslChange = (i: number, v: string) => {
    const n = v === "" ? 0 : Number(v);
    if (Number.isNaN(n)) return;
    const next = [h, s, l];
    next[i] = i === 0 ? clamp(Math.round(n), 0, 360) : clamp(Math.round(n), 0, 100);
    const [nr, ng, nb] = hslToRgb(next[0], next[1], next[2]);
    setRgb([nr, ng, nb]);
    setHexInput(rgbToHex(nr, ng, nb));
  };

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const vsWhite = contrastRatio(...rgb, [255, 255, 255]);
  const vsBlack = contrastRatio(...rgb, [0, 0, 0]);

  const rows: { label: string; value: string; key: string }[] = [
    { label: "HEX", value: hex, key: "hex" },
    { label: "RGB", value: rgbStr, key: "rgb" },
    { label: "HSL", value: hslStr, key: "hsl" },
  ];

  const inputClass =
    "rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div
          aria-label="Color preview"
          className="h-28 w-full shrink-0 rounded-2xl border border-slate-200 sm:w-40"
          style={{ backgroundColor: hex }}
        />
        <div className="flex-1">
          <label htmlFor="color-picker" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Pick a color
          </label>
          <input
            id="color-picker"
            type="color"
            value={hex}
            onChange={(e) => {
              const parsed = hexToRgb(e.target.value);
              if (parsed) {
                setRgb(parsed);
                setHexInput(e.target.value.toUpperCase());
              }
            }}
            className="h-[52px] w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
          />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-sm font-bold text-slate-500">{row.label}</span>
            <code className="flex-1 truncate rounded-xl bg-slate-100 px-4 py-2.5 font-mono text-sm text-slate-800">
              {row.value}
            </code>
            <button
              type="button"
              onClick={() => copy(row.value, row.key)}
              className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {copied === row.key ? "Copied ✓" : "Copy"}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">HEX input</span>
          <input
            aria-label="HEX value"
            value={hexInput}
            onChange={(e) => onHexChange(e.target.value)}
            spellCheck={false}
            className={`${inputClass} w-full font-mono`}
            placeholder="#7FB069"
          />
        </div>
        <div>
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">RGB input</span>
          <div className="flex gap-2">
            {rgb.map((v, i) => (
              <input
                key={i}
                aria-label={["Red", "Green", "Blue"][i]}
                type="number"
                min={0}
                max={255}
                value={v}
                onChange={(e) => onRgbChange(i, e.target.value)}
                className={`${inputClass} w-full font-mono`}
              />
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">HSL input</span>
          <div className="flex gap-2">
            {[h, s, l].map((v, i) => (
              <input
                key={i}
                aria-label={["Hue", "Saturation", "Lightness"][i]}
                type="number"
                min={0}
                max={i === 0 ? 360 : 100}
                value={v}
                onChange={(e) => onHslChange(i, e.target.value)}
                className={`${inputClass} w-full font-mono`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-100 p-5">
        <h3 className="font-bold text-slate-800">Contrast ratio (WCAG)</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-4 text-center">
            <p className="text-2xl font-extrabold text-slate-900">{vsWhite.toFixed(2)}:1</p>
            <p className="mt-1 text-sm text-slate-500">
              vs white — {vsWhite >= 4.5 ? "passes AA ✓" : "fails AA"}
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center">
            <p className="text-2xl font-extrabold text-slate-900">{vsBlack.toFixed(2)}:1</p>
            <p className="mt-1 text-sm text-slate-500">
              vs black — {vsBlack >= 4.5 ? "passes AA ✓" : "fails AA"}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          WCAG AA needs a ratio of at least 4.5:1 for normal text. Use the passing
          combination for readable text on this color.
        </p>
      </div>
    </div>
  );
}
