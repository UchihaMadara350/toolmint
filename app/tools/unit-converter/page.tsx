import ToolShell from "@/components/ToolShell";
import UnitConverter from "@/components/tools/UnitConverter";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["unit-converter"];

export const metadata = seo.metadata;

export default function UnitConverterPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <UnitConverter />
    </ToolShell>
  );
}
