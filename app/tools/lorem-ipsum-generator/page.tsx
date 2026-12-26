import ToolShell from "@/components/ToolShell";
import LoremIpsumGenerator from "@/components/tools/LoremIpsumGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["lorem-ipsum-generator"];

export const metadata = seo.metadata;

export default function LoremIpsumGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <LoremIpsumGenerator />
    </ToolShell>
  );
}
