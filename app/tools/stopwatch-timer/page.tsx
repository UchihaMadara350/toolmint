import ToolShell from "@/components/ToolShell";
import StopwatchTimer from "@/components/tools/StopwatchTimer";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["stopwatch-timer"];

export const metadata = seo.metadata;

export default function StopwatchTimerPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <StopwatchTimer />
    </ToolShell>
  );
}
