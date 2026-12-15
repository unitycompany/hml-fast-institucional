/* ────────────────────────────────────────────────────────
   Blog — artigos em espanhol (/es/blog/<slug>)
   Mesmo slug do artigo em português. A versão em espanhol é preenchida no CMS (aba Espanhol do artigo).
   Artigo sem tradução aparece em português, marcado com lang="pt-BR".
   ──────────────────────────────────────────────────────── */

import type { BlogPost } from "./posts";

import { ARTIGOS_FAST_ES } from "./artigos-fast/lista.es";

/** Tradução de um artigo. Sem `content`: só os metadados (o texto vem da página do artigo, ver artigos-fast/servidor.ts). */
export type ArtigoEs = Pick<BlogPost, "title" | "excerpt" | "summary" | "category" | "coverAlt" | "tags"> & Partial<Pick<BlogPost, "content">>;

// Tradução de cada artigo: vem do CMS (aba Espanhol do artigo), gravada em artigos-fast/lista.es.json na publicação.
export const POSTS_ES: Record<string, ArtigoEs> = ARTIGOS_FAST_ES;

export function artigoEmEspanhol(post: BlogPost): BlogPost & { traduzido: boolean } {
  const es = POSTS_ES[post.slug];
  if (!es) return { ...post, traduzido: false };
  return { ...post, ...es, summary: es.summary, content: es.content ?? post.content, traduzido: true };
}

/** Data por extenso em espanhol (ex.: "20 de febrero de 2026"). */
export function formatDateES(iso: string): string {
  const date = new Date(iso + "T12:00:00");
  return date.toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
}
