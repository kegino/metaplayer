import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyEquivalent: string;
  keyword: string;
  featured?: boolean;
  highlighted?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries sob demanda",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e Programação Kids",
  "Categoria Adulto (+18)",
  "Conteúdos Legendados e Dublados",
  "Sem Travamentos (Servidor H265)",
  "M3U, MAG, HLS, MPEGTS e RTMP",
  "Suporte humano + Código 98653",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 Mês de acesso",
    monthlyEquivalent: "R$35,00/mês",
    keyword: "Plano Mensal MetaPlayer",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 Meses de acesso",
    monthlyEquivalent: "R$30,00/mês • Economize R$15",
    keyword: "Plano Trimestral MetaPlayer",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 Meses de acesso",
    monthlyEquivalent: "R$28,33/mês • Economize R$40",
    keyword: "Plano Semestral MetaPlayer",
    highlighted: true,
    badge: "Economize R$40",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "1 Ano de acesso",
    monthlyEquivalent: "R$23,33/mês • Economize R$140",
    keyword: "Plano Anual MetaPlayer",
    featured: true,
    badge: "Mais Popular • Economize R$140",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl bg-white p-6 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "border-2 border-primary shadow-glow ring-1 ring-primary/15"
          : plan.highlighted
            ? "border border-primary/50 shadow-card"
            : "border border-[#DCE6EA] shadow-card hover:border-primary/40",
      )}
    >
      {plan.badge && (
        <span
          className={cn(
            "absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm",
            plan.featured ? "bg-accent" : "bg-primary",
          )}
        >
          <Sparkles className="size-3" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="border-b border-[#DCE6EA] pb-5 pt-1">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
          <span className="rounded-md bg-[#F4F8F9] px-2 py-0.5 text-xs font-semibold text-muted-foreground border border-[#DCE6EA]">
            {plan.period}
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-semibold text-primary">{plan.monthlyEquivalent}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2 pt-2">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "accent" : "primary"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} MetaPlayer`}
          label="Teste Grátis"
          variant="secondary"
          size="sm"
        />
      </div>
    </article>
  );
}
