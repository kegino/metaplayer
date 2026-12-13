import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos MetaPlayer — Preços a partir de R$35/mês (Código 98653)";
const DESCRIPTION =
  "Conheça os planos MetaPlayer: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais, 4K H265, futebol, filmes, séries e código 98653.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos MetaPlayer",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `MetaPlayer ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Planos MetaPlayer • Código ${ACTIVATION_CODE}`}
          title={
            <>
              Escolha o plano ideal e <span className="gradient-text">ative em minutos</span>
            </>
          }
          description="Todos os planos oferecem o catálogo completo com 35.000+ canais, filmes, séries legendadas, esportes em 4K H265 e suporte diário."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-[#DCE6EA] bg-white p-8 sm:p-10 text-center shadow-card">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Prefere testar antes ou tirar dúvidas sobre os planos?
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-muted-foreground">
            Nossa equipe ajuda você a escolher entre Mensal, Trimestral, Semestral ou Anual e libera seu teste grátis com o código {ACTIVATION_CODE}.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis MetaPlayer"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura MetaPlayer"
              label="Ir para Assinatura"
              variant="accent"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
