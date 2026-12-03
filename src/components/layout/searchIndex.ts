/**
 * Índice de pesquisa global do site.
 *
 * Cada entrada é um "documento" com título, descrição, palavras-chave
 * e a URL de destino. O componente SearchBar faz fuzzy matching
 * contra esses campos para produzir resultados instantâneos.
 */

import type { IconSvg } from "@/components/icons/Icon";
import {
  ArticleIcon,
  BookOpenIcon,
  BrowserIcon,
  CalculatorIcon,
  CheckerboardIcon,
  CubeIcon,
  CubeTransparentIcon,
  EarSlashIcon,
  FireIcon,
  GearIcon,
  GridFourIcon,
  HouseLineIcon,
  HouseSimpleIcon,
  LeafIcon,
  MapTrifoldIcon,
  MountainsIcon,
  PackageIcon,
  PaintBucketIcon,
  ParallelogramIcon,
  PhoneCallIcon,
  RowsIcon,
  ShoppingCartIcon,
  SpeakerSlashIcon,
  SquareHalfIcon,
  SquaresFourIcon,
  ListDashesIcon,
  StackSimpleIcon,
  StarIcon,
  StorefrontIcon,
  WallIcon,
  WavesIcon,
  WaveSawtoothIcon,
  WaveSquareIcon,
  WindowsLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { BUSCA_PALAVRAS_ES, BUSCA_SINONIMOS_ES } from "@/i18n/es/busca";

// ─── Tipos ───────────────────────────────────────────────

export interface SearchEntry {
  /** Título exibido no resultado */
  title: string;
  /** Descrição curta */
  description: string;
  /** URL de destino */
  href: string;
  /** Palavras-chave extras (invisíveis) para matching */
  keywords: string[];
  /** Ícone Phosphor */
  icon?: IconSvg;
  /** Cor do ícone */
  colorKey?: string;
  /** Categoria visual */
  category: string;
  /** Se true, abre em nova aba */
  targetBlank?: boolean;
}

// ─── Catálogo de páginas ─────────────────────────────────

export const SEARCH_INDEX: SearchEntry[] = [
  // ── Steel Frame ──
  {
    title: "Steel Frame",
    description: "Construção a seco com tecnologia Steel Frame",
    href: "/steel-frame",
    keywords: [
      "construção a seco", "casa steel frame", "estrutura metálica", "casa pré fabricada", "construção industrializada",
      // Ganchos de solução
      "construir rápido", "obra rápida", "construção leve", "construção moderna", "construir barato",
      "construção sustentável", "ecológico", "menos entulho", "obra limpa", "sem sujeira",
      "casa moderna", "casa bonita", "casa resistente", "casa segura", "parede resistente",
      "ampliar casa", "reforma rápida", "segundo andar", "andar superior", "sobrado",
      "quero construir", "fazer uma casa", "montar casa", "edificar", "erguer",
      "terminar obra rápido", "prazo curto", "obra seca", "sem água na obra",
      "economia na obra", "custo benefício", "melhor forma de construir",
    ],
    icon: HouseLineIcon,
    colorKey: "#1D4ED8",
    category: "Steel Frame",
  },
  {
    title: "Perfis de Steel Frame",
    description: "Perfis metálicos galvanizados para estruturas",
    href: "/steel-frame/perfis",
    keywords: [
      "guia", "montante", "perfil metálico", "galvanizado", "aço",
      "estrutura leve", "perfil resistente", "estrutura para parede", "armação metálica",
      "montar estrutura", "esqueleto da casa", "perfil para construir",
    ],
    icon: StackSimpleIcon,
    colorKey: "#2563EB",
    category: "Steel Frame",
  },
  {
    title: "Sistemas em Steel Frame",
    description: "Sistemas construtivos modulares completos",
    href: "/steel-frame/sistemas",
    keywords: [
      "sistema construtivo", "modular", "parede externa", "laje",
      "parede completa", "sistema pronto", "solução completa", "kit construção",
      "parede resistente", "parede térmica", "parede acústica", "parede com isolamento",
      "fechar parede", "levantar parede", "montar parede",
    ],
    icon: CubeIcon,
    colorKey: "#3B82F6",
    category: "Steel Frame",
  },
  {
    title: "Fachadas em Steel Frame",
    description: "Soluções leves e modernas para fachadas",
    href: "/steel-frame/fachadas",
    keywords: [
      "fachada", "revestimento externo", "placa cimentícia",
      "frente da casa", "fachada moderna", "fachada bonita", "acabamento externo",
      "pintura externa", "revestir fachada", "renovar fachada", "frente de loja",
    ],
    icon: WallIcon,
    colorKey: "#60A5FA",
    category: "Steel Frame",
  },

  // ── Drywall ──
  {
    title: "Drywall",
    description: "Paredes, forros e divisórias em drywall",
    href: "/drywall",
    keywords: [
      "gesso acartonado", "parede interna", "divisória", "forro", "placa",
      // Ganchos de solução
      "dividir ambiente", "separar cômodo", "criar quarto", "fazer parede",
      "parede leve", "parede fina", "parede rápida", "parede barata",
      "fechar vão", "separar sala", "escritório", "home office",
      "reforma sem sujeira", "reforma rápida", "reforma barata", "reforma leve",
      "obra seca", "sem quebradeira", "sem entulho", "sem bagunça",
      "instalar rápido", "prático", "versátil", "limpo",
    ],
    icon: BrowserIcon,
    colorKey: "#B91C1C",
    category: "Drywall",
  },
  {
    title: "Perfis de Drywall",
    description: "Perfis metálicos para drywall",
    href: "/drywall/perfis",
    keywords: [
      "montante", "guia", "perfil", "estrutura",
      "armar parede", "base da parede", "estrutura interna", "trilho",
    ],
    icon: ListDashesIcon,
    colorKey: "#DC2626",
    category: "Drywall",
  },
  {
    title: "Placas de Alta Performance",
    description: "Paredes internas e divisórias de alta qualidade",
    href: "/drywall/paredes",
    keywords: [
      "placa", "resistente ao fogo", "resistente à umidade", "RU", "RF", "standard",
      "placa verde", "placa rosa", "placa para banheiro", "placa para cozinha",
      "área úmida", "proteção contra incêndio", "resistente a chama",
      "parede de qualidade", "parede durável", "parede segura",
    ],
    icon: SquareHalfIcon,
    colorKey: "#EF4444",
    category: "Drywall",
  },
  {
    title: "Acabamentos e Fixação",
    description: "Acessórios e complementos para drywall",
    href: "/drywall/complementos",
    keywords: [
      "massa", "fita", "parafuso", "cantoneira", "acabamento", "junta",
      "finalizar parede", "tratar junta", "fechar emenda", "alisar parede",
      "quina de parede", "proteger canto", "material de acabamento",
    ],
    icon: CheckerboardIcon,
    colorKey: "#F87171",
    category: "Drywall",
  },

  // ── Forros Acústicos ──
  {
    title: "Forros Acústicos",
    description: "Forros com absorção sonora profissional",
    href: "/forros-acusticos",
    keywords: [
      "forro acústico", "absorção sonora", "teto acústico",
      "tirar eco", "reduzir eco", "melhorar som", "conforto no teto",
      "teto bonito", "teto moderno", "teto profissional",
      "sala de reunião", "auditório", "escritório", "consultório",
      "ambiente profissional", "qualidade do som",
    ],
    icon: SpeakerSlashIcon,
    colorKey: "#6D28D9",
    category: "Forros Acústicos",
  },
  {
    title: "Forro de Lã de Vidro",
    description: "Leve, fácil instalação e ótimo desempenho",
    href: "/forros-acusticos/la-de-vidro",
    keywords: [
      "lã de vidro", "forro isover", "isolamento térmico",
      "forro leve", "forro barato", "forro térmico", "forro fácil de instalar",
      "proteger do calor", "isolar calor", "teto fresco",
    ],
    icon: WaveSawtoothIcon,
    colorKey: "#7C3AED",
    category: "Forros Acústicos",
  },
  {
    title: "Forro Mineral",
    description: "Absorção sonora profissional para escritórios",
    href: "/forros-acusticos/mineral",
    keywords: [
      "forro mineral", "armstrong", "escritório", "NRC",
      "forro corporativo", "forro comercial", "teto de escritório",
      "ambiente silencioso", "reduzir barulho no trabalho",
    ],
    icon: MountainsIcon,
    colorKey: "#8B5CF6",
    category: "Forros Acústicos",
  },
  {
    title: "Forro de Drywall",
    description: "Versatilidade e acabamento refinado",
    href: "/forros-acusticos/drywall",
    keywords: [
      "forro gesso", "rebaixamento", "sanca",
      "rebaixar teto", "esconder fiação", "esconder tubulação",
      "teto rebaixado", "teto elegante", "iluminação embutida", "spot de luz",
    ],
    icon: RowsIcon,
    colorKey: "#A78BFA",
    category: "Forros Acústicos",
  },

  // ── Acústica ──
  {
    title: "Acústica",
    description: "Soluções completas de conforto acústico",
    href: "/acustica",
    keywords: [
      "acústica", "isolamento sonoro", "conforto acústico", "som", "ruído", "barulho",
      "vizinho barulhento", "barulho da rua", "muito barulho", "não aguento barulho",
      "privacidade", "silêncio", "paz", "sossego", "meu vizinho faz barulho",
      "isolar som", "bloquear barulho", "parede anti ruído", "parede à prova de som",
      "estúdio de música", "sala de música", "home studio", "podcast",
      "igreja", "templo", "casa de show", "bar", "restaurante",
    ],
    icon: WavesIcon,
    colorKey: "#3730A3",
    category: "Acústica",
  },
  {
    title: "Tratamento Acústico",
    description: "Isolamento sonoro profissional para ambientes",
    href: "/acustica/tratamento-acustico",
    keywords: [
      "tratamento acústico", "isolamento", "estúdio", "sala de reunião",
      "absorver som", "tratar reverberação", "acústica profissional",
      "projeto acústico", "norma de ruído", "NBR", "laudo acústico",
      "como isolar som", "parede acústica", "piso acústico", "teto acústico",
    ],
    icon: EarSlashIcon,
    colorKey: "#4338CA",
    category: "Acústica",
  },
  {
    title: "Lã de Vidro",
    description: "Isolamento térmico e acústico eficiente",
    href: "/acustica/la-de-vidro",
    keywords: [
      "lã de vidro", "isover", "isolante", "térmico",
      "casa quente", "muito calor", "frio demais", "proteger do calor",
      "isolar temperatura", "conforto térmico", "economia energia", "ar condicionado",
      "isolamento de parede", "recheio de parede",
    ],
    icon: WaveSquareIcon,
    colorKey: "#4F46E5",
    category: "Acústica",
  },
  {
    title: "Lã de Rocha",
    description: "Alta resistência ao fogo e isolamento",
    href: "/acustica/la-de-rocha",
    keywords: [
      "lã de rocha", "rockwool", "fireproof", "resistente ao fogo",
      "proteção contra incêndio", "segurança contra fogo", "não pega fogo",
      "material incombustível", "saída de emergência", "corta fogo",
      "isolante industrial", "alta temperatura",
    ],
    icon: FireIcon,
    colorKey: "#6366F1",
    category: "Acústica",
  },
  {
    title: "Lã de Pet",
    description: "Isolamento sustentável de material reciclado",
    href: "/acustica/la-de-pet",
    keywords: [
      "lã de pet", "sustentável", "reciclado", "ecológico", "verde",
      "material reciclado", "garrafa pet", "eco friendly", "meio ambiente",
      "isolante verde", "construção sustentável", "green building",
    ],
    icon: LeafIcon,
    colorKey: "#818CF8",
    category: "Acústica",
  },

  // ── Forros Removíveis ──
  {
    title: "Forros Removíveis",
    description: "Forros práticos e versáteis",
    href: "/forros-removiveis",
    keywords: [
      "forro removível", "forro modular", "teto falso",
      "trocar forro", "forro fácil", "manutenção fácil", "acessar tubulação",
      "forro comercial", "forro de loja", "teto desmontável",
    ],
    icon: SquaresFourIcon,
    colorKey: "#B45309",
    category: "Forros Removíveis",
  },
  {
    title: "Forro de PVC",
    description: "Durável e resistente à umidade",
    href: "/forros-removiveis/pvc",
    keywords: [
      "pvc", "forro banheiro", "cozinha", "área de serviço", "umidade",
      "não mofa", "anti mofo", "resistente à água", "forro lavável",
      "forro para área molhada", "forro para piscina", "forro higiênico",
      "forro barato", "forro durável", "fácil limpeza",
    ],
    icon: ParallelogramIcon,
    colorKey: "#D97706",
    category: "Forros Removíveis",
  },
  {
    title: "Forro de Isopor (EPS)",
    description: "Leve e fácil instalação",
    href: "/forros-removiveis/isopor",
    keywords: [
      "isopor", "eps", "forro barato", "térmico",
      "forro mais barato", "forro econômico", "forro leve",
      "isolar calor", "proteção térmica", "forro simples", "instalar sozinho",
      "forro para quarto", "forro residencial",
    ],
    icon: CubeTransparentIcon,
    colorKey: "#F59E0B",
    category: "Forros Removíveis",
  },

  // ── Novidades ──
  {
    title: "Casas Pré Fabricadas",
    description: "Casas modulares completas — Fast Homes",
    href: "https://www.fasthomes.com.br/",
    keywords: [
      "casa pré fabricada", "fast homes", "casa modulada", "casa pronta",
      "casa rápida", "casa em pouco tempo", "casa de steel frame",
      "quero uma casa", "comprar casa", "casa nova", "casa econômica",
      "casa personalizada", "projeto de casa", "casa sob medida",
      "construir do zero", "primeira casa", "minha casa",
    ],
    icon: HouseSimpleIcon,
    colorKey: "#065F46",
    category: "Novidades",
    targetBlank: true,
  },
  {
    title: "Esquadrias de PVC",
    description: "Janelas e portas premium de PVC",
    href: "/esquadrias-de-pvc",
    keywords: [
      "janela", "porta", "esquadria", "pvc", "vedação",
      "trocar janela", "janela que veda", "janela anti ruído", "janela acústica",
      "janela térmica", "janela que não enferruja", "janela durável",
      "porta de correr", "porta balcão", "porta de entrada",
      "vedar janela", "entra vento", "entra água", "infiltração na janela",
      "janela bonita", "janela moderna", "janela branca",
    ],
    icon: WindowsLogoIcon,
    colorKey: "#047857",
    category: "Novidades",
  },
  {
    title: "Pisos Vinílicos",
    description: "Elegância e praticidade para ambientes",
    href: "/pisos-vinilicos",
    keywords: [
      "piso vinílico", "revestimento", "piso laminado", "lvt",
      "trocar piso", "piso bonito", "piso barato", "piso fácil de instalar",
      "piso silencioso", "piso confortável", "piso anti alérgico",
      "piso para quarto", "piso para sala", "piso para escritório",
      "piso de madeira", "imita madeira", "parece madeira", "visual de madeira",
      "piso resistente", "piso prático", "piso sem rejunte",
    ],
    icon: GridFourIcon,
    colorKey: "#059669",
    category: "Novidades",
  },
  {
    title: "Quartzolit",
    description: "Argamassas, rejuntes e impermeabilizantes",
    href: "/quartzolit",
    keywords: [
      "quartzolit", "argamassa", "rejunte", "impermeabilizante",
      "colar piso", "assentar piso", "colar azulejo", "assentar cerâmica",
      "rejuntar", "impermeabilizar", "tratamento de parede",
      "parede infiltrando", "umidade na parede", "mofo na parede",
      "preparar parede", "nivelar parede", "massa corrida",
    ],
    icon: PaintBucketIcon,
    colorKey: "#10B981",
    category: "Novidades",
  },
  {
    title: "Fidelidade Fast",
    description: "Programa de fidelidade exclusivo",
    href: "/fidelidade-fast",
    keywords: [
      "fidelidade", "pontos", "desconto", "benefício", "programa",
      "ganhar desconto", "acumular pontos", "trocar pontos", "prêmio",
      "comprar e ganhar", "vantagem", "economizar", "cashback",
    ],
    icon: StarIcon,
    colorKey: "#34D399",
    category: "Novidades",
  },
  {
    title: "Calculadora Fast",
    description: "Calcule materiais para sua obra",
    href: "/calculadora-fast",
    keywords: [
      "calculadora", "calcular material", "orçamento", "quantidade",
      "quanto material preciso", "quantas placas", "quantos perfis",
      "lista de material", "calcular obra", "estimar custo",
      "planejar obra", "dimensionar", "metragem",
    ],
    icon: CalculatorIcon,
    colorKey: "#6EE7B7",
    category: "Novidades",
  },

  // ── Institucional ──
  {
    title: "Virar Franqueado",
    description: "Seja dono do seu negócio Fast",
    href: "/virar-franqueado-fast",
    keywords: [
      "franquia", "franqueado", "investimento", "negócio próprio",
      "abrir loja", "empreender", "ser dono", "renda própria",
      "oportunidade de negócio", "investir na construção", "retorno financeiro",
      "trabalhar para mim", "ter meu negócio", "abrir empresa",
    ],
    icon: MapTrifoldIcon,
    colorKey: "#115E59",
    category: "Explore",
  },
  {
    title: "Loja Online",
    description: "Compre pelo catálogo Fast",
    href: "https://shop.fastsistemasconstrutivos.com.br",
    keywords: [
      "loja", "comprar", "catálogo", "e-commerce", "shop",
      "comprar online", "pedir material", "encomendar", "fazer pedido",
      "quero comprar", "onde comprar", "como comprar",
    ],
    icon: ShoppingCartIcon,
    colorKey: "#0F766E",
    category: "Explore",
    targetBlank: true,
  },
  {
    title: "Unidades Fast",
    description: "Encontre a loja mais próxima",
    href: "/lojas",
    keywords: [
      "loja", "unidade", "endereço", "filial", "mais próxima", "onde fica",
      "perto de mim", "loja mais perto", "visitar loja", "ir na loja",
      "horário de funcionamento", "localização", "mapa",
    ],
    icon: StorefrontIcon,
    colorKey: "#0D9488",
    category: "Explore",
  },
  {
    title: "Sobre a Fast",
    description: "Nossa história, missão e valores",
    href: "/sobre",
    keywords: [
      "sobre", "história", "missão", "valores", "quem somos", "empresa",
      "confiável", "experiência", "tradição", "quantos anos", "desde quando",
    ],
    icon: BookOpenIcon,
    colorKey: "#14B8A6",
    category: "Explore",
  },
  {
    title: "Blog",
    description: "Artigos, dicas e tendências da construção",
    href: "/blog",
    keywords: [
      "blog", "artigo", "dica", "notícia", "construção",
      "aprender sobre", "como fazer", "tutorial", "guia", "passo a passo",
      "tendência", "novidade", "inspiração",
    ],
    icon: ArticleIcon,
    colorKey: "#2DD4BF",
    category: "Explore",
  },
  {
    title: "Contato",
    description: "Fale com a equipe Fast",
    href: "/contato",
    keywords: [
      "contato", "falar", "mensagem", "telefone", "e-mail", "whatsapp", "atendimento",
      "tirar dúvida", "preciso de ajuda", "suporte", "reclamação", "elogio",
      "solicitar orçamento", "pedir orçamento", "falar com vendedor",
      "agendar visita", "visita técnica",
    ],
    icon: PhoneCallIcon,
    colorKey: "#15803D",
    category: "Explore",
  },
  {
    title: "Atacado Fast",
    description: "Compras em grande volume com desconto",
    href: "/atacado",
    keywords: [
      "atacado", "grande volume", "desconto", "revendedor", "preço",
      "comprar em quantidade", "preço de atacado", "melhor preço",
      "obra grande", "construtora", "empreiteira", "revender",
    ],
    icon: PackageIcon,
    colorKey: "#EA580C",
    category: "Explore",
  },
];

// Índice mostrado em /es: textos em espanhol e link para a rota /es. O título em português segue pesquisável.
export function indiceEmEspanhol(t: (pt: string) => string, rota: (href: string) => string): SearchEntry[] {
  return SEARCH_INDEX.map((entry) => ({
    ...entry,
    title: t(entry.title),
    description: t(entry.description),
    category: t(entry.category),
    href: rota(entry.href),
    keywords: [...(BUSCA_PALAVRAS_ES[entry.href] ?? []), entry.title],
  }));
}

// ─── Motor de busca inteligente ──────────────────────────

/**
 * Remove acentos e normaliza para lowercase.
 */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Levenshtein distance – tolerância a erros de digitação.
 * Retorna o número mínimo de edições (inserir, remover, substituir).
 */
function levenshtein(a: string, b: string): number {
  const la = a.length;
  const lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;

  // Optimização: se diferenças > limite aceitável, corta cedo
  if (Math.abs(la - lb) > 3) return Math.abs(la - lb);

  const prev = Array.from({ length: lb + 1 }, (_, i) => i);
  const curr = new Array(lb + 1);

  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,     // deletar
        curr[j - 1] + 1, // inserir
        prev[j - 1] + cost, // substituir
      );
    }
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }

  return curr[lb];
}

