import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis ParkPlayer — Experimente antes de assinar (Código 98653)";
const DESCRIPTION =
  "Solicite seu teste grátis do ParkPlayer pelo WhatsApp. Avalie 35.000+ canais em 4K, filmes, séries e futebol ao vivo sem travar e sem precisar de cartão.";

const INCLUDES = [
  "Liberação rápida direto pelo WhatsApp",
  "Acesso a mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes e séries atualizados (dublados e legendados)",
  "Esportes ao vivo, futebol nacional e internacional",
  "Desenhos infantis e proteção por senha para Adulto (+18)",
  "Compatível com Smart TV, Fire Stick, TV Box, Android, iOS e MAG",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Teste ParkPlayer · Código 98653"
              title={
                <>
                  Comprove a qualidade <span className="botanical-text">na sua própria TV</span>
                </>
              }
              description="Antes de escolher seu plano, teste gratuitamente na sua conexão de internet. Sem cadastro longo e sem pedir cartão de crédito."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#37483E]">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis ParkPlayer (Código 98653)"
                label="Solicitar Teste Grátis"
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

          <aside className="rounded-3xl bg-[#14261C] p-8 text-white shadow-[0_24px_60px_-28px_rgba(20,38,28,0.45)] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2410C] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Código Oficial: 98653
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              Como liberar em 3 passos rápidos
            </h2>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-[#E5E7EB]">
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#15803D] text-xs font-bold text-white">
                  1
                </span>
                <span>
                  Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para iniciar a conversa já preenchida no WhatsApp.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#C2410C] text-xs font-bold text-white">
                  2
                </span>
                <span>
                  Informe qual aparelho você usa (Smart TV Samsung/LG, Android TV, Fire Stick, Roku ou celular).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#15803D] text-xs font-bold text-white">
                  3
                </span>
                <span>
                  Receba o acesso de teste com o código <strong className="text-white">98653</strong> e valide imagem 4K, canais e catálogo VOD na hora.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
