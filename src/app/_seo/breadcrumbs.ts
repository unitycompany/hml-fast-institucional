import { absoluteUrl } from "@/app/seo";
import { comBarra } from "@/app/_seo/metadata";
import { idiomaDoCaminho, parDaRota, ROTAS_ES } from "@/i18n/idioma";

// Nome de cada rota nos dados de BreadcrumbList: [português, espanhol]. Só as rotas indexáveis; artigo do blog
// monta a própria trilha em blog/[slug]/page.tsx, para os títulos não entrarem no JS de todas as páginas.
const NOMES: Record<string, [string, string?]> = {
  "/steel-frame": ["Steel Frame", "Steel Frame"],
  "/steel-frame/perfis": ["Perfis", "Perfiles"],
  "/steel-frame/fachadas": ["Fachadas", "Fachadas"],
  "/steel-frame/sistemas": ["Sistemas", "Sistemas"],

  "/drywall": ["Drywall", "Drywall"],
  "/drywall/paredes": ["Paredes", "Paredes"],
  "/drywall/perfis": ["Perfis", "Perfiles"],
  "/drywall/complementos": ["Complementos", "Complementos"],

  "/acustica": ["Acústica", "Acústica"],
  "/acustica/tratamento-acustico": ["Tratamento Acústico", "Tratamiento Acústico"],
  "/acustica/tratamento-de-acustica": ["Projeto Acústico", "Proyecto Acústico"],
  "/acustica/la-de-vidro": ["Lã de Vidro", "Lana de Vidrio"],
  "/acustica/la-de-rocha": ["Lã de Rocha", "Lana de Roca"],
  "/acustica/la-de-pet": ["Lã de PET", "Lana de PET"],

  "/forros-acusticos": ["Forros Acústicos", "Cielorrasos Acústicos"],
  "/forros-acusticos/la-de-vidro": ["Lã de Vidro", "Lana de Vidrio"],
  "/forros-acusticos/mineral": ["Mineral", "Mineral"],
  "/forros-acusticos/drywall": ["Drywall", "Drywall"],

  "/forros-removiveis": ["Forros Removíveis", "Cielorrasos Desmontables"],
  "/forros-removiveis/isopor": ["Isopor", "EPS"],
  "/forros-removiveis/pvc": ["PVC", "PVC"],

  "/esquadrias-de-pvc": ["Esquadrias de PVC", "Aberturas de PVC"],
  "/pisos-vinilicos": ["Pisos Vinílicos", "Pisos vinílicos"],
  "/quartzolit": ["Quartzolit", "Quartzolit"],

  "/sobre": ["Sobre", "Quiénes Somos"],
  "/fast-sistemas-construtivos": ["Fast Sistemas Construtivos", "Fast Sistemas Construtivos"],
  "/max-steel": ["Max Steel", "Max Steel"],
  "/steel-conecta": ["Steel Conecta", "Steel Conecta"],
  "/fast-homes-build": ["Fast Homes & Build", "Fast Homes & Build"],
  "/atacado": ["Atacado", "Mayorista"],
  "/contato": ["Contato", "Contacto"],
  "/lojas": ["Lojas", "Tiendas"],
  "/calculadora-fast": ["Calculadora Fast", "Calculadora Fast"],
  "/fidelidade-fast": ["Fidelidade Fast", "Fidelidad Fast"],
  "/virar-franqueado-fast": ["Virar Franqueado", "Franquicia"],
  "/virar-franqueado-fast/fast-loja": ["Franquia Fast Loja", "Franquicia Fast Tienda"],
  "/virar-franqueado-fast/empresario": ["Para empresários", "Para empresarios"],
  "/virar-franqueado-fast/do-setor": ["Para quem é do setor", "Para quien es del sector"],
  "/blog": ["Blog", "Blog"],
  "/biblioteca": ["Biblioteca", "Biblioteca"],

  "/politicas": ["Políticas", "Políticas"],
  "/politicas/privacidade": ["Privacidade", "Privacidad"],
  "/politicas/cookies": ["Cookies", "Cookies"],
  "/politicas/termos": ["Termos", "Términos"],
  "/politicas/seguranca": ["Segurança", "Seguridad"],
  "/politicas/lgpd": ["LGPD", "LGPD"],
};

export type Migalha = { name: string; url: string };

// Trilha da página, da home até ela, no idioma da URL. Rota fora da tabela (home, admin, /obrigado) devolve null.
export function migalhasDaRota(caminho: string): Migalha[] | null {
  // com trailingSlash o usePathname pode vir com a barra final
  const limpo = caminho.length > 1 ? caminho.replace(/\/+$/, "") : caminho;
  const es = idiomaDoCaminho(limpo) === "es";
  const pt = es ? parDaRota(limpo)?.pt : limpo;
  if (!pt || pt === "/" || !NOMES[pt]) return null;

  const migalhas: Migalha[] = [{ name: es ? "Inicio" : "Início", url: absoluteUrl(es ? "/es/" : "/") }];
  let atual = "";
  for (const parte of pt.split("/").filter(Boolean)) {
    atual += `/${parte}`;
    const nome = NOMES[atual]?.[es ? 1 : 0];
    if (!nome) return null;
    migalhas.push({ name: nome, url: absoluteUrl(comBarra(es ? ROTAS_ES[atual] : atual)) });
  }
  return migalhas;
}