/**
 * Mapa de sinônimos / erros comuns / abreviações em PT-BR.
 * Chave: o que o usuário pode digitar. Valor: termos que devem matchear.
 */
const SYNONYMS: Record<string, string[]> = {
  // ── Produtos ──
  "gesso": ["drywall", "placa", "forro"],
  "placa de gesso": ["drywall"],
  "parede seca": ["drywall"],
  "construcao seca": ["drywall", "steel frame"],
  "casa": ["steel frame", "construcao", "casa pre fabricada"],
  "casas": ["steel frame", "construcao", "casa pre fabricada"],
  "metal": ["steel frame", "perfis", "estrutura metalica"],
  "metalica": ["steel frame", "perfis"],
  "pvc": ["esquadrias", "janela", "porta"],
  "janela": ["esquadrias", "pvc"],
  "janelas": ["esquadrias", "pvc"],
  "porta": ["esquadrias", "pvc"],
  "portas": ["esquadrias", "pvc"],
  "chao": ["piso", "vinilico"],
  "carpete": ["piso", "vinilico"],
  "piso": ["vinilico", "pisos"],
  "pisos": ["vinilico", "piso"],
  "teto": ["forro", "forros"],
  "tetos": ["forro", "forros"],
  "som": ["acustica", "acustico", "isolamento"],
  "barulho": ["acustica", "acustico", "isolamento", "esquadrias"],
  "ruido": ["acustica", "acustico", "isolamento", "esquadrias"],
  "silencio": ["acustica", "acustico", "forro acustico"],
  "la": ["la de vidro", "isolamento"],
  "isopor": ["eps", "isopor"],
  "argamassa": ["quartzolit"],
  "massa": ["quartzolit", "argamassa"],
  "rejunte": ["quartzolit"],
  "cimento": ["quartzolit"],

  // ── Institucional ──
  "loja": ["lojas", "unidades", "franquia"],
  "endereço": ["lojas", "unidades", "contato"],
  "endereco": ["lojas", "unidades", "contato"],
  "telefone": ["contato", "whatsapp"],
  "whatsapp": ["contato"],
  "zap": ["contato", "whatsapp"],
  "franquia": ["franqueado", "virar franqueado"],
  "trabalhar": ["franqueado", "virar franqueado"],
  "emprego": ["franqueado"],
  "orcamento": ["contato", "orcamento", "calculadora"],
  "preco": ["contato", "orcamento", "calculadora"],
  "valor": ["contato", "orcamento", "calculadora"],
  "quanto custa": ["contato", "orcamento", "calculadora"],
  "calculadora": ["calculadora fast", "calcular"],
  "calcular": ["calculadora fast"],
  "calculo": ["calculadora fast"],

  // ── Soluções / Intenção do usuário ──
  "barato": ["drywall", "isopor", "eps", "economico", "pvc", "steel frame"],
  "economico": ["drywall", "isopor", "eps", "barato", "pvc", "atacado"],
  "econômico": ["drywall", "isopor", "eps", "barato", "pvc", "atacado"],
  "leve": ["drywall", "steel frame", "isopor", "pvc", "la de vidro"],
  "rapido": ["steel frame", "drywall", "construcao seca", "piso vinilico"],
  "rápido": ["steel frame", "drywall", "construcao seca", "piso vinilico"],
  "moderno": ["steel frame", "piso vinilico", "esquadrias", "drywall"],
  "bonito": ["piso vinilico", "esquadrias", "fachadas", "drywall"],
  "sustentavel": ["steel frame", "la de pet", "reciclado", "ecologico"],
  "ecologico": ["la de pet", "steel frame", "sustentavel"],
  "resistente": ["steel frame", "la de rocha", "pvc", "quartzolit"],
  "duravel": ["steel frame", "pvc", "piso vinilico", "quartzolit"],
  "seguro": ["la de rocha", "steel frame", "resistente ao fogo"],
  "limpo": ["drywall", "steel frame", "obra seca", "piso vinilico"],
  "pratico": ["drywall", "piso vinilico", "forro pvc", "forro removivel"],
  "facil": ["drywall", "piso vinilico", "forro pvc", "isopor"],

  // ── Problemas / Dores do usuário ──
  "calor": ["la de vidro", "la de rocha", "isolamento termico", "eps", "isopor"],
  "frio": ["la de vidro", "la de rocha", "isolamento termico", "esquadrias"],
  "quente": ["la de vidro", "la de rocha", "isolamento termico", "eps"],
  "mofo": ["quartzolit", "impermeabilizante", "pvc", "drywall"],
  "umidade": ["quartzolit", "impermeabilizante", "pvc", "drywall"],
  "infiltracao": ["quartzolit", "impermeabilizante", "esquadrias"],
  "goteira": ["quartzolit", "impermeabilizante"],
  "vento": ["esquadrias", "pvc", "vedacao"],
  "chuva": ["esquadrias", "pvc", "vedacao", "impermeabilizante"],
  "vizinho": ["acustica", "isolamento sonoro", "drywall", "la de vidro"],
  "eco": ["acustica", "forro acustico", "tratamento acustico"],
  "reverberacao": ["acustica", "forro acustico"],

  // ── Contextos / Ambientes ──
  "reforma": ["drywall", "piso vinilico", "forro", "quartzolit"],
  "construir": ["steel frame", "drywall", "construcao", "calculadora"],
  "ampliar": ["steel frame", "drywall", "construir"],
  "escritorio": ["forro acustico", "forro mineral", "drywall", "piso vinilico"],
  "banheiro": ["pvc", "drywall", "quartzolit", "impermeabilizante"],
  "cozinha": ["pvc", "drywall", "quartzolit"],
  "quarto": ["drywall", "acustica", "piso vinilico", "forro"],
  "sala": ["drywall", "piso vinilico", "forro", "acustica"],
  "comercial": ["forro mineral", "forro acustico", "drywall", "piso vinilico"],
  "loja comercial": ["forro mineral", "drywall", "piso vinilico"],
  "igreja": ["acustica", "tratamento acustico", "forro acustico"],
  "estudio": ["acustica", "tratamento acustico", "la de vidro", "la de rocha"],
  "podcast": ["acustica", "tratamento acustico", "la de vidro"],
  "home office": ["drywall", "acustica", "piso vinilico"],
  "obra": ["steel frame", "drywall", "calculadora", "contato"],
  "segundo andar": ["steel frame", "laje", "estrutura"],
  "sobrado": ["steel frame", "laje", "estrutura"],

  // ── Ações do usuário ──
  "dividir": ["drywall", "divisoria"],
  "separar": ["drywall", "divisoria"],
  "fechar": ["drywall", "fachada", "steel frame"],
  "trocar": ["piso vinilico", "esquadrias", "forro"],
  "instalar": ["drywall", "forro", "piso vinilico", "esquadrias"],
  "comprar": ["loja", "shop", "atacado"],
  "isolar": ["acustica", "la de vidro", "la de rocha", "isolamento"],

  // ── Erros comuns de digitação ──
  "draiwall": ["drywall"],
  "drywaal": ["drywall"],
  "draywall": ["drywall"],
  "driwall": ["drywall"],
  "draiuol": ["drywall"],
  "stell": ["steel frame"],
  "stell frame": ["steel frame"],
  "stil": ["steel frame"],
  "steel freme": ["steel frame"],
  "esquadria": ["esquadrias"],
  "acustico": ["acustica"],
  "vinilico": ["pisos vinilicos"],
  "quartzolit": ["quartzolit"],
  "quartizolit": ["quartzolit"],
  "quartzolite": ["quartzolit"],
  "quatzolite": ["quartzolit"],
  "quatzolit": ["quartzolit"],
  "removivel": ["forro removivel", "forros removiveis"],
  "atacadao": ["atacado"],
  "blog": ["blog", "artigo"],
  "artigo": ["blog", "artigo"],
  "artigos": ["blog", "artigo"],
  "noticia": ["blog", "artigo"],
  "noticias": ["blog", "artigo"],
  "fachada": ["fachadas", "steel frame"],
  "fachadas": ["fachadas", "steel frame"],
};

