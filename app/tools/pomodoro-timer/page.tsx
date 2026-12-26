import ToolShell from "@/components/ToolShell";
import PomodoroTimer from "@/components/tools/PomodoroTimer";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["pomodoro-timer"];

export const metadata = seo.metadata;

export default function PomodoroTimerPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <PomodoroTimer />
    </ToolShell>
  );
}
