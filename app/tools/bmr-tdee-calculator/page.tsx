import ToolShell from "@/components/ToolShell";
import BmrTdeeCalculator from "@/components/tools/BmrTdeeCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["bmr-tdee-calculator"];

export const metadata = seo.metadata;

export default function BmrTdeeCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <BmrTdeeCalculator />
    </ToolShell>
  );
}
