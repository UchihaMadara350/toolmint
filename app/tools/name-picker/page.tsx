import ToolShell from "@/components/ToolShell";
import NamePicker from "@/components/tools/NamePicker";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["name-picker"];

export const metadata = seo.metadata;

export default function NamePickerPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <NamePicker />
    </ToolShell>
  );
}
