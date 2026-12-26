import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: `About — ${site.name}`,
  description: `About ${site.name}: free online tools that just work. No sign-up, no downloads — calculators, counters and converters that run in your browser.`,
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        About {site.name}
      </h1>

      <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
        <p>
          {site.name} exists for one simple reason: the small tools you need a few
          times a year — an EMI calculation before a loan, a word count before a
          deadline, a strong password for a new account — shouldn&apos;t require an
          app install, an account, or a subscription.
        </p>
        <p>
          Every tool here runs entirely in your browser. That makes them fast, and it
          means your numbers and text never leave your device. There&apos;s nothing to
          sign up for and nothing to download.
        </p>
        <p>
          The site is free for everyone. A small number of advertisements (served by
          Google AdSense) cover hosting and development costs — you can read exactly
          how that works in our{" "}
          <Link href="/privacy" className="font-medium text-emerald-700 hover:underline">
            privacy policy
          </Link>
          .
        </p>
        <p>
          We&apos;re adding new tools regularly. If there&apos;s a calculator or
          converter you wish existed,{" "}
          <Link href="/contact" className="font-medium text-emerald-700 hover:underline">
            tell us
          </Link>{" "}
          — good suggestions get built.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Our tools</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {tools.map((t) => (
          <li key={t.slug}>
            <Link
              href={`/tools/${t.slug}`}
              className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"
            >
              <span className="font-semibold text-slate-800">{t.name}</span>
              <span className="mt-1 block text-sm text-slate-500 line-clamp-2">
                {t.shortDescription}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
