export function normalizeSiteUrl(raw?: string): string {
  // o domínio sem www redireciona (307) para o www: canonical e sitemap usam o endereço que responde
  const fallback = "https://www.fastsistemasconstrutivos.com.br";
  const input = (raw ?? "").trim();
  if (!input) return fallback;

  const withProtocol = input.startsWith("http://") || input.startsWith("https://")
    ? input
    : `https://${input}`;

  // Remove trailing slash to keep absoluteUrl stable.
  // Mesmo que a variável de ambiente venha sem www, canonical e sitemap não podem apontar para um redirecionamento.
  return withProtocol
    .replace(/\/+$/, "")
    .replace(/^https?:\/\/fastsistemasconstrutivos\.com\.br$/, fallback);
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_NAME = "Fast Sistemas Construtivos";
export const DEFAULT_TITLE = "Fast Sistemas Construtivos | Inovação na Construção";
export const DEFAULT_DESCRIPTION =
  "Mais de 25 anos de experiência em construção. Especialistas em Drywall, Acústica e Steel Frame. Fast Sistemas Construtivos é a maior rede de lojas do Brasil.";

export const SITE_LOGO_PATH = "/logo-fast-sistemas-construtivos-2026.png";

// Identidade da marca: fixa no endereço sem www, o mesmo @id que os outros sites do Grupo Fast já
// referenciam (LP Varejo, Franquias). Não acompanha SITE_URL, senão vira outra entidade.
export const ORG_ID = "https://fastsistemasconstrutivos.com.br#organization";
export const WEBSITE_ID = "https://fastsistemasconstrutivos.com.br#website";

export function absoluteUrl(pathname: string) {
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  return `${SITE_URL}${pathname}`;
}

export function jsonLdOrganization(params?: {
  sameAs?: string[];
  contactPoint?: {
    telephone?: string;
    email?: string;
    contactType?: string;
    areaServed?: string;
    availableLanguage?: string;
  };
}) {
  const sameAs = params?.sameAs?.filter(Boolean);
  const contactPoint = params?.contactPoint;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE_LOGO_PATH),
    },
    ...(sameAs && sameAs.length ? { sameAs } : {}),
    ...(contactPoint
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: contactPoint.contactType ?? "customer support",
            ...(contactPoint.telephone ? { telephone: contactPoint.telephone } : {}),
            ...(contactPoint.email ? { email: contactPoint.email } : {}),
            ...(contactPoint.areaServed ? { areaServed: contactPoint.areaServed } : {}),
            ...(contactPoint.availableLanguage
              ? { availableLanguage: contactPoint.availableLanguage }
              : {}),
          },
        }
      : {}),
  };
}

export function jsonLdWebSite(params?: {
  potentialSearchUrl?: string;
}) {
  const potentialSearchUrl = params?.potentialSearchUrl;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
    inLanguage: "pt-BR",
    ...(potentialSearchUrl
      ? {
          potentialAction: {
            "@type": "SearchAction",
            target: potentialSearchUrl,
            "query-input": "required name=search_term_string",
          },
        }
      : {}),
  };
}

export function jsonLdWebPage(params: {
  url: string;
  name: string;
  description: string;
  dateModified?: string;
}) {
  const { url, name, description, dateModified } = params;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "pt-BR",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    publisher: {
      "@id": ORG_ID,
    },
    ...(dateModified ? { dateModified } : {}),
  };
}

export function jsonLdArticle(params: {
  url: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const { url, headline, description, datePublished, dateModified } = params;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "pt-BR",
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

export function jsonLdBreadcrumbList(params: {
  crumbs: Array<{ name: string; url: string }>;
}) {
  const { crumbs } = params;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${crumbs[crumbs.length - 1].url}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}
