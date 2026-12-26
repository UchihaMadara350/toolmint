import ToolShell from "@/components/ToolShell";
import DiscountCalculator from "@/components/tools/DiscountCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["discount-calculator"];

export const metadata = seo.metadata;

export default function DiscountCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <DiscountCalculator />
    </ToolShell>
  );
}
