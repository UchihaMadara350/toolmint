"use client";

import { useMemo, useState } from "react";
import { whatsappLink } from "@/lib/text-tools";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function WhatsappLinkGenerator() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("Hi! I saw your product and want to know more.");
  const [copied, setCopied] = useState(false);

  const link = useMemo(
    () => (phone.trim() ? whatsappLink(phone, message) : null),
    [phone, message]
  );
  const invalid = phone.trim() !== "" && link === null;

  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      <div className="grid gap-5">
        <div>
          <label htmlFor="wa-phone" className={labelClass}>WhatsApp number</label>
          <input id="wa-phone" type="tel" value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98765 43210  (or +91 98765 43210)" className={inputClass} />
          <p className="mt-1 text-xs text-slate-500">
            A 10-digit number is treated as Indian (+91). Include the country code for other countries.
          </p>
        </div>
        <div>
          <label htmlFor="wa-message" className={labelClass}>
            Pre-filled message <span className="font-normal text-slate-400">optional</span>
          </label>
          <textarea id="wa-message" value={message} onChange={(e) => setMessage(e.target.value)}
            rows={3} placeholder="Hi! I want to place an order…"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200" />
        </div>
      </div>

      {invalid && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          That doesn&apos;t look like a valid phone number. Enter a 10-digit mobile number,
          or the full number with country code.
        </p>
      )}

      {link && (
        <div className="mt-6 rounded-xl bg-emerald-50 p-5">
          <p className="text-sm font-medium text-emerald-800">Your click-to-chat link</p>
          <p className="mt-1 break-all font-mono text-sm font-semibold text-emerald-900">{link}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copy}
              className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700">
              {copied ? "Copied ✓" : "Copy link"}
            </button>
            <a href={link} target="_blank" rel="noopener noreferrer"
              className="rounded-xl border border-emerald-600 bg-white px-6 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100">
              Test it on WhatsApp →
            </a>
          </div>
        </div>
      )}

      <p className="mt-6 text-sm text-slate-500">
        Put this link in your Instagram bio, Google Business profile, website or printed
        pamphlet — customers tap it and land in a WhatsApp chat with you, message already
        typed. No need for them to save your number first. The link is built in your
        browser; your number is not stored anywhere.
      </p>
    </div>
  );
}
