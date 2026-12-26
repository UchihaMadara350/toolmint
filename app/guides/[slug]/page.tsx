import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { guides, getGuide } from "@/lib/guides";
import { getTool } from "@/lib/tools";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `${site.url}/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${site.url}/guides/${guide.slug}`,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide || guide.sections.length === 0) notFound();

  const pageUrl = `${site.url}/guides/${guide.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    url: pageUrl,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: pageUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
      { "@type": "ListItem", position: 3, name: guide.h1, item: pageUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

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
            <Link href="/guides" className="hover:text-emerald-700 hover:underline">
              Guides
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            {guide.navTitle}
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {guide.h1}
      </h1>
      <div className="mt-4 space-y-3 text-lg leading-relaxed text-slate-600">
        {guide.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {guide.sections.map((s, i) => {
        const linkedTool = s.toolLink ? getTool(s.toolLink) : undefined;
        return (
          <section key={i} aria-labelledby={`guide-h2-${i}`} className="mt-10">
            <h2
              id={`guide-h2-${i}`}
              className="text-2xl font-bold text-slate-900"
            >
              {s.heading}
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
              {s.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
            {s.bullets && s.bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
                {s.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
            {linkedTool && (
              <p className="mt-4">
                <Link
                  href={`/tools/${linkedTool.slug}`}
                  className="inline-block rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
                >
                  Try the free {linkedTool.name} →
                </Link>
              </p>
            )}
          </section>
        );
      })}

      {guide.faqs.length > 0 && (
        <section aria-labelledby="guide-faq" className="mt-10">
          <h2 id="guide-faq" className="text-2xl font-bold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-3">
            {guide.faqs.map((f, i) => (
              <details
                key={i}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-4"
              >
                <summary className="cursor-pointer font-semibold text-slate-800">
                  {f.question}
                </summary>
                <p className="mt-2 leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {guide.relatedTools.length > 0 && (
        <section aria-labelledby="guide-related" className="mt-10">
          <h2 id="guide-related" className="text-2xl font-bold text-slate-900">
            Related tools
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {guide.relatedTools.map((tslug) => {
              const t = getTool(tslug);
              if (!t) return null;
              return (
                <li key={tslug}>
                  <Link
                    href={`/tools/${tslug}`}
                    className="block h-full rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"
                  >
                    <span className="font-semibold text-slate-800">{t.name}</span>
                    <span className="mt-1 block text-sm text-slate-500 line-clamp-2">
                      {t.shortDescription}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </article>
  );
}
