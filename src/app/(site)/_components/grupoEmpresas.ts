import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";

type Empresa = {
  marca: string;
  /** Logo oficial da empresa. Sem logo, o nome aparece em destaque no lugar. */
  logo?: { src: string; largura: number; altura: number };
  titulo: string;
  descricao: string;
  imagem: { src: string; alt: string };
  externo?: { href: string; label: string; id: string };
  interno: { href: string; label: string; principal?: boolean };
  subtitulo: string;
  areas: [titulo: string, descricao: string][];
};

export const EMPRESAS: Record<"fast" | "maxSteel" | "homes" | "steelConecta", Empresa> = {
  fast: {
    marca: "Fast Sistemas Construtivos",
    logo: { src: "/logo-fast-sistemas-construtivos-2026.webp", largura: 920, altura: 240 },
    titulo: "Loja de materiais de construção",
    descricao: "A Fast é a loja de materiais de construção do Grupo Fast, especializada em construção a seco. Encontre materiais para construir ou reformar, com atendimento nas lojas e catálogo online.",
    imagem: { src: "/others/loja-da-fast-internamente.webp", alt: "Interior de uma loja Fast Sistemas Construtivos" },
    externo: { href: LINKS_GRUPO.lojaOnline, label: "Acessar loja online", id: "grupo_fast_loja_online" },
    interno: { href: "/lojas", label: "Encontrar uma loja" },
    subtitulo: "O que você encontra na Fast",
    areas: [
      ["Drywall e Steel Frame", "Chapas, perfis e complementos para paredes, forros e estruturas em construção a seco."],
      ["Forros e acústica", "Forros de PVC, fibra mineral e EPS, além de soluções para isolamento e tratamento acústico."],
      ["Acabamentos", "Pisos vinílicos, esquadrias, produtos em WPC e complementos para o acabamento da obra."],
    ],
  },
  maxSteel: {
    marca: "Max Steel",
    logo: { src: "/ecosystem/logo-maxsteel.webp", largura: 896, altura: 293 },
    titulo: "Perfis de aço para construção a seco",
    descricao: "A Max Steel é a indústria de aço leve do Grupo Fast. Fabrica perfis metálicos para os sistemas Drywall e Steel Frame.",
    imagem: { src: "/products/perfil-de-steel-frame.webp", alt: "Perfil metálico para Steel Frame" },
    externo: { href: LINKS_GRUPO.maxSteel, label: "Acessar site da Max Steel", id: "grupo_max_steel_site" },
    interno: { href: "/steel-frame/perfis", label: "Ver perfis de Steel Frame" },
    subtitulo: "Linhas de perfis",
    areas: [
      ["Perfis para Drywall", "Perfis que compõem a estrutura de paredes, revestimentos e forros em Drywall."],
      ["Perfis para Steel Frame", "Perfis de aço leve para os elementos estruturais de obras em Steel Frame."],
    ],
  },
  homes: {
    marca: "Fast Homes & Build",
    logo: { src: "/ecosystem/logo-fasthomes.webp", largura: 120, altura: 64 },
    titulo: "Projetos e obras em Steel Frame",
    descricao: "A Fast Homes & Build apresenta a frente de projetos e execução do Grupo Fast, que atende de casas e chalés a obras corporativas.",
    imagem: { src: "/houses/casa-steel-frame-modelo-01.webp", alt: "Casa construída com Steel Frame" },
    externo: { href: LINKS_GRUPO.fastHomes, label: "Acessar site da Fast Homes", id: "grupo_fast_homes_site" },
    interno: { href: "/steel-frame", label: "Conhecer o Steel Frame" },
    subtitulo: "Tipos de projeto",
    areas: [
      ["Casas e chalés", "A Fast Homes oferece modelos prontos e projetos residenciais personalizados para o sistema Steel Frame."],
      ["Obras corporativas", "O Grupo Fast também atua em projetos de construção a seco para empresas."],
    ],
  },
  steelConecta: {
    marca: "Steel Conecta",
    logo: { src: "/ecosystem/logo-steelconecta-black.webp", largura: 120, altura: 70 },
    titulo: "Mão de obra qualificada para sua obra",
    descricao: "A Steel Conecta é a rede do Grupo Fast que conecta clientes a profissionais franqueados com formação técnica para executar obras e reformas em construção a seco.",
    imagem: { src: "/others/obra-de-steel-frame.webp", alt: "Estrutura em Steel Frame durante uma obra" },
    interno: { href: "/contato/#contactForm", label: "Falar sobre minha obra", principal: true },
    externo: { href: LINKS_GRUPO.maxSteel, label: "Conhecer a Max Steel", id: "grupo_steel_conecta_max_steel" },
    subtitulo: "Serviços da rede Steel Conecta",
    areas: [
      ["Obras em Steel Frame", "Execução de obras novas e ampliações com estrutura em Steel Frame."],
      ["Reformas em Drywall", "Execução de reformas e instalação de paredes e divisórias em Drywall."],
      ["Fachadas", "Execução e renovação de fachadas com sistemas de construção a seco."],
    ],
  },
};

