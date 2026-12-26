import ToolShell from "@/components/ToolShell";
import UrlEncoderDecoder from "@/components/tools/UrlEncoderDecoder";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["url-encoder-decoder"];

export const metadata = seo.metadata;

export default function UrlEncoderDecoderPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <UrlEncoderDecoder />
    </ToolShell>
  );
}