/**
 * Expande os termos de busca com sinônimos.
 */
function expandWithSynonyms(terms: string[], sinonimos: Record<string, string[]> = SYNONYMS): string[] {
  const expanded = [...terms];
  const joined = terms.join(" ");

  // Busca no mapa (termo individual e frase completa)
  for (const [key, synonyms] of Object.entries(sinonimos)) {
    const normKey = normalize(key);
    if (terms.some((t) => t === normKey) || normalize(joined) === normKey || normalize(joined).includes(normKey)) {
      for (const syn of synonyms) {
        const normSyn = normalize(syn);
        if (!expanded.includes(normSyn)) expanded.push(normSyn);
      }
    }
  }

  return expanded;
}

/**
 * Verifica se um termo faz match fuzzy contra uma palavra.
 * Retorna um coeficiente de confiança: 1.0 = exato, 0.7 = fuzzy, 0 = sem match.
 */
function fuzzyMatch(term: string, word: string): number {
  if (word === term) return 1.0;
  if (word.includes(term)) return 0.9;
  if (term.includes(word) && word.length >= 3) return 0.7;

  // Começa com (prefixo) — muito forte para autocomplete
  if (word.startsWith(term) || term.startsWith(word)) return 0.85;

  // Levenshtein para termos de pelo menos 4 chars
  if (term.length >= 4) {
    const dist = levenshtein(term, word);
    const maxLen = Math.max(term.length, word.length);
    const ratio = 1 - dist / maxLen;

    // Permite ~1 erro a cada 4 chars
    if (dist <= 1 && maxLen <= 6) return 0.7;
    if (dist <= 2 && maxLen >= 6) return 0.6;
    if (ratio >= 0.7) return 0.5;
  }

  return 0;
}

