/* CMS FAST: conteúdo da página, artigos do blog e ID do GTM vêm do painel do CMS.

   Variáveis (Vercel → Settings → Environment Variables):
   - CMS_API_URL      https://cms-fast-api.vercel.app
   - CMS_SITE_DOMAIN  o domínio cadastrado no CMS (hoje hml-fast-institucional.vercel.app)

   O site é estático (output: "export"): estas buscas rodam só na publicação. Quando algo muda
   no CMS, o CMS chama o deploy hook da Vercel e o site é publicado de novo. Se o CMS estiver
   fora do ar ou sem as variáveis, tudo devolve null / [] e o site usa o conteúdo do código. */

import type { CmsPagina } from "@/content/editavel";

const API = (process.env.CMS_API_URL ?? "").replace(/\/$/, "");
const DOMINIO = process.env.CMS_SITE_DOMAIN ?? "";
const TEMPO_LIMITE_MS = 10000;
// muda a cada publicação (next.config.ts): o cache de uma publicação não vale para a próxima
const PUBLICACAO = process.env.CMS_BUILD_ID ?? "0";

export function urlDoContadorCms() {
  return API && DOMINIO ? `${API}/public/sites/${DOMINIO}/visit` : "";
}

/** Endereço público da lista de artigos: o navegador confere nela o que já saiu do CMS (artigosApagados.ts). */
export function urlDosArtigosCms() {
  return API && DOMINIO ? `${API}/public/sites/${DOMINIO}/articles` : "";
}

/** Onde o navegador entrega os formulários ao CMS, que repassa ao webhook cadastrado lá (utils/webhook.ts). */
export function urlDosFormulariosCms() {
  return API && DOMINIO ? `${API}/public/sites/${DOMINIO}/forms` : "";
}

export type CmsSite = {
  name: string;
  domain: string;
  tracking: { google_tag: string; meta_pixel: string };
};
export type CmsArtigoResumo = { title: string; slug: string; summary: string; published_at: string; updated_at: string };
// body_html: texto formatado, já limpo pela API do CMS (só p, h2, h3, listas, citação, link, negrito...).
export type CmsArtigo = CmsArtigoResumo & { body: string; body_html?: string };

async function buscar<T>(caminho: string): Promise<T | null> {
  if (!API || !DOMINIO) return null;
  try {
    const separador = caminho.includes("?") ? "&" : "?";
    const resposta = await fetch(`${API}/public/sites/${DOMINIO}${caminho}${separador}publicacao=${PUBLICACAO}`, {
      cache: "force-cache",
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    });
    if (!resposta.ok) {
      if (resposta.status !== 404) console.error(`[cms] ${resposta.status} em ${caminho}`);
      return null;
    }
    return (await resposta.json()) as T;
  } catch (erro) {
    console.error(`[cms] sem resposta em ${caminho}:`, erro);
    return null;
  }
}

/** Nome e IDs de rastreamento cadastrados no CMS. */
export function siteDoCms() {
  return buscar<CmsSite>("");
}

/** Conteúdo da página alterado no CMS ({ pt, es }); campos ausentes ficam com o valor do código. */
export function paginaDoCms() {
  return buscar<CmsPagina>("/page");
}

/** Todos os artigos publicados, do mais novo para o mais antigo (a API entrega 50 por vez). */
export async function artigosDoCms() {
  const todos: CmsArtigoResumo[] = [];
  for (let inicio = 0; inicio < 2000; inicio += 50) {
    const pagina = await buscar<CmsArtigoResumo[]>(`/articles?limit=50&offset=${inicio}`);
    if (!pagina?.length) break;
    todos.push(...pagina);
    if (pagina.length < 50) break;
  }
  return todos;
}

/** Um artigo publicado, ou null. */
export function artigoDoCms(slug: string) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return Promise.resolve(null);
  return buscar<CmsArtigo>(`/articles/${slug}`);
}

/** ID do GTM: o cadastrado no CMS, se tiver formato válido; senão, o do código. */
export function gtmDoCms(site: CmsSite | null, padrao: string) {
  const id = site?.tracking?.google_tag?.trim() ?? "";
  return /^GTM-[A-Z0-9]+$/.test(id) ? id : padrao;
}
