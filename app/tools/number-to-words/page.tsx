import ToolShell from "@/components/ToolShell";
import NumberToWords from "@/components/tools/NumberToWords";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["number-to-words"];

export const metadata = seo.metadata;

export default function NumberToWordsPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <NumberToWords />
    </ToolShell>
  );
}
