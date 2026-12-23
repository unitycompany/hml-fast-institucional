/* ────────────────────────────────────────────────────────
   Blog — Dados dos artigos
   ──────────────────────────────────────────────────────── */

export interface BlogPost {
  /** Slug usado na URL: /blog/<slug> */
  slug: string;
  /** Título do artigo */
  title: string;
  /** Descrição curta (card + SEO) */
  excerpt: string;
  /** Resumo exibido dentro do artigo */
  summary?: string;
  /** Categoria exibida como badge */
  category: string;
  /** Cor da categoria (CSS) */
  categoryColor: string;
  /** Caminho da imagem de capa (relativo à /public) */
  coverImage: string;
  /** Alt text da imagem de capa */
  coverAlt: string;
  /** Data de publicação ISO (YYYY-MM-DD) */
  publishedAt: string;
  /** Tempo de leitura estimado */
  readingTime: string;
  /** Autor (nome) */
  author: string;
  /** Tags para filtro */
  tags: string[];
  /** Conteúdo do artigo em blocos */
  content: ContentBlock[];
  /** Marcação como destaque (featured) */
  featured?: boolean;
}

export type ContentBlock =
  | { type: "paragraph"; text: string; align?: "center" | "right" | "justify" }
  | { type: "heading"; text: string; level: 2 | 3 | 4; align?: "center" | "right" | "justify" }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "divider" };

import { ARTIGOS_FAST } from "./artigos-fast/lista";

/* ── Helpers ────────────────────────────────────────────── */

/** Formata data ISO para pt-BR (ex: "17 de março de 2025") */
export function formatDateBR(iso: string): string {
  const date = new Date(iso + "T12:00:00");
  return date.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Retorna todos os posts ordenados por data (mais recente primeiro) */
export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

/** Retorna um post pelo slug */
export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Retorna o post destacado (featured) ou o mais recente */
export function getFeaturedPost(): BlogPost {
  const featured = BLOG_POSTS.find((p) => p.featured);
  if (featured) return featured;
  return getAllPosts()[0];
}

/** Retorna categorias únicas */
export function getCategories(): string[] {
  return [...new Set(BLOG_POSTS.map((p) => p.category))];
}

/** Filtro que junta os artigos novos de todas as categorias. */
export const NOVIDADES = "Novidades";
const DIAS_DE_NOVIDADE = 30;

/** Artigos do filtro Novidades: publicados nos últimos 30 dias, mais os sem categoria no CMS (que chegam como
    "Novidades"). Se não houver nenhum, os 6 mais recentes, para o filtro nunca abrir vazio. Espera a lista já ordenada. */
export function novidades<T extends BlogPost>(posts: T[], hoje = new Date()): T[] {
  const limite = hoje.getTime() - DIAS_DE_NOVIDADE * 24 * 60 * 60 * 1000;
  const novos = posts.filter((p) => p.category === NOVIDADES || new Date(p.publishedAt + "T12:00:00").getTime() >= limite);
  return novos.length ? novos : posts.slice(0, 6);
}

/** Retorna posts relacionados (mesma categoria primeiro, depois outros) */
export function getRelatedPosts(currentSlug: string, limit = 6): BlogPost[] {
  const current = BLOG_POSTS.find((p) => p.slug === currentSlug);
  const others = getAllPosts().filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((p) => p.category === current.category);
  const diffCategory = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...diffCategory].slice(0, limit);
}

/* ── Async helpers (Supabase → fallback) ─────────────────── */

import { fetchSiteBlogPosts } from "@/app/(site)/_data/siteDataService";

/** Async: retorna todos os posts do Supabase (fallback: hardcoded) */
export async function getAllPostsAsync(): Promise<BlogPost[]> {
  const db = await fetchSiteBlogPosts();
  const posts = db.length ? db : BLOG_POSTS;
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

/** Async: retorna um post pelo slug do Supabase (fallback: hardcoded) */
export async function getPostBySlugAsync(slug: string): Promise<BlogPost | undefined> {
  const db = await fetchSiteBlogPosts();
  const posts = db.length ? db : BLOG_POSTS;
  return posts.find((p) => p.slug === slug);
}

/** Async: retorna o post destacado do Supabase (fallback: hardcoded) */
export async function getFeaturedPostAsync(): Promise<BlogPost> {
  const posts = await getAllPostsAsync();
  const featured = posts.find((p) => p.featured);
  return featured ?? posts[0];
}

/** Async: retorna categorias únicas do Supabase (fallback: hardcoded) */
export async function getCategoriesAsync(): Promise<string[]> {
  const posts = await getAllPostsAsync();
  return [...new Set(posts.map((p) => p.category))];
}

/** Async: retorna posts relacionados do Supabase (fallback: hardcoded) */
export async function getRelatedPostsAsync(currentSlug: string, limit = 6): Promise<BlogPost[]> {
  const allPosts = await getAllPostsAsync();
  const current = allPosts.find((p) => p.slug === currentSlug);
  const others = allPosts.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((p) => p.category === current.category);
  const diffCategory = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...diffCategory].slice(0, limit);
}

/* ── Posts ──────────────────────────────────────────────── */

// Todos os artigos vêm do CMS FAST: scripts/blog-do-cms.mjs grava artigos-fast/lista.json antes de cada publicação.
// Para criar ou editar um artigo, use o painel do CMS (Conteúdo → Artigos), não este arquivo.
const BLOG_POSTS: BlogPost[] = [...ARTIGOS_FAST];

export default BLOG_POSTS;

