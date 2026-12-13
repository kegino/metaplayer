import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do MetaPlayer — Streaming 4K H265 sem travamentos";
const DESCRIPTION =
  "Veja os diferenciais do MetaPlayer: 35.000+ canais, qualidade 4K H265 sem travar, filmes, séries legendadas, futebol, protocolos M3U/MAG/HLS/MPEGTS/RTMP e código 98653.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Transmissão H265 sem travar",
    d: "Compressão HEVC de alta eficiência aliada a rotas CDN brasileiras mantém o vídeo fluido mesmo no 4K.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade completa com emissoras abertas, fechadas, infantis, documentários, notícias e entretenimento.",
  },
  {
    icon: Film,
    t: "Filmes, séries e legendados",
    d: "Biblioteca sob demanda renovada semanalmente com lançamentos dublados, legendados e categoria Adulto (+18).",
  },
  {
    icon: Trophy,
    t: "Futebol e esportes ao vivo",
    d: "Brasileirão, Libertadores, Champions League, UFC, Fórmula 1, NBA e canais pay-per-view inclusos.",
  },
  {
    icon: MonitorPlay,
    t: "Multiplataforma real",
    d: "Compatível com Smart TV Samsung, LG, Roku, Android TV, TV Box, Fire Stick, iPhone, Android e PC.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Suporte completo aos principais formatos de lista e protocolos de streaming do mercado.",
  },
  {
    icon: Wifi,
    t: "Estabilidade em horários de pico",
    d: "Infraestrutura dimensionada para aguentar decisões de campeonato e finais sem queda de sinal.",
  },
  {
    icon: ShieldCheck,
    t: `Ativação oficial código ${ACTIVATION_CODE}`,
    d: "Checkout protegido com Pix, cartão ou boleto e liberação rápida dos seus dados de acesso.",
  },
  {
    icon: Headphones,
    t: "Suporte humano diário",
    d: "Especialistas reais no WhatsApp todos os dias para orientar na instalação e configuração.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Benefícios MetaPlayer"
          title={
            <>
              Por que milhares escolheram o <span className="gradient-text">MetaPlayer</span>
            </>
          }
          description="Infraestrutura pensada para estabilidade em 4K, variedade real de canais e atendimento próximo pelo WhatsApp."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="rounded-2xl border border-[#DCE6EA] bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#0D2229] p-8 sm:p-12 text-center text-white shadow-card">
          <Sparkles className="mx-auto size-8 text-[#FB923C]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
            Experimente o MetaPlayer na sua própria TV
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Solicite o teste grátis pelo WhatsApp e comprove a velocidade do código {ACTIVATION_CODE} antes de assinar.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis MetaPlayer"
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
      </section>
    </div>
  );
}
