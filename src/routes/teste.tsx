import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis MetaPlayer — Solicite pelo WhatsApp (Código 98653)";
const DESCRIPTION =
  "Solicite seu teste grátis do MetaPlayer pelo WhatsApp e avalie 35.000+ canais, filmes, séries legendadas e esportes em 4K H265 sem travar. Sem cartão de crédito.";

const INCLUDES = [
  "Liberação rápida em poucos minutos pelo WhatsApp",
  `Acesso oficial vinculado ao código ${ACTIVATION_CODE}`,
  "Mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes e séries dublados, legendados e desenhos infantis",
  "Esportes ao vivo, futebol e pay-per-view inclusos",
  "Compatível com M3U, MAG, HLS, MPEGTS e RTMP",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={`Teste Grátis • Código ${ACTIVATION_CODE}`}
              title={
                <>
                  Teste o MetaPlayer <span className="gradient-text">antes de assinar</span>
                </>
              }
              description="Avalie a velocidade de troca de canais, a nitidez em 4K H265 e o catálogo completo na sua própria internet, sem informar cartão de crédito."
              center={false}
            />
            <ul className="mt-7 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword={`Teste Grátis MetaPlayer código ${ACTIVATION_CODE}`}
                label="Solicitar Teste Grátis"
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
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-[#0D2229] p-7 sm:p-9 text-white shadow-card">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#2DD4BF] border border-white/15">
                Liberação em 3 minutos
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                Como receber seu acesso experimental
              </h2>
              <ol className="mt-6 space-y-4 text-sm text-slate-200 leading-relaxed">
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para abrir o atendimento oficial no WhatsApp.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Informe qual dispositivo você usa (Smart TV, TV Box, Fire Stick ou celular) para receber o tutorial ideal.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Ative com o código <strong className="text-[#2DD4BF]">{ACTIVATION_CODE}</strong> e teste os 35.000+ canais em 4K na hora.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
