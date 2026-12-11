/* Texto completo dos artigos vindos do blog da FAST Sistemas (lista.ts).
   Só as páginas de artigo (servidor, na publicação) importam este arquivo: assim o texto dos artigos
   não entra no JavaScript das telas do blog, que usam só a lista. */

import type { BlogPost, ContentBlock } from "../posts";
import { ARTIGOS_FAST_ES } from "./lista.es";

type Texto = { summary: string; content: ContentBlock[] };
type Conteudo = { pt: Texto; es: Texto | null };

async function ler(slug: string): Promise<Conteudo | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return (await import(`./conteudo/${slug}.json`)).default as Conteudo;
  } catch {
    return null;
  }
}

/** Devolve o post com o texto em português (posts que já têm texto voltam como estão). */
export async function comConteudo(post: BlogPost): Promise<BlogPost> {
  if (post.content.length) return post;
  const c = await ler(post.slug);
  return c ? { ...post, summary: c.pt.summary, content: c.pt.content } : post;
}

/** Tradução completa (metadados + texto) de um artigo desta lista, ou null se não houver. */
export async function traducaoCompleta(slug: string): Promise<Partial<BlogPost> | null> {
  const meta = ARTIGOS_FAST_ES[slug];
  const c = await ler(slug);
  if (!meta || !c?.es) return null;
  return { ...meta, summary: c.es.summary, content: c.es.content };
}
