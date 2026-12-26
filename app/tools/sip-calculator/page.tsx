import ToolShell from "@/components/ToolShell";
import SipCalculator from "@/components/tools/SipCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["sip-calculator"];

export const metadata = seo.metadata;

export default function SipCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <SipCalculator />
    </ToolShell>
  );
}
