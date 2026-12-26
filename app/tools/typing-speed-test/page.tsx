import ToolShell from "@/components/ToolShell";
import TypingSpeedTest from "@/components/tools/TypingSpeedTest";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["typing-speed-test"];

export const metadata = seo.metadata;

export default function TypingSpeedTestPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <TypingSpeedTest />
    </ToolShell>
  );
}
