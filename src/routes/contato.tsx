import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato ParkPlayer — Atendimento humano pelo WhatsApp (Código 98653)";
const DESCRIPTION =
  "Fale com a equipe do ParkPlayer pelo WhatsApp +55 62 98265-8713. Atendimento diário para teste grátis, ativação com código 98653, suporte técnico e renovação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "ParkPlayer",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Contato ParkPlayer"
          title={
            <>
              Fale direto com <span className="botanical-text">nosso atendimento</span>
            </>
          }
          description="Atendimento humano todos os dias pelo WhatsApp, sem robôs intermináveis. Escolha abaixo o assunto e comece a conversa."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Solicite seu teste gratuito ou tire dúvidas antes de ativar seu plano com o código 98653.",
              k: "Teste e Assinatura ParkPlayer",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Renove seu plano Mensal, Trimestral, Semestral ou Anual mantendo sua lista e favoritos.",
              k: "Renovação ParkPlayer",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Ajuda rápida para configurar Smart TV, TV Box, Fire Stick, celular ou controle parental +18.",
              k: "Suporte Técnico ParkPlayer",
            },
          ].map(({ icon: Icon, t, d, k }, idx) => (
            <article key={t} className="editorial-card flex flex-col rounded-3xl p-7">
              <div
                className={
                  idx === 1
                    ? "grid size-12 place-items-center rounded-2xl bg-[#C2410C]/12 text-[#C2410C]"
                    : "grid size-12 place-items-center rounded-2xl bg-[#15803D]/12 text-[#15803D]"
                }
              >
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#14261C]">{t}</h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5D52]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[#E7E2D8] bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-[#4A5D52]">
            Atendimento humano · Todos os dias · Código Oficial 98653
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#14261C] sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
