"use client";

import { useState } from "react";
import Link from "next/link";
import SmartAd from "@/components/SmartAd";
import { getTool, tools } from "@/lib/tools";
import { site } from "@/lib/site";

export interface Faq {
  question: string;
  answer: string;
}

export interface HowToStep {
  title: string;
  text: string;
}

interface ToolShellProps {
  slug: string;
  intro: string[];
  steps: HowToStep[];
  children: React.ReactNode;
  faqs: Faq[];
  relatedSlugs?: string[];
}

export default function ToolShell({
  slug,
  intro,
  steps,
  children,
  faqs,
  relatedSlugs,
}: ToolShellProps) {
  const tool = getTool(slug);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const related = (relatedSlugs ?? [])
    .map((s) => tools.find((t) => t.slug === s))
    .filter((t): t is (typeof tools)[number] => Boolean(t && t.slug !== slug));
  const relatedFinal =
    related.length > 0
      ? related.slice(0, 4)
      : tools.filter((t) => t.slug !== slug).slice(0, 4);

  if (!tool) return null;

  const pageUrl = `${site.url}/tools/${slug}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${tool.name} — ${site.name}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    url: pageUrl,
    description: tool.shortDescription,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Free Online Tools",
        item: `${site.url}/#tools`,
      },
      { "@type": "ListItem", position: 3, name: tool.name, item: pageUrl },
    ],
  };

  const howToSchema =
    steps.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How to use the ${tool.name}`,
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.text,
          })),
        }
      : null;

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-emerald-700 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#tools" className="hover:text-emerald-700 hover:underline">
              Tools
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            {tool.name}
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {tool.name}
      </h1>
      <div className="mt-4 space-y-3 text-lg leading-relaxed text-slate-600">
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="my-8">
        <SmartAd slot={`${slug}-top`} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        {children}
      </div>

      {steps.length > 0 && (
        <section aria-labelledby="howto-heading" className="mt-10">
          <h2 id="howto-heading" className="text-2xl font-bold text-slate-900">
            How to use the {tool.name}
          </h2>
          <ol className="mt-4 space-y-4">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-800">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="my-8">
        <SmartAd slot={`${slug}-bottom`} />
      </div>

      <section aria-labelledby="faq-heading" className="mt-10">
        <h2 id="faq-heading" className="text-2xl font-bold text-slate-900">
          Frequently asked questions
        </h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-slate-800">{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className={`text-xl text-emerald-600 transition-transform ${open ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <p className="px-5 pb-5 leading-relaxed text-slate-600">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="related-heading" className="mt-10">
        <h2 id="related-heading" className="text-2xl font-bold text-slate-900">
          Related tools
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {relatedFinal.map((t) => (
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
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}
    </article>
  );
}
