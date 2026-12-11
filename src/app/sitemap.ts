import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/seo";
import { todosOsPosts } from "@/app/(site)/blog/_data/posts";
import { ROTAS_ES } from "@/i18n/idioma";

export const dynamic = "force-static";

// mesmo domínio do canonical (o sem www redireciona para o www)
const siteUrl = SITE_URL;

function withTrailingSlash(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

const routes: Array<{ path: string; priority?: number; changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },

  // Steel Frame
  { path: "/steel-frame", priority: 0.9, changeFrequency: "monthly" },
  { path: "/steel-frame/perfis", priority: 0.8, changeFrequency: "monthly" },
  { path: "/steel-frame/fachadas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/steel-frame/sistemas", priority: 0.8, changeFrequency: "monthly" },

  // Drywall
  { path: "/drywall", priority: 0.9, changeFrequency: "monthly" },
  { path: "/drywall/paredes", priority: 0.8, changeFrequency: "monthly" },
  { path: "/drywall/complementos", priority: 0.8, changeFrequency: "monthly" },
  { path: "/drywall/perfis", priority: 0.8, changeFrequency: "monthly" },

  // Acústica
  { path: "/acustica", priority: 0.9, changeFrequency: "monthly" },
  { path: "/acustica/tratamento-acustico", priority: 0.8, changeFrequency: "monthly" },
  { path: "/acustica/tratamento-de-acustica", priority: 0.8, changeFrequency: "monthly" },
  { path: "/acustica/la-de-vidro", priority: 0.8, changeFrequency: "monthly" },
  { path: "/acustica/la-de-rocha", priority: 0.8, changeFrequency: "monthly" },
  { path: "/acustica/la-de-pet", priority: 0.8, changeFrequency: "monthly" },

  // Forros Removíveis
  { path: "/forros-removiveis", priority: 0.8, changeFrequency: "monthly" },
  { path: "/forros-removiveis/isopor", priority: 0.7, changeFrequency: "monthly" },
  { path: "/forros-removiveis/pvc", priority: 0.7, changeFrequency: "monthly" },

  // Forros Acústicos
  { path: "/forros-acusticos", priority: 0.8, changeFrequency: "monthly" },
  { path: "/forros-acusticos/la-de-vidro", priority: 0.7, changeFrequency: "monthly" },
  { path: "/forros-acusticos/mineral", priority: 0.7, changeFrequency: "monthly" },
  { path: "/forros-acusticos/drywall", priority: 0.7, changeFrequency: "monthly" },

  // Novidades / Produtos
  { path: "/esquadrias-de-pvc", priority: 0.7, changeFrequency: "monthly" },
  { path: "/pisos-vinilicos", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quartzolit", priority: 0.7, changeFrequency: "monthly" },

  // Institucional
  { path: "/atacado", priority: 0.8, changeFrequency: "monthly" },
  { path: "/fidelidade-fast", priority: 0.7, changeFrequency: "monthly" },
  { path: "/calculadora-fast", priority: 0.7, changeFrequency: "monthly" },
  { path: "/virar-franqueado-fast", priority: 0.7, changeFrequency: "monthly" },
  { path: "/virar-franqueado-fast/fast-loja", priority: 0.7, changeFrequency: "monthly" },
  { path: "/virar-franqueado-fast/empresario", priority: 0.6, changeFrequency: "monthly" },
  { path: "/virar-franqueado-fast/do-setor", priority: 0.6, changeFrequency: "monthly" },
  { path: "/lojas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sobre", priority: 0.7, changeFrequency: "monthly" },
  { path: "/fast-sistemas-construtivos", priority: 0.7, changeFrequency: "monthly" },
  { path: "/max-steel", priority: 0.7, changeFrequency: "monthly" },
  { path: "/steel-conecta", priority: 0.7, changeFrequency: "monthly" },
  { path: "/fast-homes-build", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contato", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/biblioteca", priority: 0.7, changeFrequency: "monthly" },

  // Políticas
  { path: "/politicas", priority: 0.3, changeFrequency: "yearly" },
  { path: "/politicas/privacidade", priority: 0.3, changeFrequency: "yearly" },
  { path: "/politicas/cookies", priority: 0.3, changeFrequency: "yearly" },
  { path: "/politicas/termos", priority: 0.3, changeFrequency: "yearly" },
  { path: "/politicas/seguranca", priority: 0.3, changeFrequency: "yearly" },
  { path: "/politicas/lgpd", priority: 0.3, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  // artigos: mesmo slug em /blog e /es/blog, com hreflang recíproco
  const artigos: MetadataRoute.Sitemap = (await todosOsPosts()).flatMap((post) => {
    const url = `${siteUrl}/blog/${post.slug}/`;
    const urlEs = `${siteUrl}/es/blog/${post.slug}/`;
    const alternates = { languages: { "pt-BR": url, es: urlEs, "x-default": url } };
    const base = { lastModified: new Date(post.publishedAt), changeFrequency: "monthly" as const, priority: 0.6 };
    return [{ url, ...base, alternates }, { url: urlEs, ...base, alternates }];
  });

  const paginas = routes.flatMap(({ path, priority, changeFrequency }) => {
    const url = `${siteUrl}${withTrailingSlash(path)}`;
    const es = ROTAS_ES[path];
    if (!es) return [{ url, lastModified, changeFrequency, priority }];

    const urlEs = `${siteUrl}${withTrailingSlash(es)}`;
    const alternates = { languages: { "pt-BR": url, es: urlEs, "x-default": url } };
    return [
      { url, lastModified, changeFrequency, priority, alternates },
      { url: urlEs, lastModified, changeFrequency, priority, alternates },
    ];
  });

  return [...paginas, ...artigos];
}
