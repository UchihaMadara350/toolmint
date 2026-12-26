import ToolShell from "@/components/ToolShell";
import PasswordGenerator from "@/components/tools/PasswordGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["password-generator"];

export const metadata = seo.metadata;

export default function PasswordGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <PasswordGenerator />
    </ToolShell>
  );
}
