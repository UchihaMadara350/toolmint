import ToolShell from "@/components/ToolShell";
import HraCalculator from "@/components/tools/HraCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["hra-calculator"];

export const metadata = seo.metadata;

export default function HraCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <HraCalculator />
    </ToolShell>
  );
}
