"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

const SIZES = [256, 512, 1024];

export default function QrCodeGenerator() {
  const [text, setText] = useState("https://toolmint-tools.vercel.app");
  const [size, setSize] = useState(512);
  const [dark, setDark] = useState("#0f172a");
  const [light, setLight] = useState("#ffffff");
  const [error, setError] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const value = text.trim();
    if (value === "") {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      setError("");
      return;
    }
    QRCode.toCanvas(
      canvas,
      value,
      { width: size, margin: 2, color: { dark, light }, errorCorrectionLevel: "M" },
      (err) => {
        setError(
          err
            ? "Could not generate a QR code for this text — it may be too long. Try a shorter input."
            : ""
        );
      }
    );
  }, [text, size, dark, light]);

  useEffect(() => {
    render();
  }, [render]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas || !text.trim() || error) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div>
      <label htmlFor="qr-text" className="mb-1.5 block text-sm font-semibold text-slate-700">
        Text or URL to encode
      </label>
      <textarea
        id="qr-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Paste a link, some text, a Wi-Fi password…"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="qr-size" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Image size
          </label>
          <select
            id="qr-size"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s} × {s} px
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qr-dark" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Code color
          </label>
          <input
            id="qr-dark"
            type="color"
            value={dark}
            onChange={(e) => setDark(e.target.value)}
            className="h-[46px] w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
          />
        </div>
        <div>
          <label htmlFor="qr-light" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Background
          </label>
          <input
            id="qr-light"
            type="color"
            value={light}
            onChange={(e) => setLight(e.target.value)}
            className="h-[46px] w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col items-center">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <canvas ref={canvasRef} aria-label="Generated QR code" className="h-auto w-full max-w-[320px]" />
        </div>
        <button
          type="button"
          onClick={download}
          disabled={!text.trim() || !!error}
          className="mt-4 rounded-xl bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Download PNG
        </button>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        The QR code is generated entirely in your browser — your text is never uploaded.
        Most phone cameras scan QR codes directly from the screen.
      </p>
    </div>
  );
}