/* ── Artigos do CMS FAST ─────────────────────────────────
   Publicados no painel do CMS e lidos na publicação do site. Entram junto com os posts acima;
   se o slug coincidir, vale o post do código. O CMS guarda só título, data e texto (parágrafos
   separados por linha em branco; linha começando com "## " vira subtítulo). */

import type { CmsArtigo, CmsArtigoResumo } from "@/lib/cms";

const CAPA_CMS = "/others/fachada-loja-fast-desktop.webp";

/* Texto formatado do CMS (body_html, já limpo pela API): cada bloco do topo vira um ContentBlock. */
const TOPO = /<(\/?)(p|h2|h3|ul|ol|blockquote)(\s[^>]*)?>/g;
const ITENS = /<(\/?)(li|ul|ol)(\s[^>]*)?>/g;

function partesDoTopo(html: string, padrao: RegExp, nivel: string[]) {
  const partes: { tag: string; attrs: string; dentro: string }[] = [];
  let profundidade = 0, inicio = 0, tag = "", attrs = "";
  for (const m of html.matchAll(padrao)) {
    if (!m[1]) {
      if (profundidade === 0 && nivel.includes(m[2])) { tag = m[2]; attrs = m[3] ?? ""; inicio = m.index! + m[0].length; }
      profundidade++;
    } else if (--profundidade === 0 && tag) {
      partes.push({ tag, attrs, dentro: html.slice(inicio, m.index) });
      tag = "";
    }
  }
  return partes;
}

function textoPuro(html: string) {
  return html.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").trim();
}

function alinhamento(attrs: string) {
  return (/text-align:\s*(center|right|justify)/.exec(attrs)?.[1] as "center" | "right" | "justify" | undefined);
}

function blocosDoHtml(html: string): ContentBlock[] {
  return partesDoTopo(html, TOPO, ["p", "h2", "h3", "ul", "ol", "blockquote"]).flatMap((parte): ContentBlock[] => {
    const align = alinhamento(parte.attrs);
    if (parte.tag === "h2" || parte.tag === "h3")
      return [{ type: "heading", text: textoPuro(parte.dentro), level: parte.tag === "h2" ? 2 : 3, ...(align ? { align } : {}) }];
    if (parte.tag === "ul" || parte.tag === "ol")
      return [{ type: "list", ordered: parte.tag === "ol",
        items: partesDoTopo(parte.dentro, ITENS, ["li"]).map(li => li.dentro.replace(/<\/p>\s*<p>/g, "<br>").replace(/<\/?p>/g, "")) }];
    if (parte.tag === "blockquote") return [{ type: "quote", text: textoPuro(parte.dentro.replace(/<\/p>\s*<p>/g, " ")) }];
    return parte.dentro.trim() ? [{ type: "paragraph", text: parte.dentro, ...(align ? { align } : {}) }] : [];
  });
}

function postDoCms(artigo: CmsArtigoResumo & { body?: string; body_html?: string }): BlogPost {
  const blocos: ContentBlock[] = artigo.body_html ? blocosDoHtml(artigo.body_html) : (artigo.body ?? "")
    .split(/\n\s*\n/)
    .map((trecho) => trecho.trim())
    .filter(Boolean)
    .map((trecho) =>
      /^##\s+/.test(trecho)
        ? { type: "heading" as const, text: trecho.replace(/^##\s+/, ""), level: 2 as const }
        : { type: "paragraph" as const, text: trecho });
  const palavras = (artigo.body ?? artigo.summary).split(/\s+/).length;
  return {
    slug: artigo.slug,
    title: artigo.title,
    excerpt: artigo.summary,
    category: "Novidades",
    categoryColor: "#2E3338",
    coverImage: CAPA_CMS,
    coverAlt: artigo.title,
    publishedAt: artigo.published_at.slice(0, 10),
    readingTime: `${Math.max(1, Math.round(palavras / 200))} min`,
    author: "Fast Sistemas Construtivos",
    tags: [],
    content: blocos,
  };
}

/** Resumos do CMS no formato do blog (sem os posts do código com o mesmo slug). */
export function postsDoCms(artigos: CmsArtigoResumo[]): BlogPost[] {
  const doCodigo = new Set(BLOG_POSTS.map((p) => p.slug));
  return artigos.filter((a) => !doCodigo.has(a.slug)).map(postDoCms);
}

/** Posts do código + do CMS, mais recentes primeiro (para gerar as páginas e o sitemap). */
export async function todosOsPosts(): Promise<BlogPost[]> {
  const { artigosDoCms } = await import("@/lib/cms");
  return juntarPosts(getAllPosts(), postsDoCms(await artigosDoCms()));
}

/** Post do código ou, se não houver, o artigo completo do CMS. */
export async function postPeloSlug(slug: string): Promise<BlogPost | undefined> {
  const doCodigo = getPostBySlug(slug);
  if (doCodigo) return doCodigo;
  const { artigoDoCms } = await import("@/lib/cms");
  const artigo: CmsArtigo | null = await artigoDoCms(slug);
  return artigo ? postDoCms(artigo) : undefined;
}

/** Junta duas listas de posts sem repetir slug, mais recentes primeiro. */
export function juntarPosts(a: BlogPost[], b: BlogPost[]): BlogPost[] {
  const vistos = new Set<string>();
  return [...a, ...b]
    .filter((p) => (vistos.has(p.slug) ? false : (vistos.add(p.slug), true)))
    .sort((x, y) => new Date(y.publishedAt).getTime() - new Date(x.publishedAt).getTime());
}
