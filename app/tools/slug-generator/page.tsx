import ToolShell from "@/components/ToolShell";
import SlugGenerator from "@/components/tools/SlugGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["slug-generator"];

export const metadata = seo.metadata;

export default function SlugGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <SlugGenerator />
    </ToolShell>
  );
}
