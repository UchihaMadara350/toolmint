"use client";

import { useEffect, useRef, useState } from "react";

type Format = "jpeg" | "webp" | "png";

const FORMATS: { value: Format; label: string }[] = [
  { value: "jpeg", label: "JPEG (smallest, no transparency)" },
  { value: "webp", label: "WebP (modern, small)" },
  { value: "png", label: "PNG (lossless, keeps transparency)" },
];

const MAX_DIMS = [640, 1280, 1920, 2560];

function formatBytes(bytes: number): string {
  if (!isFinite(bytes) || bytes < 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let v = bytes / 1024;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u++;
  }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[u]}`;
}

interface Result {
  url: string;
  size: number;
  width: number;
  height: number;
}

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [originalDims, setOriginalDims] = useState<[number, number]>([0, 0]);
  const [quality, setQuality] = useState(80);
  const [maxDim, setMaxDim] = useState(1920);
  const [format, setFormat] = useState<Format>("jpeg");
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [fileError, setFileError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFile = (f: File | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setFileError(`"${f.name}" is not an image file. Choose a JPG, PNG, WebP or GIF.`);
      return;
    }
    setFileError("");
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (result) URL.revokeObjectURL(result.url);
    setFile(f);
    setOriginalSize(f.size);
    setResult(null);
    const url = URL.createObjectURL(f);
    setOriginalUrl(url);
    const img = new Image();
    img.onload = () => {
      setOriginalDims([img.naturalWidth, img.naturalHeight]);
      imgRef.current = img;
    };
    img.src = url;
  };

  useEffect(() => {
    const img = imgRef.current;
    if (!img || originalDims[0] === 0) return;
    setBusy(true);
    const [w, h] = originalDims;
    const scale = Math.min(1, maxDim / Math.max(w, h));
    const tw = Math.max(1, Math.round(w * scale));
    const th = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement("canvas");
    canvas.width = tw;
    canvas.height = th;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setBusy(false);
      return;
    }
    if (format === "jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, tw, th);
    }
    ctx.drawImage(img, 0, 0, tw, th);
    const mime = `image/${format}`;
    const q = format === "png" ? undefined : quality / 100;
    canvas.toBlob(
      (blob) => {
        if (blob) {
          if (result) URL.revokeObjectURL(result.url);
          setResult({
            url: URL.createObjectURL(blob),
            size: blob.size,
            width: tw,
            height: th,
          });
        }
        setBusy(false);
      },
      mime,
      q
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [originalDims, quality, maxDim, format]);

  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
      if (result) URL.revokeObjectURL(result.url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const savings =
    result && originalSize > 0
      ? Math.round((1 - result.size / originalSize) * 100)
      : 0;

  return (
    <div>
      <label
        htmlFor="img-upload"
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files?.[0] ?? null);
        }}
        className={`block cursor-pointer rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
          dragOver
            ? "border-emerald-500 bg-emerald-50"
            : "border-slate-300 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50"
        }`}
      >
        <span className="block text-base font-semibold text-slate-700">
          {file ? file.name : "Choose an image or drag it here"}
        </span>
        <span className="mt-1 block text-sm text-slate-500">
          JPG, PNG, WebP or GIF — processed on your device, never uploaded
        </span>
        <input
          id="img-upload"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />
      </label>

      {fileError && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {fileError}
        </p>
      )}

      {file && (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="img-quality" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Quality: {quality}%
              </label>
              <input
                id="img-quality"
                type="range"
                min={10}
                max={95}
                value={quality}
                disabled={format === "png"}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
              {format === "png" && (
                <p className="mt-1 text-xs text-slate-500">PNG is lossless — quality does not apply.</p>
              )}
            </div>
            <div>
              <label htmlFor="img-maxdim" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Max dimension
              </label>
              <select
                id="img-maxdim"
                value={maxDim}
                onChange={(e) => setMaxDim(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              >
                {MAX_DIMS.map((d) => (
                  <option key={d} value={d}>
                    {d} px
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="img-format" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Output format
              </label>
              <select
                id="img-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as Format)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              >
                {FORMATS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-100 p-4 text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Original — {originalDims[0]} × {originalDims[1]} px
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {formatBytes(originalSize)}
              </p>
              {originalUrl && (
                <img
                  src={originalUrl}
                  alt="Original upload"
                  className="mx-auto mt-3 max-h-40 rounded-lg object-contain"
                />
              )}
            </div>
            <div className="rounded-xl bg-emerald-50 p-4 text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
                Compressed
                {result && ` — ${result.width} × ${result.height} px`}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-800">
                {busy ? "…" : formatBytes(result?.size ?? 0)}
              </p>
              {!busy && result && (
                <p className="mt-1 text-sm font-semibold text-emerald-700">
                  {savings >= 0 ? `${savings}% smaller` : `${Math.abs(savings)}% larger`}
                </p>
              )}
              {result?.url && !busy && (
                <img
                  src={result.url}
                  alt="Compressed result"
                  className="mx-auto mt-3 max-h-40 rounded-lg object-contain"
                />
              )}
            </div>
          </div>

          <div className="mt-6 text-center">
            {result && !busy ? (
              <a
                href={result.url}
                download={`compressed.${format === "jpeg" ? "jpg" : format}`}
                className="inline-block rounded-xl bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
              >
                Download compressed image
              </a>
            ) : (
              <p className="text-sm text-slate-500">Compressing…</p>
            )}
          </div>
        </>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Compression runs 100% in your browser, so even large photos stay private.
        Lower quality means smaller files — 75–85% looks great for web use.
      </p>
    </div>
  );
}
