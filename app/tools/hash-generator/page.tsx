import ToolShell from "@/components/ToolShell";
import HashGenerator from "@/components/tools/HashGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["hash-generator"];

export const metadata = seo.metadata;

export default function HashGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <HashGenerator />
    </ToolShell>
  );
}
