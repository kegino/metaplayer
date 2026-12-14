import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE6EA] bg-[#F4F8F9]/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground shrink-0"
          aria-label="MetaPlayer — Início"
        >
          <img
            src="/logo.webp"
            alt="MetaPlayer"
            width={36}
            height={36}
            className="size-9 rounded-lg object-cover border border-[#DCE6EA] transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="tracking-tight">MetaPlayer</span>
          <span className="hidden xl:inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary border border-primary/20">
            Cód. {ACTIVATION_CODE}
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white hover:text-foreground"
              activeProps={{ className: "bg-white text-primary font-semibold shadow-2xs border border-[#DCE6EA]" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <WhatsAppButton
            keyword="Teste Grátis MetaPlayer"
            label="Teste Grátis"
            variant="whatsapp"
            size="sm"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura MetaPlayer"
            label="Assinar Agora"
            variant="accent"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-lg border border-[#DCE6EA] bg-white text-foreground hover:bg-[#EBF2F4]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#DCE6EA] bg-white">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-muted-foreground hover:bg-[#F4F8F9] hover:text-foreground"
                activeProps={{ className: "text-primary bg-[#F4F8F9] font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <WhatsAppButton
                keyword="Teste Grátis MetaPlayer"
                label="Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura MetaPlayer"
                label="Assinar Agora"
                variant="accent"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
