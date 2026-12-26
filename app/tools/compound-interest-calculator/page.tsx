import ToolShell from "@/components/ToolShell";
import CompoundInterestCalculator from "@/components/tools/CompoundInterestCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["compound-interest-calculator"];

export const metadata = seo.metadata;

export default function CompoundInterestCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <CompoundInterestCalculator />
    </ToolShell>
  );
}
