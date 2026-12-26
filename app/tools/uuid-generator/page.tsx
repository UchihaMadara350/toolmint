import ToolShell from "@/components/ToolShell";
import UuidGenerator from "@/components/tools/UuidGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["uuid-generator"];

export const metadata = seo.metadata;

export default function UuidGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <UuidGenerator />
    </ToolShell>
  );
}
