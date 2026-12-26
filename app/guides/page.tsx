import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Free How-To Guides – EMI, SIP & Image Tips",
  description:
    "Practical free guides: how home loan EMI works in India, SIP vs lump sum investing, and how to compress images without losing quality. Plain language, real numbers.",
  keywords: ["how to guides", "home loan emi guide", "sip vs lump sum", "compress images guide"],
  alternates: { canonical: `${site.url}/guides` },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ToolMint Guides",
  url: `${site.url}/guides`,
  description: "Practical how-to guides that go with ToolMint's free online tools.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: guides.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.h1,
      url: `${site.url}/guides/${g.slug}`,
    })),
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-emerald-700 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            Guides
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        How-to guides
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Short, practical guides that go with our free tools — written in plain
        language, with Indian examples and real numbers you can check yourself.
      </p>

      <div className="mt-8 grid gap-4">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="block rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-sm"
          >
            <h2 className="text-xl font-bold text-slate-900">{g.h1}</h2>
            <p className="mt-2 leading-relaxed text-slate-600 line-clamp-3">
              {g.description}
            </p>
            <span className="mt-3 inline-block text-sm font-semibold text-emerald-700">
              Read the guide →
            </span>
          </Link>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
    </div>
  );
}
