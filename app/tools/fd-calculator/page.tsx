import ToolShell from "@/components/ToolShell";
import FdCalculator from "@/components/tools/FdCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["fd-calculator"];

export const metadata = seo.metadata;

export default function FdCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <FdCalculator />
    </ToolShell>
  );
}
