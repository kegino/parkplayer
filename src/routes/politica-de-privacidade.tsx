import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — ParkPlayer";
const DESCRIPTION =
  "Política de Privacidade do ParkPlayer: saiba como coletamos, protegemos e tratamos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="editorial-card rounded-3xl p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#14261C] sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-4 text-sm text-[#5A6B60]">Última atualização: 2026 · ParkPlayer</p>

          <div className="mt-8 space-y-6 text-[#37483E] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                1. Informações coletadas
              </h2>
              <p className="mt-2">
                O ParkPlayer coleta apenas os dados estritamente necessários para liberar o teste grátis, ativar seu plano com o código oficial 98653 e prestar suporte técnico: nome, número de WhatsApp, e-mail (quando fornecido no checkout) e confirmação de pagamento emitida pelo gateway financeiro. Dados de cartão nunca são armazenados por nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                2. Finalidade do uso
              </h2>
              <p className="mt-2">
                As informações são utilizadas exclusivamente para envio de credenciais, suporte de instalação, avisos técnicos e renovação voluntária do serviço. Não vendemos, alugamos ou compartilhamos seus dados pessoais para fins publicitários de terceiros.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais para o funcionamento do site e registros estatísticos agregados para melhoria contínua de desempenho e navegação.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                4. Seus direitos segundo a LGPD
              </h2>
              <p className="mt-2">
                Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação de tratamento, correção ou exclusão de seus dados a qualquer momento pelo nosso canal oficial.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#14261C] sm:text-2xl">
                5. Contato do encarregado
              </h2>
              <p className="mt-2">
                Para dúvidas ou solicitações sobre privacidade, fale diretamente pelo WhatsApp oficial do ParkPlayer: {WHATSAPP_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
