import ToolShell from "@/components/ToolShell";
import AgeCalculator from "@/components/tools/AgeCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["age-calculator"];

export const metadata = seo.metadata;

export default function AgeCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <AgeCalculator />
    </ToolShell>
  );
}
