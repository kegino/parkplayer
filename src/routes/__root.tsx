import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#FAF7F2] px-4 text-[#14261C]">
      <div className="max-w-md rounded-3xl border border-[#E7E2D8] bg-white p-10 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C]">Erro 404</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Página não encontrada</h1>
        <p className="mt-4 text-sm text-[#4A5D52] leading-relaxed">
          O endereço que você tentou acessar não está disponível. Volte para a página inicial do ParkPlayer.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-2xl bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#FAF7F2] px-4 text-[#14261C]">
      <div className="max-w-md rounded-3xl border border-[#E7E2D8] bg-white p-10 text-center shadow-sm">
        <h1 className="font-display text-2xl font-bold">Esta página não carregou</h1>
        <p className="mt-2 text-sm text-[#4A5D52]">
          Ocorreu uma falha inesperada. Recarregue ou volte ao início do ParkPlayer.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-2xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-2xl border border-[#E7E2D8] bg-[#FAF7F2] px-5 py-2.5 text-sm font-semibold text-[#14261C] hover:bg-[#F2ECE1]"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: SITE_TAGLINE,
  description:
    "ParkPlayer com código oficial 98653: 35.000+ canais, filmes, séries, desenhos e esportes em 4K sem travar. Planos a partir de R$35 e teste grátis pelo WhatsApp.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: "ParkPlayer",
    description:
      "Plataforma de streaming IPTV para toda a família com código oficial 98653, suporte humano e mais de 35.000 canais em 4K.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#FAF7F2" },
      { name: "author", content: "ParkPlayer" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=parkplayer" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png?v=parkplayer" },
      { rel: "icon", type: "image/webp", href: "/logo.webp?v=parkplayer" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=parkplayer" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", title: "ParkPlayer — Blog", href: "/rss.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
        <HeadContent />
      </head>
      <body className="bg-[#FAF7F2] text-[#14261C]">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
