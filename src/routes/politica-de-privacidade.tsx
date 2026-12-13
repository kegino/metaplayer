import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — MetaPlayer";
const DESCRIPTION =
  "Política de Privacidade do MetaPlayer: como coletamos, protegemos e tratamos seus dados pessoais em conformidade com a LGPD.";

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
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="rounded-3xl border border-[#DCE6EA] bg-white p-7 sm:p-10 shadow-card">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">Última atualização: 12 de outubro de 2026</p>

          <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">1. Dados coletados</h2>
              <p className="mt-2">
                O MetaPlayer coleta exclusivamente os dados mínimos indispensáveis para liberar e manter seu acesso: nome de contato, número de WhatsApp, e-mail (quando informado no checkout) e confirmação de pagamento fornecida pelo gateway parceiro. Dados de cartão de crédito nunca são armazenados em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">2. Finalidade de uso</h2>
              <p className="mt-2">
                Utilizamos suas informações apenas para envio de credenciais, ativação pelo código 98653, renovação de assinatura e atendimento técnico. Não vendemos nem compartilhamos seus dados pessoais com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">3. Cookies e métricas</h2>
              <p className="mt-2">
                Utilizamos cookies essenciais de navegação e métricas agregadas anônimas para garantir o desempenho e a segurança do site metaplayer.website.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">4. Direitos do titular (LGPD)</h2>
              <p className="mt-2">
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação, correção ou exclusão dos seus dados a qualquer momento pelo nosso canal oficial de atendimento.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">5. Canal de contato</h2>
              <p className="mt-2">
                Para esclarecimentos sobre privacidade ou solicitações relacionadas aos seus dados, entre em contato pelo WhatsApp {WHATSAPP_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
