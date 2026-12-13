import { Activity, CheckCircle2, Radio, ShieldCheck, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL, whatsappUrl } from "@/lib/whatsapp";

const PROTOCOLS = ["M3U", "MAG", "HLS", "MPEGTS", "RTMP"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0D2229] text-white">
      <img
        src={heroBg}
        alt="MetaPlayer — experiência cinematográfica em 4K com canais ao vivo, filmes e séries sem travar"
        title="MetaPlayer Streaming 4K"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08161B]/95 via-[#0D2229]/82 to-[#09191F]/78"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#08161B] via-transparent to-[#08161B]/45"
        aria-hidden="true"
      />

      <div className="container-page relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Headline AIDA + CTAs + Prova Social */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-200 backdrop-blur-md">
              <span className="size-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
              Servidores H265 Online • Código Oficial {ACTIVATION_CODE}
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              MetaPlayer: <span className="text-[#2DD4BF]">35.000+ canais</span> e cinema em 4K{" "}
              <span className="text-[#FB923C]">sem travamentos</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Assista futebol ao vivo, filmes em lançamento, séries legendadas, desenhos e conteúdo adulto (+18) direto na sua Smart TV, TV Box ou celular. Ativação rápida com o código <strong className="text-white">{ACTIVATION_CODE}</strong> e planos a partir de <strong className="text-white">R$35/mês</strong>.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis MetaPlayer"
                label="Fazer Teste Grátis"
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

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-6">
              <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                ))}
                <span className="ml-1.5 text-sm font-bold text-white">4,9/5</span>
              </div>
              <span className="hidden h-4 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
              <p className="text-sm text-slate-200">
                Mais de <strong className="text-white">8.200 clientes</strong> satisfeitos no Brasil
              </p>
            </div>
          </div>

          {/* Coluna Direita: Card Flutuante de Telemetria Código 98653 */}
          <aside className="lg:col-span-5">
            <div className="glass-telemetry rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-teal-200">
                  <Radio className="size-4 text-[#2DD4BF]" aria-hidden="true" />
                  Telemetria MetaPlayer
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 border border-[#16A34A]/40">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  ONLINE 99,9%
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-[#2DD4BF]/30 bg-white/5 p-4 text-center">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-300">
                  Código de Ativação Oficial
                </p>
                <p className="mt-1 font-display text-4xl font-bold tracking-[0.14em] text-[#2DD4BF] sm:text-5xl">
                  {ACTIVATION_CODE}
                </p>
                <p className="mt-1.5 text-xs text-slate-300">
                  Liberação automática em Smart TV, TV Box, Fire Stick e Mobile
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[11px] text-slate-300">Grade Completa</p>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">35.000+ Canais</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[11px] text-slate-300">Codec de Vídeo</p>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">4K / H265</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[11px] text-slate-300">Latência CDN BR</p>
                  <p className="mt-0.5 flex items-center gap-1 font-display text-lg font-bold text-emerald-300">
                    <Activity className="size-4" aria-hidden="true" /> 14 ms
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[11px] text-slate-300">Ativação Média</p>
                  <p className="mt-0.5 flex items-center gap-1 font-display text-lg font-bold text-white">
                    <ShieldCheck className="size-4 text-[#FB923C]" aria-hidden="true" /> 3 min
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-300">
                  Protocolos compatíveis
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PROTOCOLS.map((protocol) => (
                    <span
                      key={protocol}
                      className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      {protocol}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={whatsappUrl(`Ativação MetaPlayer código ${ACTIVATION_CODE}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0D2229] transition-colors hover:bg-teal-50"
              >
                <CheckCircle2 className="size-4 text-[#0D9488]" aria-hidden="true" />
                Ativar com código {ACTIVATION_CODE} no WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
