import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft } from "lucide-react";
import { absoluteUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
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
          { title: "Artigo não encontrado — ParkPlayer" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    const schemaImage = loaderData.image.startsWith("data:")
      ? `${SITE_URL}/og-image.webp`
      : absoluteUrl(loaderData.image);

    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog ParkPlayer`,
        description: loaderData.description,
        path,
        image: loaderData.image.startsWith("data:") ? "/og-image.webp" : loaderData.image,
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
            image: schemaImage,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "ParkPlayer",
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
    <div className="pt-28 container-page py-20 text-center">
      <h1 className="font-display text-4xl font-bold text-[#14261C]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#4A5D52]">Continue explorando os guias do Blog ParkPlayer.</p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 font-semibold text-[#15803D] hover:underline"
      >
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-24">
      <div className="container-page py-8">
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
          <span className="inline-flex rounded-full border border-[#E7E2D8] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#14261C] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#4A5D52]">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#5A6B60]">
            <span className="font-medium text-[#14261C]">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-3xl border border-[#E7E2D8] bg-[#F2ECE1]">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-5 text-base sm:text-lg leading-relaxed text-[#37483E]">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-[#14261C] p-8 text-center text-white sm:p-10">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Quer experimentar o ParkPlayer na sua TV?
          </h2>
          <p className="mt-2 text-[#E5E7EB]">
            Solicite seu teste grátis pelo WhatsApp com o código oficial 98653 ou assine em minutos.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste ParkPlayer via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinatura ParkPlayer via ${post.slug}`}
              label="Assinar Agora"
              variant="terracotta"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#14261C] sm:text-3xl">
            Perguntas frequentes sobre este tema
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="font-display text-2xl font-bold text-[#14261C] sm:text-3xl">
            Continue lendo no Blog ParkPlayer
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group editorial-card overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:border-[#15803D]/40"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F2ECE1]">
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
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display font-bold text-[#14261C] group-hover:text-[#15803D] transition-colors">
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
