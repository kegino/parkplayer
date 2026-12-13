import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — ParkPlayer";
const DESCRIPTION =
  "Termos de Uso do ParkPlayer: condições de contratação dos planos, uso responsável das credenciais, suporte e renovação.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="editorial-card rounded-3xl p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#14261C] sm:text-5xl">
            Termos de Uso
          </h1>
          <p className="mt-4 text-sm text-[#5A6B60]">Última atualização: 2026 · ParkPlayer</p>

          <div className="mt-8 space-y-6 text-[#37483E] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                1. Aceitação dos termos
              </h2>
              <p className="mt-2">
                Ao solicitar um teste grátis ou contratar qualquer plano do ParkPlayer (Mensal, Trimestral, Semestral ou Anual), você concorda integralmente com estes Termos de Uso e com nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                2. Descrição do serviço
              </h2>
              <p className="mt-2">
                O ParkPlayer fornece acesso digital a listas e fluxos de streaming compatíveis com os protocolos M3U, MAG, HLS, MPEGTS e RTMP, durante a vigência exata do plano contratado com o código oficial 98653.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                3. Uso das credenciais
              </h2>
              <p className="mt-2">
                Os dados de acesso são pessoais e vinculados ao limite de telas simultâneas contratado. O compartilhamento indevido de credenciais com terceiros pode causar bloqueio automático por segurança.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                4. Pagamento e renovação
              </h2>
              <p className="mt-2">
                A ativação ocorre após a confirmação do pagamento via gateway oficial. Os planos não possuem renovação automática surpresa: a continuidade depende da solicitação do cliente ao término do período.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                5. Suporte técnico
              </h2>
              <p className="mt-2">
                O suporte humano funciona diariamente pelo WhatsApp para orientar instalação de aplicativos, configuração de qualidade H265 e proteção parental da área Adulto (+18).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                6. Atualizações deste documento
              </h2>
              <p className="mt-2">
                Podemos atualizar estes termos periodicamente para refletir melhorias operacionais. A versão vigente estará sempre publicada nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
