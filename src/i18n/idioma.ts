// Rotas e idioma do site. Módulo puro: sem hook e sem import de valor, para servir a metadata, sitemap e componentes.
// O português continua na raiz (nenhuma URL indexada muda) e o espanhol fica em /es.

export type Idioma = "pt" | "es";

export const HTML_LANG: Record<Idioma, string> = { pt: "pt-BR", es: "es" };

// Par português -> espanhol de cada página. REGRA: toda página nova precisa de par aqui,
// rota em src/app/es/... e textos traduzidos (ver CLAUDE.md). Artigos do blog usam o mesmo slug
// (/blog/<slug> <-> /es/blog/<slug>), tratado em rotaEs/rotaPt abaixo.
export const ROTAS_ES: Record<string, string> = {
  "/": "/es",
  "/sobre": "/es/nosotros",
  "/fast-sistemas-construtivos": "/es/fast-sistemas-construtivos",
  "/max-steel": "/es/max-steel",
  "/steel-conecta": "/es/steel-conecta",
  "/fast-homes-build": "/es/fast-homes-build",

  "/steel-frame": "/es/steel-frame",
  "/steel-frame/perfis": "/es/steel-frame/perfiles",
  "/steel-frame/fachadas": "/es/steel-frame/fachadas",
  "/steel-frame/sistemas": "/es/steel-frame/sistemas",

  "/drywall": "/es/drywall",
  "/drywall/paredes": "/es/drywall/paredes",
  "/drywall/perfis": "/es/drywall/perfiles",
  "/drywall/complementos": "/es/drywall/complementos",

  "/acustica": "/es/acustica",
  "/acustica/tratamento-acustico": "/es/acustica/tratamiento-acustico",
  "/acustica/tratamento-de-acustica": "/es/acustica/proyecto-acustico",
  "/acustica/la-de-vidro": "/es/acustica/lana-de-vidrio",
  "/acustica/la-de-rocha": "/es/acustica/lana-de-roca",
  "/acustica/la-de-pet": "/es/acustica/lana-de-pet",

  "/forros-acusticos": "/es/cielorrasos-acusticos",
  "/forros-acusticos/la-de-vidro": "/es/cielorrasos-acusticos/lana-de-vidrio",
  "/forros-acusticos/mineral": "/es/cielorrasos-acusticos/mineral",
  "/forros-acusticos/drywall": "/es/cielorrasos-acusticos/drywall",

  "/forros-removiveis": "/es/cielorrasos-desmontables",
  "/forros-removiveis/isopor": "/es/cielorrasos-desmontables/eps",
  "/forros-removiveis/pvc": "/es/cielorrasos-desmontables/pvc",

  "/atacado": "/es/mayorista",
  "/contato": "/es/contacto",
  "/lojas": "/es/tiendas",
  "/calculadora-fast": "/es/calculadora-fast",
  "/fidelidade-fast": "/es/fidelidad-fast",
  "/blog": "/es/blog",
  "/biblioteca": "/es/biblioteca",
  "/obrigado": "/es/gracias",

  "/virar-franqueado-fast": "/es/franquicia",
  "/virar-franqueado-fast/fast-loja": "/es/franquicia/fast-tienda",
  "/virar-franqueado-fast/empresario": "/es/franquicia/empresario",
  "/virar-franqueado-fast/do-setor": "/es/franquicia/del-sector",

  "/esquadrias-de-pvc": "/es/aberturas-de-pvc",
  "/pisos-vinilicos": "/es/pisos-vinilicos",
  "/quartzolit": "/es/quartzolit",

  "/politicas": "/es/politicas",
  "/politicas/privacidade": "/es/politicas/privacidad",
  "/politicas/cookies": "/es/politicas/cookies",
  "/politicas/termos": "/es/politicas/terminos",
  "/politicas/lgpd": "/es/politicas/lgpd",
  "/politicas/seguranca": "/es/politicas/seguridad",
};

const ROTAS_PT: Record<string, string> = Object.fromEntries(
  Object.entries(ROTAS_ES).map(([pt, es]) => [es, pt]),
);

const semBarra = (caminho: string) => (caminho.length > 1 && caminho.endsWith("/") ? caminho.slice(0, -1) : caminho);

export function idiomaDoCaminho(caminho: string | null | undefined): Idioma {
  if (!caminho) return "pt";
  return caminho === "/es" || caminho.startsWith("/es/") ? "es" : "pt";
}

// Traduz só o caminho do link: âncora, parâmetros e barra final seguem iguais. Link externo ou rota sem par não muda.
// Artigos do blog: mesmo slug nos dois idiomas (/blog/<slug> <-> /es/blog/<slug>).
const ARTIGO_PT = /^\/blog\/([^/]+)$/;
const ARTIGO_ES = /^\/es\/blog\/([^/]+)$/;
function rotaEs(caminho: string): string | undefined {
  const m = caminho.match(ARTIGO_PT);
  return ROTAS_ES[caminho] ?? (m ? `/es/blog/${m[1]}` : undefined);
}
function rotaPt(caminho: string): string | undefined {
  const m = caminho.match(ARTIGO_ES);
  return ROTAS_PT[caminho] ?? (m ? `/blog/${m[1]}` : undefined);
}

export function localizar(href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const fim = href.search(/[?#]/);
  const caminho = fim === -1 ? href : href.slice(0, fim);
  const resto = fim === -1 ? "" : href.slice(fim);
  const destino = rotaEs(semBarra(caminho));
  if (!destino) return href;
  return `${destino}${caminho.length > 1 && caminho.endsWith("/") ? "/" : ""}${resto}`;
}

// Par da página atual no outro idioma, para o seletor. Página sem par leva à home do outro idioma.
export function contraparte(caminho: string | null | undefined): string {
  const atual = semBarra(caminho || "/");
  if (idiomaDoCaminho(atual) === "es") return `${rotaPt(atual) ?? "/"}`;
  return rotaEs(atual) ?? "/es";
}

// Par da URL para o hreflang: { pt, es } quando as duas versões existem.
export function parDaRota(caminho: string): { pt: string; es: string } | null {
  const atual = semBarra(caminho);
  const es = rotaEs(atual);
  if (es) return { pt: atual, es };
  const pt = rotaPt(atual);
  if (pt) return { pt, es: atual };
  return null;
}
