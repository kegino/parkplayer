import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyEquivalent: string;
  familyNote: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e programação infantil",
  "Adulto (+18) protegido por senha",
  "Conteúdos Legendados e Dublados",
  "Sem Travamentos — codec H265",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Código oficial de ativação 98653",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 Mês de acesso",
    monthlyEquivalent: "R$35,00/mês",
    familyNote: "Ideal para começar sem compromisso",
    keyword: "Plano Mensal ParkPlayer (R$35)",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 Meses de acesso",
    monthlyEquivalent: "R$30,00/mês — economize R$15",
    familyNote: "Ótimo equilíbrio para o trimestre",
    keyword: "Plano Trimestral ParkPlayer (R$90)",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 Meses de acesso",
    monthlyEquivalent: "R$28,33/mês — economize R$40",
    familyNote: "Seis meses de programação contínua",
    keyword: "Plano Semestral ParkPlayer (R$170)",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "1 Ano (12 Meses) de acesso",
    monthlyEquivalent: "R$23,33/mês — economize R$140",
    familyNote: "Melhor valor por mês para a família",
    keyword: "Plano Anual ParkPlayer (R$280)",
    featured: true,
    badge: "Melhor custo-benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 border transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "bg-[#F3FAF5] border-[#15803D] shadow-[0_20px_50px_-24px_rgba(21,128,61,0.32)]"
          : "bg-white border-[#E7E2D8] shadow-[0_10px_30px_-20px_rgba(20,38,28,0.12)] hover:border-[#15803D]/40",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 rounded-full bg-[#C2410C] px-3.5 py-1 text-xs font-bold text-white shadow-sm">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <div>
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E2D8] pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              ParkPlayer · {plan.period}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#14261C] sm:text-3xl">
              Plano {plan.name}
            </h3>
            <p className="mt-1 text-sm text-[#4A5D52]">{plan.familyNote}</p>
          </div>

          <div className="text-left sm:text-right">
            <span className="font-display text-4xl font-bold tracking-tight text-[#14261C] sm:text-5xl">
              {plan.price}
            </span>
            <p className="mt-1 text-xs font-semibold text-[#15803D]">{plan.monthlyEquivalent}</p>
          </div>
        </header>

        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 text-sm">
          {PLAN_FEATURES.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-[#15803D]/12 text-[#15803D]">
                <Check className="size-3" aria-hidden="true" />
              </span>
              <span className="text-[#37483E] leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "terracotta" : "primary"}
          className="flex-1"
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} ParkPlayer`}
          label="Fazer Teste"
          variant="ghost"
          className="sm:w-auto"
        />
      </div>
    </article>
  );
}
