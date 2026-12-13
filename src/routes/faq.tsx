import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "FAQ MetaPlayer — Perguntas frequentes sobre planos e código 98653";
const DESCRIPTION =
  "Tire todas as suas dúvidas sobre o MetaPlayer: código 98653, dispositivos compatíveis, qualidade 4K H265, internet mínima, teste grátis e planos.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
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
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Ajuda"
          title={
            <>
              Perguntas <span className="gradient-text">frequentes</span>
            </>
          }
          description="Respostas rápidas sobre o funcionamento do MetaPlayer, protocolos suportados e contratação."
        />
        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>
        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Dúvidas MetaPlayer"
            label="Falar com o suporte"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura MetaPlayer"
            label="Assinar Agora"
            variant="accent"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
