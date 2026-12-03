import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "@/app/seo";
import { parDaRota, type Idioma } from "@/i18n/idioma";

// Metadata por página. Os head.tsx de cada pasta (padrão do Pages Router) são ignorados pelo App Router:
// no ar, as 38 páginas saíam com o título, a descrição e o canonical da home. Cada pasta ganhou um
// layout.tsx que exporta este metadata com os mesmos dados que estavam no head.tsx dela.

// mesma imagem de compartilhamento do layout raiz (o openGraph do filho substitui o do pai por inteiro)
const OG_IMAGE = absoluteUrl("/open-graph.png");

// trailingSlash: true no next.config: a URL publicada (e a do sitemap) termina em barra
export const comBarra = (pathname: string) => (pathname === "/" || pathname.endsWith("/") ? pathname : `${pathname}/`);

// hreflang recíproco das páginas que existem nos dois idiomas; x-default é o português, o idioma da casa
export function idiomasAlternativos(pathname: string): Record<string, string> | undefined {
  const par = parDaRota(pathname);
  if (!par) return undefined;
  const pt = absoluteUrl(comBarra(par.pt));
  return { "pt-BR": pt, es: absoluteUrl(comBarra(par.es)), "x-default": pt };
}

export function metadataDaPagina(params: {
  pathname: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
  idioma?: Idioma;
}): Metadata {
  const { pathname, title, description, ogType = "website", idioma = "pt" } = params;
  const url = absoluteUrl(comBarra(pathname));
  const tituloCompleto = `${title} | ${SITE_NAME}`;
  const languages = idiomasAlternativos(pathname);

  return {
    // completo e absoluto: o template do layout raiz não chega às subpáginas quando a pasta de cima
    // já define um título (sem isso, /acustica/la-de-pet sairia só "Lã de Pet")
    title: { absolute: tituloCompleto },
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      type: ogType,
      locale: idioma === "es" ? "es_LA" : "pt_BR",
      siteName: SITE_NAME,
      url,
      title: tituloCompleto,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: tituloCompleto,
      description,
      images: [OG_IMAGE],
    },
  };
}
