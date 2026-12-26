import ToolShell from "@/components/ToolShell";
import DateCalculator from "@/components/tools/DateCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["date-calculator"];

export const metadata = seo.metadata;

export default function DateCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <DateCalculator />
    </ToolShell>
  );
}
