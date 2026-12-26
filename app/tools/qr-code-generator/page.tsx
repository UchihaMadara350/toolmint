import ToolShell from "@/components/ToolShell";
import QrCodeGenerator from "@/components/tools/QrCodeGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["qr-code-generator"];

export const metadata = seo.metadata;

export default function QrCodeGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <QrCodeGenerator />
    </ToolShell>
  );
}
