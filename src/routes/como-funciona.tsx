import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como funciona o MetaPlayer — Ativação com Código 98653";
const DESCRIPTION =
  "Entenda como ativar e usar o MetaPlayer em minutos: escolha do plano ou teste grátis, uso do código 98653, instalação na Smart TV e protocolos suportados.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou teste grátis",
    d: "Selecione entre Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280), ou peça um teste gratuito pelo WhatsApp.",
  },
  {
    n: "02",
    t: "Confirme pelo checkout ou WhatsApp",
    d: "Realize o pagamento seguro por Pix, cartão ou boleto no link oficial e fale com o atendimento se desejar agilizar a liberação.",
  },
  {
    n: "03",
    t: `Receba o código ${ACTIVATION_CODE} e seus dados`,
    d: "Enviamos seu usuário, senha, URL M3U/Xtream e a identificação oficial 98653 junto ao tutorial para o seu dispositivo.",
  },
  {
    n: "04",
    t: "Baixe o aplicativo compatível",
    d: "Instale um player na sua Smart TV (Samsung, LG, Roku, Android TV), TV Box, Fire Stick, celular Android, iPhone ou PC.",
  },
  {
    n: "05",
    t: "Conecte usando M3U, MAG, HLS, MPEGTS ou RTMP",
    d: "Insira os dados recebidos ou vincule o MAC do receptor MAG. Em segundos os 35.000+ canais e filmes são carregados.",
  },
  {
    n: "06",
    t: "Curta em 4K com suporte diário",
    d: "Assista sem travamentos com tecnologia H265 e conte com nosso WhatsApp todos os dias para ajustes e renovações.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar o MetaPlayer com código 98653",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Passo a Passo • Código ${ACTIVATION_CODE}`}
          title={
            <>
              Do primeiro contato à <span className="gradient-text">tela em 4K</span>
            </>
          }
          description="Seis etapas simples para ativar o MetaPlayer na sua TV, celular ou TV Box sem complicação técnica."
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-[#DCE6EA] bg-white p-7 shadow-card"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 font-display text-lg font-bold text-primary border border-primary/20">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-foreground">{s.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword={`Ativação MetaPlayer código ${ACTIVATION_CODE}`}
            label="Começar Teste Grátis"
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