/**
 * Verifica fuzzy match contra um texto completo (múltiplas palavras).
 */
function fuzzyMatchText(term: string, text: string): number {
  // Match direto no texto todo
  if (text.includes(term)) return 0.9;

  // Match por palavra
  const words = text.split(/[\s\-_/,]+/).filter((w) => w.length >= 2);
  let best = 0;
  for (const word of words) {
    const score = fuzzyMatch(term, word);
    if (score > best) best = score;
  }
  return best;
}

/**
 * Calcula score de relevância de uma entrada contra os termos de busca.
 * Usa matching fuzzy com Levenshtein + sinônimos.
 */
function scoreEntry(entry: SearchEntry, terms: string[]): number {
  const titleNorm = normalize(entry.title);
  const descNorm = normalize(entry.description);
  const catNorm = normalize(entry.category);
  const kwNorm = entry.keywords.map(normalize);
  // O prefixo /es não conta: senão "es" casaria com todas as páginas em espanhol
  const hrefNorm = normalize(entry.href.replace(/^\/es(?=\/|$)/, "").replace(/[/\-]/g, " "));

  let score = 0;

  for (const term of terms) {
    if (!term) continue;

    // ── Título (peso máximo) ──
    const titleMatch = fuzzyMatchText(term, titleNorm);
    if (titleMatch > 0) {
      score += titleNorm === term ? 12 : titleMatch * 8;
    }

    // ── Categoria ──
    const catMatch = fuzzyMatchText(term, catNorm);
    if (catMatch > 0) score += catMatch * 4;

    // ── Descrição ──
    const descMatch = fuzzyMatchText(term, descNorm);
    if (descMatch > 0) score += descMatch * 3;

    // ── Keywords ──
    for (const kw of kwNorm) {
      const kwMatch = fuzzyMatch(term, kw);
      if (kwMatch > 0) {
        score += kw === term ? 6 : kwMatch * 4;
      }
    }

    // ── URL/href ── (baixo peso mas ajuda com termos como "steel-frame")
    const hrefMatch = fuzzyMatchText(term, hrefNorm);
    if (hrefMatch > 0) score += hrefMatch * 2;
  }

  return score;
}

/**
 * Pesquisa o índice e retorna resultados ordenados por relevância.
 * Tolerante a erros de digitação, acentos e sinônimos.
 */
export function search(query: string, limit = 8, indiceEs?: SearchEntry[]): SearchEntry[] {
  const rawTerms = normalize(query)
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (rawTerms.length === 0) return [];

  // Expande com sinônimos
  const terms = expandWithSynonyms(rawTerms, indiceEs ? BUSCA_SINONIMOS_ES : SYNONYMS);

  const scored = (indiceEs ?? SEARCH_INDEX).map((entry) => ({
    entry,
    score: scoreEntry(entry, terms),
  }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map((r) => r.entry);
}
