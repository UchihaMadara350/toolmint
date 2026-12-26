import ToolShell from "@/components/ToolShell";
import JsonFormatter from "@/components/tools/JsonFormatter";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["json-formatter"];

export const metadata = seo.metadata;

export default function JsonFormatterPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <JsonFormatter />
    </ToolShell>
  );
}
