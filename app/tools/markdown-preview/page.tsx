import ToolShell from "@/components/ToolShell";
import MarkdownPreview from "@/components/tools/MarkdownPreview";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["markdown-preview"];

export const metadata = seo.metadata;

export default function MarkdownPreviewPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <MarkdownPreview />
    </ToolShell>
  );
}
