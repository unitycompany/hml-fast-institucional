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

const BLOG_POSTS: BlogPost[] = [
  {
    slug: "drywall-vantagens-na-construcao-moderna",
    title: "Drywall: Vantagens na Construção Moderna",
    excerpt:
      "Descubra por que o Drywall se tornou o sistema construtivo mais utilizado em obras comerciais e residenciais no Brasil.",
    summary:
      "O drywall usa chapas de gesso fixadas a perfis de aço galvanizado para montar divisórias, forros e revestimentos internos. O sistema é leve, agiliza a obra e gera menos resíduos que a alvenaria. Com preenchimento adequado, pode melhorar o isolamento acústico.",
    category: "Drywall",
    categoryColor: "#2563EB",
    coverImage: "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp",
    coverAlt: "Ambiente moderno com paredes de Drywall",
    publishedAt: "2026-02-20",
    readingTime: "5 min",
    author: "Fast Sistemas Construtivos",
    tags: ["drywall", "construção", "inovação"],
    featured: true,
    content: [
      {
        type: "paragraph",
        text: "O Drywall revolucionou a construção civil brasileira nas últimas décadas. Com rapidez de execução, limpeza na obra e excelente desempenho acústico e térmico, o sistema de chapas de gesso acartonado se consolidou como a escolha número um para divisórias internas, forros e revestimentos.",
      },
      { type: "heading", text: "O que é Drywall?", level: 2 },
      {
        type: "paragraph",
        text: "O Drywall é um sistema construtivo a seco composto por chapas de gesso fixadas em estruturas de perfis metálicos (aço galvanizado). Diferente da alvenaria tradicional, não usa argamassa, tijolos ou água, o que torna a obra muito mais limpa e rápida.",
      },
      { type: "heading", text: "Principais vantagens", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Rapidez:</strong> uma parede de Drywall pode ser executada em até 3x menos tempo que alvenaria convencional.",
          "<strong>Leveza:</strong> o sistema pesa até 5 vezes menos que paredes tradicionais, gerando economia estrutural.",
          "<strong>Acústica:</strong> com o preenchimento adequado (lã de vidro ou lã de rocha), o Drywall oferece isolamento acústico superior.",
          "<strong>Flexibilidade:</strong> facilita reformas e alterações de layout sem grandes demolições.",
          "<strong>Sustentabilidade:</strong> gera até 80% menos resíduos em comparação à alvenaria.",
        ],
      },
      { type: "heading", text: "Onde utilizar?", level: 2 },
      {
        type: "paragraph",
        text: "O Drywall é indicado para escritórios, clínicas, escolas, residências, hotéis e hospitais. Pode ser usado em paredes divisórias, forros, revestimentos de paredes e até em nichos e estantes embutidas.",
      },
      {
        type: "quote",
        text: "O Drywall não é apenas uma parede — é uma plataforma de soluções construtivas que combina performance, estética e economia.",
        cite: "Equipe Técnica Fast Sistemas Construtivos",
      },
      { type: "heading", text: "Conte com a Fast", level: 2 },
      {
        type: "paragraph",
        text: "Com mais de 26 anos de mercado e a maior rede de lojas especializadas do Brasil, a Fast Sistemas Construtivos oferece todo o portfólio de produtos e assistência técnica para seu projeto em Drywall. Entre em contato e solicite um orçamento.",
      },
    ],
  },
  {
    slug: "steel-frame-a-revolucao-da-construcao-industrializada",
    title: "Steel Frame: A Revolução da Construção Industrializada",
    excerpt:
      "Conheça o sistema Steel Frame e entenda como ele está transformando a forma de construir casas e edifícios no Brasil.",
    summary:
      "O Steel Frame usa perfis leves de aço galvanizado como estrutura e painéis de fechamento, como placas cimentícias e OSB, para formar paredes, pisos e coberturas. A fabricação industrial agiliza a montagem e reduz o desperdício, enquanto as camadas isolantes ajudam no conforto térmico e acústico.",
    category: "Steel Frame",
    categoryColor: "#059669",
    coverImage: "/houses/casa-steel-frame-modelo-01.webp",
    coverAlt: "Casa construída com Steel Frame",
    publishedAt: "2026-02-15",
    readingTime: "6 min",
    author: "Fast Sistemas Construtivos",
    tags: ["steel frame", "construção industrializada", "inovação"],
    content: [
      {
        type: "paragraph",
        text: "O Steel Frame (ou Light Steel Frame) é um sistema construtivo industrializado que utiliza perfis de aço galvanizado como estrutura principal. Amplamente utilizado nos Estados Unidos, Japão e Europa, o sistema chegou ao Brasil com força e já está presente em milhares de obras.",
      },
      { type: "heading", text: "Como funciona o Steel Frame?", level: 2 },
      {
        type: "paragraph",
        text: "A estrutura é formada por perfis leves de aço galvanizado que substituem pilares, vigas e blocos de alvenaria. Sobre essa estrutura são fixados painéis de fechamento (como placas cimentícias e OSB), formando paredes, pisos e coberturas com alta performance.",
      },
      { type: "heading", text: "Vantagens do sistema", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Velocidade:</strong> uma casa de Steel Frame pode ficar pronta em até 1/3 do tempo da alvenaria.",
          "<strong>Precisão milimétrica:</strong> fabricação industrial garante encaixes perfeitos e menos desperdício.",
          "<strong>Conforto térmico e acústico:</strong> as camadas isolantes oferecem desempenho superior ao exigido pelas normas.",
          "<strong>Durabilidade:</strong> o aço galvanizado resiste à corrosão e tem vida útil superior a 50 anos.",
          "<strong>Sustentabilidade:</strong> até 90% dos materiais são recicláveis e a obra gera mínimo desperdício.",
        ],
      },
      { type: "heading", text: "Steel Frame na Fast", level: 2 },
      {
        type: "paragraph",
        text: "A Fast Sistemas Construtivos é referência nacional em Steel Frame, oferecendo desde os perfis estruturais até o acompanhamento técnico completo. Seja para construir ou reformar, conte com quem mais entende do assunto.",
      },
    ],
  },
  {
    slug: "isolamento-acustico-conforto-e-privacidade",
    title: "Isolamento Acústico: Conforto e Privacidade nos Seus Ambientes",
    excerpt:
      "Entenda como as soluções de isolamento acústico podem transformar a qualidade de vida em residências e espaços comerciais.",
    summary:
      "O isolamento acústico reduz a transmissão de ruídos aéreos e de impacto entre ambientes. Lãs de vidro, de rocha e de PET são opções para compor o sistema. Já os forros acústicos absorvem parte do som no próprio ambiente e reduzem a reverberação.",
    category: "Acústica",
    categoryColor: "#7C3AED",
    coverImage: "/others/cenario-com-uso-de-acustica-fast-sistemas-construtivos.webp",
    coverAlt: "Ambiente com tratamento acústico profissional",
    publishedAt: "2026-02-10",
    readingTime: "4 min",
    author: "Fast Sistemas Construtivos",
    tags: ["acústica", "isolamento", "conforto"],
    content: [
      {
        type: "paragraph",
        text: "O ruído excessivo é um dos maiores vilões da qualidade de vida nos centros urbanos. Barulhos de trânsito, vizinhos, obras e equipamentos mecânicos podem prejudicar o sono, a concentração e até a saúde.",
      },
      { type: "heading", text: "Por que investir em isolamento acústico?", level: 2 },
      {
        type: "paragraph",
        text: "O isolamento acústico adequado cria uma barreira eficiente contra ruídos aéreos e de impacto. Além de melhorar o conforto, é exigido pela norma ABNT NBR 15575 (Norma de Desempenho), que estabelece índices mínimos de isolamento para edificações residenciais.",
      },
      { type: "heading", text: "Soluções disponíveis", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Lã de vidro:</strong> excelente absorção acústica e leveza. Ideal para paredes, forros e dutos.",
          "<strong>Lã de rocha:</strong> alto desempenho acústico e térmico, resistente a altas temperaturas.",
          "<strong>Lã de PET:</strong> produzida a partir de garrafas PET recicladas, sustentável e eficiente.",
          "<strong>Forros acústicos:</strong> painéis como Ecophon absorvem o som do ambiente, reduzindo reverberação.",
        ],
      },
      {
        type: "quote",
        text: "Um bom projeto acústico não é luxo — é necessidade. A norma de desempenho exige e o conforto agradece.",
        cite: "Equipe Técnica Fast",
      },
      { type: "heading", text: "Fale com a Fast", level: 2 },
      {
        type: "paragraph",
        text: "Oferecemos toda a linha de produtos para isolamento acústico das marcas Isover, Ecophon e muito mais. Faça um orçamento e descubra a solução ideal para o seu projeto.",
      },
    ],
  },
  {
    slug: "pisos-vinilicos-praticidade-e-elegancia",
    title: "Pisos Vinílicos: Praticidade e Elegância para Todos os Ambientes",
    excerpt:
      "Saiba como os pisos vinílicos unem beleza, conforto e facilidade de manutenção em um único revestimento.",
    summary:
      "Pisos vinílicos combinam conforto ao toque e limpeza simples. São vendidos em réguas, mantas e placas, com opções para diferentes ambientes e intensidades de tráfego. Os modelos com sistema de encaixe permitem instalação sem cola.",
    category: "Pisos",
    categoryColor: "#D97706",
    coverImage: "/blog/pisos-vinilicos-capa.webp",
    coverAlt: "Ambiente com piso vinílico instalado",
    publishedAt: "2026-02-05",
    readingTime: "4 min",
    author: "Fast Sistemas Construtivos",
    tags: ["pisos", "vinílico", "design"],
    content: [
      {
        type: "paragraph",
        text: "Os pisos vinílicos se tornaram uma das opções mais populares para revestimento de pisos em residências, escritórios, clínicas e lojas. Com uma variedade incrível de texturas e cores, eles reproduzem fielmente a aparência da madeira, pedra e outros materiais naturais.",
      },
      { type: "heading", text: "Vantagens dos pisos vinílicos", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Instalação rápida:</strong> o sistema click permite instalação sem sujeira ou cola.",
          "<strong>Conforto térmico:</strong> agradável ao toque, mesmo em dias frios.",
          "<strong>Resistência à umidade:</strong> ideal para cozinhas, banheiros e áreas molhadas.",
          "<strong>Fácil manutenção:</strong> limpeza simples com pano úmido.",
          "<strong>Durabilidade:</strong> camada de proteção contra riscos e desgaste.",
        ],
      },
      { type: "heading", text: "Tipos de pisos vinílicos", level: 2 },
      {
        type: "paragraph",
        text: "Existem três principais formatos: vinílico em régua (simula madeira), vinílico em manta (aplicação contínua) e vinílico em placa (simula porcelanato ou pedra). Cada um é indicado para um tipo de ambiente e tráfego.",
      },
      { type: "heading", text: "Encontre na Fast", level: 2 },
      {
        type: "paragraph",
        text: "A Fast trabalha com as melhores marcas de pisos vinílicos do mercado, incluindo Ruffino. Visite uma de nossas lojas e veja de perto as opções disponíveis.",
      },
    ],
  },
  {
    slug: "forros-acusticos-ambiente-produtivo-e-silencioso",
    title: "Forros Acústicos: Como Criar Ambientes Produtivos e Silenciosos",
    excerpt:
      "Descubra como os forros acústicos melhoram a clareza do som e reduzem a reverberação em escritórios, escolas e hospitais.",
    summary:
      "Forros acústicos são painéis absorventes instalados no teto que reduzem a reverberação e deixam a fala mais clara. Podem ser feitos de fibra mineral ou lã de vidro e são indicados para ambientes como escritórios, escolas, hospitais, restaurantes e auditórios.",
    category: "Acústica",
    categoryColor: "#7C3AED",
    coverImage: "/others/cenario-com-uso-de-forros-acusticos-fast-sistemas-construtivos.webp",
    coverAlt: "Forro acústico em ambiente corporativo",
    publishedAt: "2026-01-28",
    readingTime: "5 min",
    author: "Fast Sistemas Construtivos",
    tags: ["forros", "acústica", "escritório"],
    content: [
      {
        type: "paragraph",
        text: "Ambientes com muito eco e reverberação prejudicam a compreensão da fala, aumentam a fadiga e diminuem a produtividade. A instalação de forros acústicos é a solução mais eficiente para controlar o som dentro de espaços fechados.",
      },
      { type: "heading", text: "Como funcionam?", level: 2 },
      {
        type: "paragraph",
        text: "Os forros acústicos são painéis de fibra mineral, lã de vidro ou outros materiais absorventes instalados no teto. Eles absorvem as ondas sonoras que atingem sua superfície, reduzindo o tempo de reverberação do ambiente.",
      },
      { type: "heading", text: "Onde são recomendados?", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Escritórios open-plan:</strong> reduzem o ruído ambiente e melhoram a concentração.",
          "<strong>Escolas:</strong> facilitam a compreensão do professor em sala de aula.",
          "<strong>Hospitais:</strong> criam ambientes mais calmos para pacientes e profissionais.",
          "<strong>Restaurantes:</strong> melhoram a experiência gastronômica com conversas mais claras.",
          "<strong>Auditórios:</strong> garantem inteligibilidade em eventos e apresentações.",
        ],
      },
      { type: "heading", text: "Ecophon: referência mundial", level: 3 },
      {
        type: "paragraph",
        text: "A Fast trabalha com forros Ecophon, marca da Saint-Gobain reconhecida mundialmente pela excelente absorção sonora e design sofisticado. São painéis modulares, fáceis de instalar e com opções para diversos tipos de ambientes.",
      },
      {
        type: "paragraph",
        text: "Entre em contato e solicite uma análise técnica para o seu projeto.",
      },
    ],
  },
  {
    slug: "esquadrias-de-pvc-durabilidade-e-eficiencia",
    title: "Esquadrias de PVC: Durabilidade e Eficiência Energética",
    excerpt:
      "Conheça as vantagens das esquadrias de PVC para vedação, isolamento térmico e acústico em construções modernas.",
    summary:
      "Esquadrias de PVC oferecem boa vedação e ajudam a reduzir a troca de calor. Com vidro duplo, podem melhorar o isolamento acústico. Por resistirem à corrosão e à maresia, são uma opção de baixa manutenção também para construções no litoral.",
    category: "Esquadrias",
    categoryColor: "#0891B2",
    coverImage: "/blog/esquadrias-de-pvc-capa.webp",
    coverAlt: "Janela de PVC em ambiente residencial",
    publishedAt: "2026-01-20",
    readingTime: "4 min",
    author: "Fast Sistemas Construtivos",
    tags: ["esquadrias", "PVC", "eficiência energética"],
    content: [
      {
        type: "paragraph",
        text: "As esquadrias de PVC têm ganhado cada vez mais espaço no mercado brasileiro. Já consolidadas na Europa e América do Norte, elas oferecem um nível de vedação, isolamento e durabilidade incomparável aos sistemas tradicionais de alumínio ou madeira.",
      },
      { type: "heading", text: "Por que escolher PVC?", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Isolamento térmico:</strong> o PVC tem condutividade térmica muito baixa, reduzindo ganhos e perdas de calor.",
          "<strong>Isolamento acústico:</strong> combinados com vidros duplos (insulados), bloqueiam até 45 dB de ruído externo.",
          "<strong>Durabilidade:</strong> resistente a maresia, chuva, sol e não sofre corrosão — vida útil acima de 50 anos.",
          "<strong>Baixa manutenção:</strong> não precisa de pintura ou verniz. Limpa-se com água e sabão neutro.",
          "<strong>Estética:</strong> disponíveis em diversas cores e acabamentos (inclusive madeirado).",
        ],
      },
      { type: "heading", text: "Aplicações ideais", level: 2 },
      {
        type: "paragraph",
        text: "As esquadrias de PVC são ideais para residências de alto padrão, hospitais, hotéis, escolas e edificações que precisam atender à norma de desempenho. Também são a melhor opção para regiões litorâneas por enfrentarem melhor a maresia.",
      },
      { type: "heading", text: "Fast: sua parceira em esquadrias", level: 2 },
      {
        type: "paragraph",
        text: "A Fast Sistemas Construtivos oferece esquadrias de PVC com projeto sob medida, instalação profissional e garantia. Fale conosco e descubra o modelo ideal para a sua obra.",
      },
    ],
  },
  // artigos trazidos do blog da FAST Sistemas (texto completo em artigos-fast/conteudo)
  ...ARTIGOS_FAST,
];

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
