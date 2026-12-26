import ToolShell from "@/components/ToolShell";
import WordCounter from "@/components/tools/WordCounter";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["word-counter"];

export const metadata = seo.metadata;

export default function WordCounterPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <WordCounter />
    </ToolShell>
  );
}
