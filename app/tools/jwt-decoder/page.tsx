import ToolShell from "@/components/ToolShell";
import JwtDecoder from "@/components/tools/JwtDecoder";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["jwt-decoder"];

export const metadata = seo.metadata;

export default function JwtDecoderPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <JwtDecoder />
    </ToolShell>
  );
}
