import ToolShell from "@/components/ToolShell";
import PercentageCalculator from "@/components/tools/PercentageCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["percentage-calculator"];

export const metadata = seo.metadata;

export default function PercentageCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <PercentageCalculator />
    </ToolShell>
  );
}
