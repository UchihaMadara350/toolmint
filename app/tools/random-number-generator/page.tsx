import ToolShell from "@/components/ToolShell";
import RandomNumberGenerator from "@/components/tools/RandomNumberGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["random-number-generator"];

export const metadata = seo.metadata;

export default function RandomNumberGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <RandomNumberGenerator />
    </ToolShell>
  );
}
