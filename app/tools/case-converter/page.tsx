import ToolShell from "@/components/ToolShell";
import CaseConverter from "@/components/tools/CaseConverter";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["case-converter"];

export const metadata = seo.metadata;

export default function CaseConverterPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <CaseConverter />
    </ToolShell>
  );
}
