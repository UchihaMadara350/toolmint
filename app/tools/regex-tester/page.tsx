import ToolShell from "@/components/ToolShell";
import RegexTester from "@/components/tools/RegexTester";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["regex-tester"];

export const metadata = seo.metadata;

export default function RegexTesterPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <RegexTester />
    </ToolShell>
  );
}
