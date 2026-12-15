import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  ArrowRight,
  MonitorSmartphone,
  Clock,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "MetaPlayer — Streaming 4K sem travar com 35.000+ canais e código 98653";
const DESCRIPTION =
  "Assine o MetaPlayer com código 98653: 35.000+ canais ao vivo, filmes, séries legendadas, futebol e esportes em 4K H265 sem travamentos. Teste grátis pelo WhatsApp.";

const STUDIO_METRICS = [
  { value: "35.000+", label: "Canais, Filmes e Séries" },
  { value: "4K / H265", label: "Compressão Anti-Travamento" },
  { value: "8.200+", label: "Assinantes Satisfeitos" },
  { value: `Cód. ${ACTIVATION_CODE}`, label: "Ativação Oficial em Minutos" },
];

const BENEFITS = [
  {
    icon: Zap,
    title: "Servidores H265 sem travar",
    desc: "Compressão HEVC e rotas CDN brasileiras mantêm a imagem estável até nos jogos mais disputados.",
  },
  {
    icon: Tv,
    title: "35.000+ canais ao vivo",
    desc: "Grade nacional e internacional completa em 4K, Full HD, HD e SD, atualizada diariamente.",
  },
  {
    icon: Film,
    title: "Filmes, séries e legendados",
    desc: "Lançamentos semanais sob demanda com opções dubladas, legendadas e categoria Adulto (+18) protegida.",
  },
  {
    icon: Trophy,
    title: "Futebol, lutas e esportes",
    desc: "Brasileirão, Libertadores, Champions League, UFC, F1, NBA e todos os canais pay-per-view inclusos.",
  },
  {
    icon: Cpu,
    title: "M3U, MAG, HLS, MPEGTS e RTMP",
    desc: "Compatibilidade total com os principais protocolos e players de Smart TV, TV Box, Fire Stick e celular.",
  },
  {
    icon: Headphones,
    title: "Suporte humano todos os dias",
    desc: "Atendimento direto no WhatsApp com especialistas reais para instalar, configurar o código 98653 e renovar.",
  },
];

const COMPATIBILITY = [
  { name: "Smart TVs", detail: "Samsung Tizen, LG webOS, Android TV, Google TV e Roku" },
  { name: "Streaming Sticks & Box", detail: "Amazon Fire TV Stick, Mi Box, Apple TV e TV Box Android" },
  { name: "Mobile & Desktop", detail: "Smartphones Android, iPhone (iOS), Windows e Mac" },
  { name: "Receptores & Protocolos", detail: "MAG Portal, listas M3U, HLS, MPEGTS e RTMP" },
];

