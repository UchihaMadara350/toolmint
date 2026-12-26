import ToolShell from "@/components/ToolShell";
import BmiCalculator from "@/components/tools/BmiCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["bmi-calculator"];

export const metadata = seo.metadata;

export default function BmiCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <BmiCalculator />
    </ToolShell>
  );
}