export const EMPRESAS_ES: Record<string, string> = {
  "Uma empresa do Grupo Fast": "Una empresa del Grupo Fast",
  "Loja de materiais de construção": "Tienda de materiales de construcción",
  "A Fast é a loja de materiais de construção do Grupo Fast, especializada em construção a seco. Encontre materiais para construir ou reformar, com atendimento nas lojas e catálogo online.": "Fast es la tienda de materiales de construcción del Grupo Fast, especializada en construcción en seco. Encuentra materiales para construir o renovar, con atención en tiendas y catálogo en línea.",
  "Interior de uma loja Fast Sistemas Construtivos": "Interior de una tienda Fast Sistemas Construtivos",
  "Acessar loja online": "Ir a la tienda en línea",
  "Encontrar uma loja": "Encontrar una tienda",
  "O que você encontra na Fast": "Qué encontrarás en Fast",
  "Drywall e Steel Frame": "Drywall y Steel Frame",
  "Chapas, perfis e complementos para paredes, forros e estruturas em construção a seco.": "Placas, perfiles y complementos para paredes, cielorrasos y estructuras de construcción en seco.",
  "Forros e acústica": "Cielorrasos y acústica",
  "Forros de PVC, fibra mineral e EPS, além de soluções para isolamento e tratamento acústico.": "Cielorrasos de PVC, fibra mineral y EPS, además de soluciones para aislamiento y tratamiento acústico.",
  "Acabamentos": "Acabados",
  "Pisos vinílicos, esquadrias, produtos em WPC e complementos para o acabamento da obra.": "Pisos vinílicos, aberturas, productos de WPC y complementos para los acabados de la obra.",
  "Perfis de aço para construção a seco": "Perfiles de acero para construcción en seco",
  "A Max Steel é a indústria de aço leve do Grupo Fast. Fabrica perfis metálicos para os sistemas Drywall e Steel Frame.": "Max Steel es la industria de acero liviano del Grupo Fast. Fabrica perfiles metálicos para los sistemas Drywall y Steel Frame.",
  "Perfil metálico para Steel Frame": "Perfil metálico para Steel Frame",
  "Acessar site da Max Steel": "Ir al sitio de Max Steel",
  "Ver perfis de Steel Frame": "Ver perfiles de Steel Frame",
  "Linhas de perfis": "Líneas de perfiles",
  "Perfis para Drywall": "Perfiles para Drywall",
  "Perfis que compõem a estrutura de paredes, revestimentos e forros em Drywall.": "Perfiles que componen la estructura de paredes, revestimientos y cielorrasos en Drywall.",
  "Perfis para Steel Frame": "Perfiles para Steel Frame",
  "Perfis de aço leve para os elementos estruturais de obras em Steel Frame.": "Perfiles de acero liviano para los elementos estructurales de obras en Steel Frame.",
  "Projetos e obras em Steel Frame": "Proyectos y obras en Steel Frame",
  "A Fast Homes & Build apresenta a frente de projetos e execução do Grupo Fast, que atende de casas e chalés a obras corporativas.": "Fast Homes & Build presenta el área de proyectos y ejecución del Grupo Fast, que abarca desde casas y chalés hasta obras corporativas.",
  "Casa construída com Steel Frame": "Casa construida con Steel Frame",
  "Acessar site da Fast Homes": "Ir al sitio de Fast Homes",
  "Conhecer o Steel Frame": "Conocer el Steel Frame",
  "Tipos de projeto": "Tipos de proyecto",
  "Casas e chalés": "Casas y chalés",
  "A Fast Homes oferece modelos prontos e projetos residenciais personalizados para o sistema Steel Frame.": "Fast Homes ofrece modelos listos y proyectos residenciales personalizados para el sistema Steel Frame.",
  "Obras corporativas": "Obras corporativas",
  "O Grupo Fast também atua em projetos de construção a seco para empresas.": "El Grupo Fast también desarrolla proyectos de construcción en seco para empresas.",
  "Mão de obra qualificada para sua obra": "Mano de obra calificada para tu proyecto",
  "A Steel Conecta é a rede do Grupo Fast que conecta clientes a profissionais franqueados com formação técnica para executar obras e reformas em construção a seco.": "Steel Conecta es la red del Grupo Fast que conecta a los clientes con profesionales franquiciados con formación técnica para ejecutar obras y reformas en construcción en seco.",
  "Estrutura em Steel Frame durante uma obra": "Estructura de Steel Frame durante una obra",
  "Falar sobre minha obra": "Hablar sobre mi obra",
  "Conhecer a Max Steel": "Conocer Max Steel",
  "Serviços da rede Steel Conecta": "Servicios de la red Steel Conecta",
  "Obras em Steel Frame": "Obras en Steel Frame",
  "Execução de obras novas e ampliações com estrutura em Steel Frame.": "Ejecución de obras nuevas y ampliaciones con estructura de Steel Frame.",
  "Reformas em Drywall": "Reformas en Drywall",
  "Execução de reformas e instalação de paredes e divisórias em Drywall.": "Ejecución de reformas e instalación de paredes y divisiones de Drywall.",
  "Fachadas": "Fachadas",
  "Execução e renovação de fachadas com sistemas de construção a seco.": "Ejecución y renovación de fachadas con sistemas de construcción en seco.",
};