const STEPS = [
  {
    n: "01",
    title: "Escolha plano ou teste grátis",
    desc: "Compare os planos Mensal (R$35), Trimestral (R$90), Semestral (R$170) e Anual (R$280) ou solicite um teste grátis.",
  },
  {
    n: "02",
    title: `Ative com o código ${ACTIVATION_CODE}`,
    desc: "Finalize pelo link oficial ou WhatsApp e receba usuário, lista M3U e código 98653 em poucos minutos.",
  },
  {
    n: "03",
    title: "Assista em 4K na sua tela",
    desc: "Abra o aplicativo na sua Smart TV ou celular, carregue o acesso e aproveite 35.000+ canais sem travar.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchPriority: "high" } as Record<string, string>,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "MetaPlayer — Streaming Premium 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "MetaPlayer" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "8240",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `MetaPlayer ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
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
          "@type": "ItemList",
          name: "Guias recentes do Blog MetaPlayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Editorial Studio Metrics Strip */}
      <section className="border-b border-[#DCE6EA] bg-white">
        <div className="container-page py-7">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STUDIO_METRICS.map((item) => (
              <div key={item.label} className="flex flex-col border-l-2 border-primary/40 pl-4">
                <span className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {item.value}
                </span>
                <span className="mt-0.5 text-xs font-medium text-muted-foreground sm:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Grid (Horizontal 4-card light grid) */}
      <section id="planos" className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos MetaPlayer"
            title={
              <>
                Escolha o período ideal e <span className="gradient-text">economize até R$140</span>
              </>
            }
            description="Todos os planos incluem os mesmos 35.000+ canais, filmes, séries, esportes em 4K e ativação rápida com código 98653."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              Sem fidelidade ou cobrança surpresa
            </span>
            <Link to="/planos" className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              Comparar detalhes dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Editorial Grid */}
      <section className="border-y border-[#DCE6EA] bg-white py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Engenharia & Catálogo"
            title={
              <>
                Por que o <span className="gradient-text">MetaPlayer</span> não trava na hora H
              </>
            }
            description="Combinamos servidor H265 de baixa latência com o catálogo mais completo do Brasil — pronto para toda a família."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#DCE6EA] bg-[#F4F8F9]/60 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-primary/40 hover:shadow-card"
              >
                <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compatibility & Activation Split */}
      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Compatibilidade Total"
              title="Roda em qualquer tela da sua casa"
              description="Assista na sala, no quarto ou em viagem. O MetaPlayer suporta M3U, MAG, HLS, MPEGTS e RTMP nos aplicativos mais leves."
              center={false}
            />
            <div className="mt-6 grid gap-3">
              {COMPATIBILITY.map((c) => (
                <div
                  key={c.name}
                  className="flex items-start gap-3 rounded-xl border border-[#DCE6EA] bg-white p-4 shadow-2xs"
                >
                  <MonitorSmartphone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-foreground">{c.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{c.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DCE6EA] bg-white p-7 sm:p-9 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE6EA] pb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Como Funciona
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    Ativação em 3 passos simples
                  </h2>
                </div>
                <span className="rounded-lg bg-[#0D2229] px-3 py-1.5 font-display text-xs font-bold tracking-wider text-[#2DD4BF]">
                  CÓDIGO {ACTIVATION_CODE}
                </span>
              </div>

              <ol className="mt-6 space-y-5">
                {STEPS.map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 font-display text-base font-bold text-primary border border-primary/20">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7 flex flex-col gap-3 border-t border-[#DCE6EA] pt-6 sm:flex-row">
                <WhatsAppButton
                  keyword={`Teste Grátis MetaPlayer código ${ACTIVATION_CODE}`}
                  label="Pedir Teste Grátis"
                  variant="whatsapp"
                />
                <Link
                  to="/como-funciona"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE6EA] bg-[#F4F8F9] px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-[#E6F0F2]"
                >
                  Ver guia completo <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Guides */}
      <section className="border-y border-[#DCE6EA] bg-white py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Central de Guias"
              title="Tutoriais e dicas sobre o MetaPlayer"
              description="Aprenda a configurar sua Smart TV, otimizar o Wi-Fi para 4K e escolher o melhor plano."
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6EA] bg-[#F4F8F9]/50 transition-all hover:-translate-y-1 hover:bg-white hover:border-primary/40 hover:shadow-card"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E6F0F2]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-[#0D2229] px-7 py-12 text-white shadow-card sm:px-14 sm:py-16">
            <div
              className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-24 size-72 rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-200 border border-white/15">
                  <CheckCircle2 className="size-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  Teste Grátis Imediato • Código {ACTIVATION_CODE}
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Comprove a qualidade 4K do MetaPlayer antes de assinar
                </h2>
                <p className="mt-3 text-base text-slate-200">
                  Fale no WhatsApp agora, receba seu acesso experimental sem precisar de cartão e veja por que mais de 8.200 clientes confiam no MetaPlayer.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row shrink-0">
                <WhatsAppButton
                  keyword="Teste Grátis MetaPlayer"
                  label="Quero Testar Grátis"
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
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-12 pt-4 sm:pb-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title="Perguntas sobre o MetaPlayer"
            description="Respostas objetivas sobre o código 98653, aparelhos compatíveis, velocidades e planos."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Ainda tem dúvidas?{" "}
              <Link to="/faq" className="font-semibold text-primary hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-primary hover:underline">
                fale com nossa equipe
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
