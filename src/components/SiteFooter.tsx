import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[#E7E2D8] bg-[#F2ECE1]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold text-[#14261C]">
            <img
              src="/logo.webp"
              alt="Logo ParkPlayer"
              title="ParkPlayer"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-xl object-contain transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>ParkPlayer</span>
            <span className="rounded-full bg-white border border-[#E7E2D8] px-2.5 py-0.5 text-xs font-semibold text-[#C2410C]">
              Cód. 98653
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4A5D52]">
            ParkPlayer leva mais de 35.000 canais ao vivo, filmes, séries, esportes e programação infantil em 4K para a sala da sua casa, com ativação pelo código oficial 98653 e atendimento humano no WhatsApp ({WHATSAPP_DISPLAY}).
          </p>
          <div className="mt-6">
            <WhatsAppButton keyword="ParkPlayer" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#14261C] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4A5D52]">
            <li><Link to="/planos" className="hover:text-[#15803D] transition-colors">Planos ParkPlayer</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#15803D] transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#15803D] transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-[#15803D] transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-[#15803D] transition-colors">Blog ParkPlayer</Link></li>
            <li><Link to="/faq" className="hover:text-[#15803D] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#14261C] uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4A5D52]">
            <li><Link to="/contato" className="hover:text-[#15803D] transition-colors">Contato</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#15803D] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#15803D] transition-colors">Termos de Uso</Link></li>
            <li><span className="text-xs text-[#5A6B60]">Código oficial: 98653</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E7E2D8]">
        <div className="container-page py-6 flex flex-col items-center justify-between gap-2 text-xs text-[#4A5D52] sm:flex-row">
          <span>© {year} ParkPlayer (parkplayer.site). Todos os direitos reservados.</span>
          <span>Atendimento diário pelo WhatsApp: {WHATSAPP_DISPLAY}</span>
        </div>
      </div>
    </footer>
  );
}
