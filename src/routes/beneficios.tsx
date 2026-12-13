import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do ParkPlayer — Qualidade 4K e 35.000+ canais sem travar";
const DESCRIPTION =
  "Conheça os benefícios do ParkPlayer (código 98653): 35.000+ canais, 4K H265 sem travamentos, filmes, séries, desenhos, esportes e suporte humano.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Estabilidade com codec H265",
    d: "Transmissões otimizadas para entregar resolução 4K e Full HD com menor consumo de banda e sem travamentos.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade nacional e internacional com jornalismo, variedades, filmes, cultura, infantil e programação regional.",
  },
  {
    icon: Film,
    t: "Filmes e séries atualizados",
    d: "Biblioteca sob demanda organizada por categorias, com títulos dublados em português e versões legendadas.",
  },
  {
    icon: Trophy,
    t: "Futebol e esportes completos",
    d: "Campeonatos nacionais e europeus, lutas, automobilismo, basquete e canais esportivos dedicados em alta definição.",
  },
  {
    icon: MonitorPlay,
    t: "Multitelas e dispositivos",
    d: "Roda em Smart TV (Samsung, LG, Android TV, Roku), TV Box, Fire Stick, celulares Android e iOS, PC e MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Compatibilidade ampla com os principais formatos e protocolos de reprodução de vídeo disponíveis hoje.",
  },
  {
    icon: Wifi,
    t: "Rotas preparadas para picos",
    d: "Balanceamento inteligente mantém a qualidade contínua mesmo em finais de campeonato e fins de semana.",
  },
  {
    icon: ShieldCheck,
    t: "Controle parental (+18) com senha",
    d: "Área infantil bem separada e bloqueio por PIN na categoria Adulto (+18) para tranquilidade em casa.",
  },
  {
    icon: Headphones,
    t: "Atendimento humano diário",
    d: "Equipe real no WhatsApp todos os dias para orientar instalação, ajustes de aplicativo e renovação com código 98653.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Benefícios ParkPlayer"
          title={
            <>
              Tudo o que torna o ParkPlayer <span className="botanical-text">referência em casa</span>
            </>
          }
          description="Infraestrutura técnica sólida, variedade para todas as idades e acompanhamento próximo pelo WhatsApp."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }, idx) => (
            <article
              key={t}
              className="editorial-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#15803D]/35"
            >
              <div
                className={
                  idx % 2 === 0
                    ? "grid size-12 place-items-center rounded-2xl bg-[#15803D]/12 text-[#15803D]"
                    : "grid size-12 place-items-center rounded-2xl bg-[#C2410C]/12 text-[#C2410C]"
                }
              >
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#14261C]">{t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#14261C] p-10 text-center text-white sm:p-14">
          <Sparkles className="mx-auto size-8 text-[#FDE68A]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Teste o ParkPlayer na sua Smart TV hoje mesmo
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#E5E7EB]">
            Solicite o acesso experimental sem custo pelo WhatsApp com o código oficial 98653 e comprove na prática.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste ParkPlayer"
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
      </section>
    </div>
  );
}
