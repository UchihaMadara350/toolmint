import type { Metadata } from "next";
import Link from "next/link";
import ToolGrid from "@/components/ToolGrid";
import SmartAd from "@/components/SmartAd";
import SponsoredSection from "@/components/SponsoredSection";
import { site } from "@/lib/site";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Free Online Tools – EMI, SIP, BMI Calculators & More",
  description:
    "Use 38 free online tools: EMI & SIP calculators, GST & compound interest calculators, age & BMI calculators, word counter, QR generator, JSON formatter and more. No sign-up, no downloads, private by design.",
  keywords: [
    "free online tools",
    "emi calculator india",
    "sip calculator",
    "age calculator",
    "word counter",
    "bmi calculator",
    "password generator",
    "qr code generator",
    "gst calculator",
    "typing speed test",
  ],
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    title: "Free Online Tools – EMI, SIP, BMI Calculators & More",
    description:
      "Use 38 free online tools: EMI & SIP calculators, GST calculator, age & BMI calculators, word counter, QR generator, JSON formatter and more. No sign-up, no downloads.",
    url: site.url,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/og-image.png`,
  contactPoint: {
    "@type": "ContactPoint",
    email: site.contactEmail,
    contactType: "customer support",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description:
    "38 free online tools: EMI calculator, SIP calculator, age calculator, word counter, BMI calculator, password generator, QR generator and more.",
};

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Free online tools{" "}
          <span className="text-emerald-600">that just work</span>
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {site.tagline}. Calculators, counters and converters that run entirely in
          your browser — no sign-up, no downloads, no waiting.
        </p>
      </section>

      <div className="mt-10">
        <SponsoredSection slot="homepage-top" />
      </div>

      {/* Tool grid with search */}
      <section aria-label="All tools" className="mt-12">
        <ToolGrid />
      </section>

      <div className="my-12">
        <SmartAd slot="homepage-mid" />
      </div>

      {/* Guides teaser */}
      <section aria-labelledby="guides-teaser" className="mx-auto mt-4 max-w-3xl">
        <h2 id="guides-teaser" className="text-2xl font-bold text-slate-900">
          Learn how things work
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600">
          Short, practical guides that go with our tools — written in plain language,
          with Indian examples and real numbers.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="block h-full rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"
              >
                <span className="font-semibold text-slate-800">{g.navTitle}</span>
                <span className="mt-1 block text-sm text-slate-500 line-clamp-3">
                  {g.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* SEO content sections */}
      <section aria-labelledby="why-free" className="mx-auto mt-10 max-w-3xl">
        <h2 id="why-free" className="text-2xl font-bold text-slate-900">
          Why free tools?
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
          <p>
            Small everyday calculations — your loan EMI, your exact age, how many words
            are in your essay — shouldn&apos;t require an app install or an account.
            ToolMint puts genuinely useful tools one click away, and every tool works
            right in your browser tab.
          </p>
          <p>
            Because the tools run on your device, they&apos;re fast and private: your
            numbers and text are never uploaded to a server. What you type stays with
            you.
          </p>
        </div>
      </section>

      <section aria-labelledby="how-free" className="mx-auto mt-10 max-w-3xl">
        <h2 id="how-free" className="text-2xl font-bold text-slate-900">
          How we keep it free
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
          <p>
            ToolMint is free for everyone, forever. To cover hosting and development
            costs, the site shows a small number of unobtrusive advertisements (served
            by Google AdSense). Ads never block the tools and we never sell your data —
            see our{" "}
            <a href="/privacy" className="font-medium text-emerald-700 hover:underline">
              privacy policy
            </a>{" "}
            for the full details.
          </p>
          <p>
            If a tool saves you time, the best way to support us is to share it with
            someone who&apos;ll find it useful.
          </p>
        </div>
      </section>

      <section aria-labelledby="tools-list" className="mx-auto mt-10 max-w-3xl">
        <h2 id="tools-list" className="text-2xl font-bold text-slate-900">
          What you can do here
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
          <li>
            <strong className="font-semibold text-slate-800">Plan money:</strong> estimate
            loan EMIs, SIP and PPF growth, FD maturity, GST, HRA exemption and sale discounts before you commit.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Measure anything:</strong>{" "}
            calculate exact age, BMI, BMR and TDEE, percentages, word counts and days between dates.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Work with text:</strong>{" "}
            convert letter case, compare texts with the diff checker, write amounts in words,
            generate WhatsApp links and URL slugs, encode URLs and test regular expressions.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Stay productive:</strong>{" "}
            test your typing speed, run Pomodoro sessions, use the stopwatch and pick random names fairly.
          </li>
        </ul>
      </section>

      <div className="mt-12">
        <SponsoredSection slot="homepage-bottom" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </div>
  );
}
