import ToolShell from "@/components/ToolShell";
import GstCalculator from "@/components/tools/GstCalculator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["gst-calculator"];

export const metadata = seo.metadata;

export default function GstCalculatorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <GstCalculator />
    </ToolShell>
  );
}
