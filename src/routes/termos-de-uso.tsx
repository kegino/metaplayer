import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — MetaPlayer";
const DESCRIPTION =
  "Termos de Uso do MetaPlayer: regras de contratação, vigência dos planos, suporte técnico e responsabilidades de utilização.";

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
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="rounded-3xl border border-[#DCE6EA] bg-white p-7 sm:p-10 shadow-card">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">Última atualização: 12 de outubro de 2026</p>

          <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">1. Aceitação dos termos</h2>
              <p className="mt-2">
                Ao solicitar um teste grátis ou contratar qualquer plano do MetaPlayer, você declara ciência e concordância integral com estes Termos de Uso e com nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">2. Objeto do serviço</h2>
              <p className="mt-2">
                O MetaPlayer disponibiliza acesso à plataforma de streaming com lista de canais, filmes, séries e eventos esportivos durante o ciclo contratado (Mensal, Trimestral, Semestral ou Anual).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">3. Uso individual e credenciais</h2>
              <p className="mt-2">
                O acesso vinculado ao código 98653 é pessoal e intransferível para o número de conexões simultâneas contratado. O compartilhamento indevido de credenciais pode causar bloqueio automático da sessão.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">4. Pagamentos e renovação</h2>
              <p className="mt-2">
                A liberação ocorre após a confirmação do pagamento no checkout oficial. Não realizamos cobrança automática sem autorização: ao final do período vigente, a renovação é opcional mediante novo pedido.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">5. Suporte técnico</h2>
              <p className="mt-2">
                Oferecemos suporte humano diário pelo WhatsApp para auxílio na instalação de aplicativos compatíveis e configuração dos protocolos M3U, MAG, HLS, MPEGTS e RTMP.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-foreground">6. Atualizações</h2>
              <p className="mt-2">
                Estes Termos de Uso podem ser atualizados a qualquer momento, passando a vigorar a partir da data de publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
