import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ ParkPlayer — Perguntas frequentes sobre o código 98653 e planos";
const DESCRIPTION =
  "Tire suas dúvidas sobre o ParkPlayer: como usar o código oficial 98653, aparelhos compatíveis, qualidade 4K H265, controle parental, teste grátis e renovação.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="FAQ ParkPlayer"
          title={
            <>
              Perguntas <span className="botanical-text">frequentes</span>
            </>
          }
          description="Respostas diretas sobre ativação com código 98653, estabilidade em 4K, aparelhos compatíveis e suporte."
        />

        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton
            keyword="Dúvidas ParkPlayer"
            label="Tirar dúvida no WhatsApp"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
