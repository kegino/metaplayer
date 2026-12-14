import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[#DCE6EA] bg-white">
      <div className="container-page py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
            <img
              src="/logo.webp"
              alt="MetaPlayer"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-lg border border-[#DCE6EA] object-cover transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>MetaPlayer</span>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              Cód. {ACTIVATION_CODE}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            MetaPlayer entrega mais de 35.000 canais ao vivo, filmes, séries legendadas e esportes em 4K, Full HD, HD e SD com servidores H265 e suporte humano pelo WhatsApp {WHATSAPP_DISPLAY}.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <WhatsAppButton keyword="MetaPlayer" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
            <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura MetaPlayer" label="Assinar Agora" variant="accent" size="sm" />
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-xs font-bold tracking-widest text-foreground uppercase">
            Navegação
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Início</Link></li>
            <li><Link to="/planos" className="hover:text-primary transition-colors">Planos MetaPlayer</Link></li>
            <li><Link to="/beneficios" className="hover:text-primary transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-primary transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-primary transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            <li><Link to="/contato" className="hover:text-primary transition-colors">Contato</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-bold tracking-widest text-foreground uppercase">
            Institucional &amp; Guias
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/politica-de-privacidade" className="hover:text-primary transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-primary transition-colors">Termos de Uso</Link></li>
            <li><a href="/rss.xml" className="hover:text-primary transition-colors">Feed RSS do Blog</a></li>
            <li><a href="/sitemap.xml" className="hover:text-primary transition-colors">Sitemap XML</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#DCE6EA] bg-[#F4F8F9]">
        <div className="container-page py-5 flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <span>© {year} MetaPlayer. Todos os direitos reservados.</span>
          <span>Código oficial de ativação: <strong className="text-foreground">{ACTIVATION_CODE}</strong> • Suporte {WHATSAPP_DISPLAY}</span>
        </div>
      </div>
    </footer>
  );
}
