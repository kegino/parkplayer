import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como funciona o ParkPlayer — Ativação com código 98653 em minutos";
const DESCRIPTION =
  "Veja passo a passo como funciona o ParkPlayer: escolha do plano ou teste grátis, ativação oficial pelo código 98653 e instalação na Smart TV, TV Box ou celular.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou peça um teste",
    d: "Decida entre Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280), ou solicite primeiro um teste grátis no WhatsApp.",
  },
  {
    n: "02",
    t: "Informe o código oficial 98653",
    d: "No atendimento ou checkout, a referência 98653 direciona sua ativação para a rota oficial de servidores do ParkPlayer.",
  },
  {
    n: "03",
    t: "Receba seus dados de acesso",
    d: "Enviamos login, senha, URL M3U e instruções ilustradas diretamente no seu WhatsApp em poucos minutos.",
  },
  {
    n: "04",
    t: "Instale o aplicativo na sua tela",
    d: "Indicamos o player ideal para Samsung, LG, Android TV, Roku, Fire Stick, TV Box, celular ou receptor MAG.",
  },
  {
    n: "05",
    t: "Carregue a grade em 4K",
    d: "Em instantes os 35.000+ canais, filmes, séries, desenhos e esportes aparecem organizados com guia de programação.",
  },
  {
    n: "06",
    t: "Conte com suporte contínuo",
    d: "Precisou ajustar legenda, configurar senha +18 ou renovar? Nosso time humano atende todos os dias no WhatsApp.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar e usar o ParkPlayer",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Como Funciona"
          title={
            <>
              Configuração guiada <span className="botanical-text">sem dor de cabeça</span>
            </>
          }
          description="Do primeiro contato no WhatsApp até o filme em 4K na tela da sala: seis etapas simples com suporte humano em cada passo."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, idx) => (
            <li key={s.n} className="editorial-card rounded-3xl p-7">
              <span
                className={
                  idx % 2 === 0
                    ? "inline-grid size-12 place-items-center rounded-full bg-[#15803D] font-display text-base font-bold text-white"
                    : "inline-grid size-12 place-items-center rounded-full bg-[#C2410C] font-display text-base font-bold text-white"
                }
              >
                {s.n}
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-[#14261C]">{s.t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação ParkPlayer (Código 98653)"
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
      </section>
    </div>
  );
}
