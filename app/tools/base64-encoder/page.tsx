import ToolShell from "@/components/ToolShell";
import Base64Encoder from "@/components/tools/Base64Encoder";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["base64-encoder"];

export const metadata = seo.metadata;

export default function Base64EncoderPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <Base64Encoder />
    </ToolShell>
  );
}
