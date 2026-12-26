import ToolShell from "@/components/ToolShell";
import WhatsappLinkGenerator from "@/components/tools/WhatsappLinkGenerator";
import { toolSeo } from "@/lib/seo";

const seo = toolSeo["whatsapp-link-generator"];

export const metadata = seo.metadata;

export default function WhatsappLinkGeneratorPage() {
  return (
    <ToolShell
      slug={seo.slug}
      intro={seo.intro}
      steps={seo.steps}
      faqs={seo.faqs}
      relatedSlugs={seo.relatedSlugs}
    >
      <WhatsappLinkGenerator />
    </ToolShell>
  );
}
