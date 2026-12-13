import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos ParkPlayer — Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280";
const DESCRIPTION =
  "Confira os planos ParkPlayer com código oficial 98653: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais em 4K, filmes, séries e esportes.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos ParkPlayer",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `ParkPlayer ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos ParkPlayer · Código 98653"
          title={
            <>
              Escolha a duração ideal <span className="botanical-text">para a sua família</span>
            </>
          }
          description="O catálogo completo com 35.000+ canais, filmes, séries, desenhos e esportes em 4K é o mesmo em todos os planos. Compare a economia por mês abaixo."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-5xl rounded-3xl border border-[#E7E2D8] bg-white p-8 sm:p-10 text-center shadow-sm">
          <h2 className="font-display text-2xl font-bold text-[#14261C] sm:text-3xl">
            Quer validar na sua TV antes de assinar?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#4A5D52]">
            Fale com nossa equipe no WhatsApp citando o código <strong>98653</strong> para receber um teste grátis em minutos ou siga direto para a assinatura.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis ParkPlayer"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura ParkPlayer"
              label="Assinar Agora"
              variant="terracotta"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
