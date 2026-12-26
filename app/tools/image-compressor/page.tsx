import ToolShell from "@/components/ToolShell";
import ImageCompressor from "@/components/tools/ImageCompressor";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["image-compressor"];

export const metadata = seo.metadata;

export default function ImageCompressorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <ImageCompressor />
    </ToolShell>
  );
}
