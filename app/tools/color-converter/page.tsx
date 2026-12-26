import ToolShell from "@/components/ToolShell";
import ColorConverter from "@/components/tools/ColorConverter";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["color-converter"];

export const metadata = seo.metadata;

export default function ColorConverterPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <ColorConverter />
    </ToolShell>
  );
}
