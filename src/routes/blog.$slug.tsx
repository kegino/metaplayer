import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACTIVATION_CODE, CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — MetaPlayer" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog MetaPlayer`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "MetaPlayer",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: loaderData.title, item: `${SITE_URL}${path}` },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-4xl font-bold text-foreground">Artigo não encontrado</h1>
      <p className="mt-3 text-muted-foreground">Continue explorando os guias oficiais do MetaPlayer.</p>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <div className="container-page py-8 sm:py-10">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-8">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-2xl border border-[#DCE6EA] bg-[#E6F0F2] shadow-card">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={1600}
            height={900}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-[#0D2229] p-8 sm:p-10 text-center text-white shadow-card">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#2DD4BF] border border-white/15">
            Código Oficial {ACTIVATION_CODE}
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
            Pronto para experimentar o MetaPlayer?
          </h2>
          <p className="mt-2 text-slate-200">
            Solicite um teste grátis sem cartão ou garanta um de nossos{" "}
            <Link to="/planos" className="underline text-[#2DD4BF]">
              planos a partir de R$35
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste MetaPlayer via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinatura MetaPlayer via ${post.slug}`}
              label="Assinar Agora"
              variant="accent"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Perguntas frequentes sobre este guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Continue lendo no Blog MetaPlayer
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-[#DCE6EA] bg-white shadow-card transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E6F0F2]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.title}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={500}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display font-bold text-foreground group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
