import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
// Fontes servidas pelo próprio site (Fontsource), não baixadas do Google na
// build: o next/font/google falhava na Vercel quando o download das fontes
// falhava naquele instante ("Module not found ... font/google"), e o deploy
// inteiro caía. Mesmas famílias, arquivos variáveis com unicode-range, então o
// navegador baixa só o subconjunto de letras usado. As variáveis --font-* que
// o CSS usa são definidas em globals.css.
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/manrope";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import { absoluteUrl, jsonLdOrganization, jsonLdWebSite, SITE_URL } from "@/app/seo";
import { GTM_ID, gtmHeadScript } from "@/utils/gtm";
import { artigosDoCms, gtmDoCms, paginaDoCms, siteDoCms, urlDoContadorCms, urlDosArtigosCms, urlDosFormulariosCms } from "@/lib/cms";
import ContadorCms from "@/components/ContadorCms";
import { ConteudoProvider } from "@/components/ConteudoCms";
import { postsDoCms } from "@/app/(site)/blog/_data/posts";

const siteUrl = SITE_URL;
const siteName = "Fast Sistemas Construtivos";
const title = "Fast Sistemas Construtivos | Drywall, Steel Frame e Acústica";
const description =
  "A maior rede de construção a seco do Brasil, com mais de 45 lojas: drywall, steel frame, forros e acústica para a sua obra. Peça seu orçamento.";
const logoPath = "/icon-fast-sistemas-construtivos.svg";
const ogImage = `${siteUrl}/open-graph.png`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description: description,
  applicationName: siteName,
  icons: {
    icon: [{ url: logoPath, type: "image/svg+xml" }],
    shortcut: [logoPath],
    apple: [logoPath],
  },
  alternates: {
    canonical: "/",
    languages: { "pt-BR": `${siteUrl}/`, es: `${siteUrl}/es/`, "x-default": `${siteUrl}/` },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    locale: "pt_BR",
    title: title,
    description: description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: siteName,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  authors: [{ name: "Aleph Silva Ramos", url: "https://github.com/alephsramosdev" }],
  creator: "Aleph Silva Ramos",
  other: {
    "format-detection": "telephone=no",
    "referrer": "strict-origin-when-cross-origin",
    "designer": "Aleph Developer",
  },
};

function JsonLd() {
  const jsonLd = [
    jsonLdOrganization({
      contactPoint: {
        email: "atendimento@fastsistemasconstrutivos.com.br",
        telephone: "+55-21-99288-2282",
        contactType: "customer support",
        areaServed: "BR",
        availableLanguage: "pt-BR",
      },
    }),
    jsonLdWebSite(),
  ];

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// Lido na publicação: conteúdo, artigos e GTM do CMS FAST (ver src/lib/cms.ts).
export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const [site, pagina, artigos] = await Promise.all([siteDoCms(), paginaDoCms(), artigosDoCms()]);
  return (
    // suppressHydrationWarning: nas páginas /es o lang é trocado no HTML final por scripts/idioma-html.mjs
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager — instalado só aqui, vale para todas as páginas (ver src/utils/gtm.ts) */}
        <script
          id="gtm-head"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: gtmHeadScript(gtmDoCms(site, GTM_ID)) }}
        />
        {/* Developed by Aleph Silva Ramos — Aleph Developer | https://github.com/alephsramosdev */}
        <JsonLd />
        <link rel="icon" href={logoPath} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={logoPath} />
        <link rel="alternate" type="text/plain" href={absoluteUrl("/llms.txt")} title="LLMs.txt" />

        {/* Preconnect & DNS-prefetch for external domains */}
        <link rel="preconnect" href="https://shop.fastsistemasconstrutivos.com.br" />
        <link rel="dns-prefetch" href="https://shop.fastsistemasconstrutivos.com.br" />
        <link rel="preconnect" href="https://www.fasthomes.com.br" />
        <link rel="dns-prefetch" href="https://www.fasthomes.com.br" />
        <link rel="preconnect" href="https://esquadrias.fastsistemasconstrutivos.com.br" />
        <link rel="dns-prefetch" href="https://esquadrias.fastsistemasconstrutivos.com.br" />
        <link rel="preconnect" href="https://pisos.fastsistemasconstrutivos.com.br" />
        <link rel="dns-prefetch" href="https://pisos.fastsistemasconstrutivos.com.br" />
        <link rel="preconnect" href="https://qtz.fastsistemasconstrutivos.com.br" />
        <link rel="dns-prefetch" href="https://qtz.fastsistemasconstrutivos.com.br" />
        <link rel="preconnect" href="https://franquias.fastsistemasconstrutivos.com.br" />
        <link rel="dns-prefetch" href="https://franquias.fastsistemasconstrutivos.com.br" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Preload hero banner for LCP optimization */}
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/banners/nextImageExportOptimizer/banner-example-opt-1920.WEBP"
          fetchPriority="high"
        />

        {/* Primeira coisa que aparece: animação de carregamento e logo do cabeçalho */}
        <link rel="preload" as="image" type="image/webp" href="/carregando/logo-simbolo.webp" fetchPriority="high" />
        <link rel="preload" as="image" type="image/webp" href="/carregando/logo-fast.webp" fetchPriority="high" />
        <link rel="preload" as="image" type="image/webp" href="/carregando/logo-subtitulo.webp" />
        <link rel="preload" as="image" type="image/webp" href="/logo-fast-sistemas-construtivos-2026.webp" />
      </head>
      <body>
        <Suspense fallback={null}><ContadorCms endpoint={urlDoContadorCms()} /></Suspense>
        <Suspense fallback={null}>
          <ConteudoProvider cms={pagina} artigos={postsDoCms(artigos)} urlArtigos={urlDosArtigosCms()} urlFormularios={urlDosFormulariosCms()}>
            <AppShell>{children}</AppShell>
          </ConteudoProvider>
        </Suspense>
      </body>
    </html>
  );
}
