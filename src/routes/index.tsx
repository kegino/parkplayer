import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Sparkles,
  ArrowRight,
  Clock,
  Lock,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "ParkPlayer — 35.000+ canais em 4K sem travar (Código 98653)";
const DESCRIPTION =
  "ParkPlayer com código oficial 98653: mais de 35.000 canais ao vivo, filmes, séries, desenhos e esportes em 4K. Planos a partir de R$35 e teste grátis pelo WhatsApp.";

const BENEFITS = [
  {
    icon: Zap,
    tone: "forest" as const,
    title: "Fluidez H265 sem travar",
    desc: "Servidores com compressão H265 e rotas brasileiras dedicadas garantem imagem estável mesmo em horários de pico.",
  },
  {
    icon: Tv,
    tone: "terracotta" as const,
    title: "35.000+ canais organizados",
    desc: "Emissoras abertas, fechadas, notícias, variedades e regionais em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    tone: "forest" as const,
    title: "Cinema e séries em casa",
    desc: "Catálogo sob demanda atualizado toda semana com opções dubladas e legendadas para toda a família.",
  },
  {
    icon: Trophy,
    tone: "terracotta" as const,
    title: "Futebol e esportes ao vivo",
    desc: "Brasileirão, Libertadores, Champions, NBA, Fórmula 1, UFC e canais pay-per-view prontos para o jogo.",
  },
  {
    icon: Lock,
    tone: "forest" as const,
    title: "Espaço kids e senha +18",
    desc: "Desenhos em destaque para as crianças e categoria Adulto (+18) protegida por PIN parental.",
  },
  {
    icon: Headphones,
    tone: "terracotta" as const,
    title: "Suporte humano diário",
    desc: "Atendimento direto no WhatsApp para instalar na Smart TV, TV Box, Fire Stick ou celular com o código 98653.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Escolha o plano ou peça seu teste",
    desc: "Selecione entre Mensal, Trimestral, Semestral ou Anual — ou solicite primeiro um teste grátis pelo WhatsApp.",
  },
  {
    n: "02",
    title: "Ative com o código oficial 98653",
    desc: "Após a confirmação via Pix, cartão ou boleto, você recebe usuário, senha e lista M3U em poucos minutos.",
  },
  {
    n: "03",
    title: "Sintonize em qualquer tela",
    desc: "Insira os dados no aplicativo da sua Smart TV, TV Box, celular ou receptor MAG e aproveite em 4K.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "ParkPlayer — Assinatura IPTV Código 98653",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "ParkPlayer" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "6914",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `ParkPlayer ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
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
          "@type": "ItemList",
          name: "Guias recentes do Blog ParkPlayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Organic Benefit Blocks */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por que ParkPlayer"
            title={
              <>
                Entretenimento acolhedor e estável <span className="botanical-text">para cada sala</span>
              </>
            }
            description="Estrutura pensada para quem quer ligar a TV depois do trabalho, reunir a família no fim de semana e assistir sem quedas."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, tone, title, desc }) => (
              <article
                key={title}
                className="editorial-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#15803D]/35"
              >
                <div
                  className={
                    tone === "forest"
                      ? "grid size-12 place-items-center rounded-2xl bg-[#15803D]/12 text-[#15803D]"
                      : "grid size-12 place-items-center rounded-2xl bg-[#C2410C]/12 text-[#C2410C]"
                  }
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#14261C]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2x2 Cozy Editorial Pricing */}
      <section id="planos" className="border-y border-[#E7E2D8] bg-[#F2ECE1]/65 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos ParkPlayer · Código 98653"
            title="Planos transparentes para o ritmo da sua família"
            description="Todos os quatro planos entregam os mesmos 35.000+ canais, filmes, séries, esportes em 4K e suporte humano — você escolhe apenas o período ideal."
          />

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-between gap-4 rounded-3xl border border-[#E7E2D8] bg-white px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3 text-sm text-[#37483E]">
              <ShieldCheck className="size-5 shrink-0 text-[#15803D]" aria-hidden="true" />
              <span>
                Compatível com <strong>M3U, MAG, HLS, MPEGTS e RTMP</strong> em Smart TV, TV Box, Fire Stick e celular.
              </span>
            </div>
            <Link
              to="/planos"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:underline"
            >
              Comparar planos completos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Numbered 3-Step Horizontal Timeline */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Como funciona"
            title="Do WhatsApp à sua tela em 3 passos simples"
            description="Sem formulários longos nem contratos complicados. Você testa, escolhe e começa a assistir em poucos minutos."
          />

          <div className="relative mx-auto mt-14 max-w-5xl">
            <div
              className="pointer-events-none absolute top-9 right-16 left-16 hidden h-0.5 bg-[#E7E2D8] md:block"
              aria-hidden="true"
            />
            <ol className="grid gap-6 md:grid-cols-3">
              {STEPS.map((s, idx) => (
                <li
                  key={s.n}
                  className="editorial-card relative flex flex-col rounded-3xl p-7 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        idx === 1
                          ? "grid size-12 place-items-center rounded-full bg-[#C2410C] font-display text-base font-bold text-white shadow-sm"
                          : "grid size-12 place-items-center rounded-full bg-[#15803D] font-display text-base font-bold text-white shadow-sm"
                      }
                    >
                      {s.n}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6B60]">
                      Passo {idx + 1} de 3
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#14261C]">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52]">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Warm Forest Editorial CTA Card */}
      <section className="py-8 sm:py-12">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-[#14261C] px-7 py-12 text-center text-white shadow-[0_24px_60px_-28px_rgba(20,38,28,0.55)] sm:px-14 sm:py-16">
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,128,61,0.35),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.3),transparent_50%)]"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Teste gratuito liberado
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                Experimente o ParkPlayer antes de decidir
              </h2>
              <p className="mt-4 text-base text-[#E5E7EB] sm:text-lg">
                Peça seu teste pelo WhatsApp usando o código oficial <strong className="text-white">98653</strong>, avalie a qualidade em 4K na sua TV e assine só depois de aprovar.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis ParkPlayer (Código 98653)"
                  label="Fazer Teste"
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
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Tudo o que você precisa saber sobre o ParkPlayer"
            description="Respostas claras sobre o código 98653, aparelhos compatíveis, velocidade de internet e suporte."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#4A5D52]">
              Quer ver mais detalhes?{" "}
              <Link to="/faq" className="font-semibold text-[#15803D] hover:underline">
                Acesse a página completa de FAQ
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#C2410C] hover:underline">
                fale com nosso atendimento
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Blog Editorial Highlights */}
      <section className="border-t border-[#E7E2D8] bg-[#F2ECE1]/50 py-16 sm:py-22">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Blog ParkPlayer"
              title="Guias práticos para sua TV"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:underline"
            >
              Ver todos os 5 artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group editorial-card flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-[#15803D]/40"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F2ECE1]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#14261C] group-hover:text-[#15803D] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#4A5D52] line-clamp-2">{post.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#5A6B60]">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
