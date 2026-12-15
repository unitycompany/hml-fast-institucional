/* Blog vindo do CMS FAST: roda antes do `next build` (prebuild).
   Baixa os artigos publicados no CMS e grava os arquivos que o blog já usa:
   - src/app/(site)/blog/_data/artigos-fast/lista.json     (metadados em português)
   - src/app/(site)/blog/_data/artigos-fast/lista.es.json  (metadados em espanhol)
   - src/app/(site)/blog/_data/artigos-fast/conteudo/<slug>.json (texto em blocos, pt e es)
   - public/blog/cms/<slug>.<ext> (capa)
   O texto do CMS (HTML limpo pela API) vira os mesmos blocos do blog: parágrafo, título, lista, citação, tabela e divisória.
   Se o CMS não responder, os arquivos que já estão no repositório continuam valendo (a publicação não quebra). */

import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const API = (process.env.CMS_API_URL ?? "").replace(/\/$/, "");
const DOMINIO = process.env.CMS_SITE_DOMAIN ?? "";
const RAIZ = path.resolve(import.meta.dirname, "..");
const DADOS = path.join(RAIZ, "src/app/(site)/blog/_data/artigos-fast");
const CAPAS = path.join(RAIZ, "public/blog/cms");
const DESTAQUE = "drywall-vantagens-na-construcao-moderna";
const CORES = {
  "Acústica e Áreas Úmidas": "#7C3AED", "Acústica": "#7C3AED", "Drywall": "#2563EB", "Sistema Drywall": "#2563EB",
  "Esquadrias": "#0891B2", "Forros e Compra": "#D97706", "Pisos": "#D97706", "Steel Frame": "#059669",
};

if (!API || !DOMINIO) {
  console.log("blog-do-cms: CMS_API_URL ou CMS_SITE_DOMAIN vazio; o blog usa os arquivos do repositório.");
  process.exit(0);
}
const base = `${API}/public/sites/${encodeURIComponent(DOMINIO)}`;

async function json(url) {
  const resposta = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!resposta.ok) throw new Error(`${resposta.status} em ${url}`);
  return resposta.json();
}

/* ── HTML do CMS → blocos do blog ───────────────────────── */

/** Elementos de primeiro nível de um trecho de HTML: [{ tag, attrs, inner }]. Texto solto vira um <p>. */
function elementos(html) {
  const saida = [];
  const tag = /<(\/?)([a-z0-9]+)([^>]*)>/gi;
  const vazias = new Set(["br", "hr", "img", "col"]);
  let profundidade = 0, inicio = 0, atual = null, m, solto = 0;
  while ((m = tag.exec(html))) {
    const [bruto, fecha, nome, attrs] = m;
    const n = nome.toLowerCase();
    if (vazias.has(n)) {
      if (profundidade === 0 && n === "hr") {
        empurrarSolto(html.slice(solto, m.index));
        saida.push({ tag: "hr", attrs: "", inner: "" });
        solto = tag.lastIndex;
      }
      continue;
    }
    if (!fecha) {
      if (profundidade === 0) { empurrarSolto(html.slice(solto, m.index)); atual = { tag: n, attrs }; inicio = tag.lastIndex; }
      profundidade++;
    } else {
      profundidade--;
      if (profundidade === 0 && atual) {
        saida.push({ ...atual, inner: html.slice(inicio, m.index) });
        atual = null;
        solto = tag.lastIndex;
      }
    }
    void bruto;
  }
  empurrarSolto(html.slice(solto));
  return saida;

  function empurrarSolto(texto) {
    if (texto.trim()) saida.push({ tag: "p", attrs: "", inner: texto.trim() });
  }
}

/** Tira os <p> de dentro de uma célula, item de lista ou citação (vários viram quebras de linha). */
function semParagrafos(html) {
  const partes = elementos(html).map((e) => (e.tag === "p" ? e.inner : `<${e.tag}${e.attrs}>${e.inner}</${e.tag}>`));
  return partes.join("<br>").trim();
}

function alinhamento(attrs) {
  const m = /text-align:\s*(center|right|justify)/i.exec(attrs);
  return m ? { align: m[1].toLowerCase() } : {};
}

