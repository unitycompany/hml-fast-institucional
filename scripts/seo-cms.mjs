/* CMS FAST → SEO, na publicação do site: depois de gerar o HTML de cada página, troca o título e a
   descrição pelos que a equipe definiu no painel (Marketing → SEO). Página sem nada definido, ou
   CMS fora do ar, fica como está. Quando o SEO muda no painel, o CMS chama o deploy hook e o site é
   publicado de novo, já com os textos novos.
   Uso: node scripts/seo-cms.mjs <pasta do build> [domínio padrão no CMS]
   Variáveis: CMS_API_URL / VITE_CMS_API_URL e CMS_SITE_DOMAIN / VITE_CMS_SITE_DOMAIN. */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const [pasta = 'dist', dominioPadrao = ''] = process.argv.slice(2);
const API = (process.env.CMS_API_URL || process.env.VITE_CMS_API_URL || 'https://api.cms.fastdrywall.com.br').replace(/\/$/, '');
const DOMINIO = process.env.CMS_SITE_DOMAIN || process.env.VITE_CMS_SITE_DOMAIN || dominioPadrao;

const escapar = (texto) => texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function lerSeo() {
  if (!DOMINIO) return {};
  try {
    const resposta = await fetch(`${API}/public/sites/${DOMINIO}/seo`, { signal: AbortSignal.timeout(10000) });
    return resposta.ok ? await resposta.json() : {};
  } catch (erro) {
    console.warn('[seo-cms] CMS sem resposta, páginas ficam como estão:', erro?.message);
    return {};
  }
}

async function* arquivosHtml(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const caminho = join(dir, item.name);
    if (item.isDirectory()) { if (item.name !== 'assets' && item.name !== '_next') yield* arquivosHtml(caminho); }
    else if (item.name.endsWith('.html')) yield caminho;
  }
}

/** dist/index.html → "/", dist/sobre.html e dist/sobre/index.html → "/sobre" */
function rota(arquivo) {
  const partes = relative(pasta, arquivo).split(sep).join('/').replace(/\.html$/, '').replace(/(^|\/)index$/, '');
  return '/' + partes.replace(/\/$/, '');
}

/** Troca o content de <meta (name|property)="chave" ...> em qualquer ordem de atributos. */
function trocarMeta(html, chave, valor) {
  const tag = new RegExp(`<meta\\b[^>]*\\b(?:name|property)=["']${chave}["'][^>]*>`, 'gi');
  return html.replace(tag, (meta) => meta.replace(/\bcontent=(["'])[\s\S]*?\1/i, `content="${escapar(valor)}"`));
}

/* O site troca título e descrição pelo JavaScript (ao abrir e ao navegar). Este trecho, no fim do
   <head>, devolve os do CMS sempre que isso acontece, para o Google (que roda o JavaScript) ver o
   mesmo que a prévia de link. */
const manter = (mapa) => `<script data-cms-seo>(function(){var s=${JSON.stringify(mapa).replace(/</g, '\\u003c')};`
  + `function a(){var x=s[location.pathname.replace(/\\/$/,'')||'/'];if(!x)return;`
  + `if(x.title&&document.title!==x.title)document.title=x.title;`
  + `[['meta[name="description"]',x.description],['meta[property="og:title"]',x.title],['meta[property="og:description"]',x.description],`
  + `['meta[name="twitter:title"]',x.title],['meta[name="twitter:description"]',x.description]].forEach(function(q){`
  + `var t=document.head.querySelector(q[0]);if(t&&q[1]&&t.getAttribute('content')!==q[1])t.setAttribute('content',q[1])})}`
  + `new MutationObserver(a).observe(document.head,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['content']});a()})()</script>`;

const seo = await lerSeo();
const paginas = Object.keys(seo);
let trocadas = 0;
if (paginas.length) {
  for await (const arquivo of arquivosHtml(pasta)) {
    let html = await readFile(arquivo, 'utf8');
    if (!html.includes('data-cms-seo')) html = html.replace(/<\/head>/i, manter(seo) + '</head>');
    const ajuste = seo[rota(arquivo)];
    if (!ajuste || (!ajuste.title && !ajuste.description)) { await writeFile(arquivo, html); continue; }
    if (ajuste.title) {
      html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${escapar(ajuste.title)}</title>`);
      for (const chave of ['og:title', 'twitter:title']) html = trocarMeta(html, chave, ajuste.title);
    }
    if (ajuste.description) {
      for (const chave of ['description', 'og:description', 'twitter:description']) html = trocarMeta(html, chave, ajuste.description);
    }
    await writeFile(arquivo, html);
    trocadas += 1;
  }
}
console.log(`[seo-cms] ${paginas.length} página(s) com SEO no CMS, ${trocadas} arquivo(s) atualizado(s).`);
