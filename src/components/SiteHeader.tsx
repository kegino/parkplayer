import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-md border-[#E7E2D8] shadow-[0_6px_24px_-18px_rgba(20,38,28,0.25)]"
          : "bg-[#FAF7F2]/90 backdrop-blur-sm border-[#E7E2D8]/70",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-xl font-bold text-[#14261C]"
          aria-label="ParkPlayer — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logo ParkPlayer"
            title="ParkPlayer"
            width={38}
            height={38}
            decoding="async"
            className="size-9 rounded-xl object-contain transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="tracking-tight">ParkPlayer</span>
          <span className="hidden sm:inline-flex items-center rounded-full bg-[#C2410C]/10 border border-[#C2410C]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#C2410C]">
            Cód. 98653
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#4A5D52] transition-colors hover:bg-[#F2ECE1] hover:text-[#14261C]"
              activeProps={{ className: "bg-[#F2ECE1] text-[#15803D] font-semibold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura ParkPlayer"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-11 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#14261C] hover:bg-[#F2ECE1]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E7E2D8] bg-[#FAF7F2]">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#4A5D52] hover:bg-[#F2ECE1] hover:text-[#14261C]"
                activeProps={{ className: "text-[#15803D] bg-[#F2ECE1] font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura ParkPlayer"
              label="Assinar Agora"
              variant="primary"
              className="mt-3"
            />
          </nav>
        </div>
      )}
    </header>
  );
}
