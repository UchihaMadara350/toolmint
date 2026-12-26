import ToolShell from "@/components/ToolShell";
import DiffChecker from "@/components/tools/DiffChecker";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["diff-checker"];

export const metadata = seo.metadata;

export default function DiffCheckerPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <DiffChecker />
    </ToolShell>
  );
}
