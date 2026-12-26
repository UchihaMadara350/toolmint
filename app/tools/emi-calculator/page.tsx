import ToolShell from "@/components/ToolShell";
import EmiCalculator from "@/components/tools/EmiCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["emi-calculator"];

export const metadata = seo.metadata;

export default function EmiCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <EmiCalculator />
    </ToolShell>
  );
}
