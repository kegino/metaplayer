import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato MetaPlayer — Suporte humano pelo WhatsApp";
const DESCRIPTION =
  "Fale com a equipe oficial do MetaPlayer pelo WhatsApp +55 62 98265-8713. Atendimento todos os dias para teste grátis, código 98653, assinatura e suporte técnico.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "MetaPlayer",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a <span className="gradient-text">equipe MetaPlayer</span>
            </>
          }
          description="Suporte humano todos os dias pelo WhatsApp. Selecione o assunto abaixo para iniciar o atendimento já direcionado."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura & Teste Grátis",
              d: `Quer experimentar sem custo ou ativar sua assinatura com o código ${ACTIVATION_CODE}?`,
              k: "Assinatura e Teste MetaPlayer",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Renove seu plano Mensal, Trimestral, Semestral ou Anual mantendo sua lista e favoritos.",
              k: "Renovação MetaPlayer",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Ajuda rápida para configurar Smart TV, TV Box, Fire Stick ou alternar entre HLS e MPEGTS.",
              k: "Suporte Técnico MetaPlayer",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="flex flex-col rounded-2xl border border-[#DCE6EA] bg-white p-7 shadow-card"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
              <div className="mt-5">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-[#0D2229] p-8 sm:p-10 text-center text-white shadow-card">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2DD4BF]">
            Atendimento humano · Todos os dias · Código {ACTIVATION_CODE}
          </p>
          <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