function blocos(html) {
  const lista = [];
  for (const e of elementos(html ?? "")) {
    if (e.tag === "p") { if (e.inner.trim()) lista.push({ type: "paragraph", text: e.inner, ...alinhamento(e.attrs) }); }
    else if (e.tag === "h2" || e.tag === "h3") lista.push({ type: "heading", level: e.tag === "h2" ? 2 : 3, text: e.inner, ...alinhamento(e.attrs) });
    else if (e.tag === "ul" || e.tag === "ol") {
      lista.push({ type: "list", ...(e.tag === "ol" ? { ordered: true } : {}), items: elementos(e.inner).filter((li) => li.tag === "li").map((li) => semParagrafos(li.inner)) });
    } else if (e.tag === "blockquote") lista.push({ type: "quote", text: semParagrafos(e.inner) });
    else if (e.tag === "hr") lista.push({ type: "divider" });
    else if (e.tag === "table") {
      const linhas = [];
      const varrer = (trecho) => {
        for (const filho of elementos(trecho)) {
          if (filho.tag === "tr") linhas.push(elementos(filho.inner).filter((c) => c.tag === "td" || c.tag === "th"));
          else if (["thead", "tbody", "tfoot"].includes(filho.tag)) varrer(filho.inner);
        }
      };
      varrer(e.inner);
      if (!linhas.length) continue;
      const comCabecalho = linhas[0].every((c) => c.tag === "th");
      const cabecalho = comCabecalho ? linhas.shift() : [];
      lista.push({ type: "table", head: cabecalho.map((c) => semParagrafos(c.inner)), rows: linhas.map((l) => l.map((c) => semParagrafos(c.inner))) });
    } else lista.push({ type: "paragraph", text: e.inner });
  }
  return lista;
}

/* ── Publicação ─────────────────────────────────────────── */

async function principal() {
  const resumos = [];
  for (let inicio = 0; ; inicio += 50) {
    const pagina = await json(`${base}/articles?limit=50&offset=${inicio}`);
    resumos.push(...pagina);
    if (pagina.length < 50) break;
  }
  const artigos = [];
  for (const r of resumos) artigos.push(await json(`${base}/articles/${r.slug}`));
  if (!artigos.length) {
    console.log("blog-do-cms: o CMS não tem artigos publicados; o blog usa os arquivos do repositório.");
    return;
  }

  await mkdir(path.join(DADOS, "conteudo"), { recursive: true });
  await mkdir(CAPAS, { recursive: true });
  const lista = [], listaEs = {}, slugs = new Set();
  for (const a of artigos) {
    slugs.add(a.slug);
    let capa = "/fast-logo.svg";
    if (a.cover_url) {
      const resposta = await fetch(a.cover_url, { signal: AbortSignal.timeout(30000) });
      if (resposta.ok) {
        const tipo = resposta.headers.get("content-type") ?? "";
        const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif" }[tipo] ?? "webp";
        await writeFile(path.join(CAPAS, `${a.slug}.${ext}`), Buffer.from(await resposta.arrayBuffer()));
        capa = `/blog/cms/${a.slug}.${ext}`;
      }
    }
    const data = a.published_at.slice(0, 10);
    const resumo = a.excerpt || a.summary;
    lista.push({
      slug: a.slug, title: a.title, excerpt: resumo, category: a.category || "Novidades",
      categoryColor: CORES[a.category] ?? "#2E3338", coverImage: capa, coverAlt: a.cover_alt || a.title,
      publishedAt: data, readingTime: `${a.reading_minutes} min`, author: a.author || "Equipe Fast", tags: a.tags ?? [],
      content: [], ...(a.slug === DESTAQUE ? { featured: true } : {}),
    });
    const es = a.es && a.es.title ? {
      title: a.es.title, excerpt: a.es.excerpt || resumo, summary: a.es.excerpt || resumo, category: a.category || "Novidades",
      coverAlt: a.es.title, tags: a.tags ?? [],
    } : null;
    if (es) listaEs[a.slug] = es;
    const conteudo = {
      pt: { summary: resumo, content: blocos(a.body_html) },
      es: es && a.es.body_html ? { summary: es.summary, content: blocos(a.es.body_html) } : null,
    };
    await writeFile(path.join(DADOS, "conteudo", `${a.slug}.json`), JSON.stringify(conteudo));
  }
  // Artigos que saíram do CMS (despublicados ou excluídos) saem do blog.
  for (const arquivo of await readdir(path.join(DADOS, "conteudo"))) {
    if (arquivo.endsWith(".json") && !slugs.has(arquivo.slice(0, -5))) await rm(path.join(DADOS, "conteudo", arquivo));
  }
  if (!lista.some((p) => p.featured)) lista.sort((x, y) => y.publishedAt.localeCompare(x.publishedAt))[0].featured = true;
  await writeFile(path.join(DADOS, "lista.json"), JSON.stringify(lista, null, 1));
  await writeFile(path.join(DADOS, "lista.es.json"), JSON.stringify(listaEs, null, 1));
  console.log(`blog-do-cms: ${lista.length} artigos do CMS (${Object.keys(listaEs).length} com espanhol).`);
}

principal().catch((erro) => {
  console.warn("blog-do-cms: não foi possível ler o CMS (" + erro.message + "); o blog usa os arquivos do repositório.");
});
