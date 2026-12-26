import ToolShell from "@/components/ToolShell";
import PpfCalculator from "@/components/tools/PpfCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["ppf-calculator"];

export const metadata = seo.metadata;

export default function PpfCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <PpfCalculator />
    </ToolShell>
  );
}
