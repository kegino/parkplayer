import { Star, ShieldCheck } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="bg-[#FAF7F2] pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-3xl border border-[#E7E2D8] bg-[#0F1F17] shadow-[0_28px_72px_-30px_rgba(20,38,28,0.45)]">
          <img
            src={heroBg}
            alt="Sala aconchegante com Smart TV exibindo filmes, esportes e canais em 4K pelo ParkPlayer"
            title="ParkPlayer — Cinema, esportes e canais em 4K para toda a família"
            width={1920}
            height={1080}
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0C1A13]/85 via-[#0F1F17]/78 to-[#0B1710]/92"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(194,65,12,0.22),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(21,128,61,0.26),transparent_52%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-22 md:py-24">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2410C] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Código Oficial: 98653
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#22C55E] animate-pulse" aria-hidden="true" />
                Servidores 4K ativos — liberação imediata
              </span>
            </div>

            <h1 className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl">
              ParkPlayer — TV, filmes e esportes{" "}
              <span className="text-[#FDE68A]">sem travar em 4K</span> para toda a casa
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E5E7EB] sm:text-xl">
              Mais de <strong className="text-white">35.000 canais</strong> ao vivo, catálogo completo de filmes e séries, futebol e desenhos infantis. Ative com o código{" "}
              <strong className="text-white">98653</strong> e comece com planos a partir de{" "}
              <strong className="text-[#FDE68A]">R$35/mês</strong>.
            </p>

            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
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

            <div className="mt-9 flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-black/30 px-6 py-3.5 backdrop-blur-md sm:flex-row sm:gap-4">
              <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4.5 fill-[#FBBF24] text-[#FBBF24]" aria-hidden="true" />
                ))}
                <span className="ml-2 text-sm font-bold text-white">4,9/5</span>
              </div>
              <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
              <p className="text-sm text-[#E5E7EB]">
                Mais de <strong className="text-white">6.900 famílias atendidas</strong> com suporte humano no Brasil
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
