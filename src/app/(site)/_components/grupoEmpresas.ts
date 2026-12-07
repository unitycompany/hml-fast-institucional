import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";

type Empresa = {
  marca: string;
  titulo: string;
  descricao: string;
  imagem: { src: string; alt: string };
  externo: { href: string; label: string; id: string };
  interno: { href: string; label: string };
  subtitulo: string;
  areas: [titulo: string, descricao: string][];
};

export const EMPRESAS = {
  fast: {
    marca: "Fast Sistemas Construtivos",
    titulo: "Loja de materiais de construção",
    descricao: "A Fast é a loja de materiais de construção do Grupo Fast, especializada em construção a seco. Encontre materiais para construir ou reformar, com atendimento nas lojas e catálogo online.",
    imagem: { src: "/others/loja-da-fast-internamente.webp", alt: "Interior de uma loja Fast Sistemas Construtivos" },
    externo: { href: LINKS_GRUPO.lojaOnline, label: "Acessar loja online", id: "grupo_fast_loja_online" },
    interno: { href: "/lojas", label: "Encontrar uma loja" },
    subtitulo: "O que você encontra na Fast",
    areas: [
      ["Drywall e Steel Frame", "Chapas, perfis e complementos para paredes, forros e estruturas em construção a seco."],
      ["Forros e acústica", "Forros removíveis e materiais para isolamento e tratamento acústico."],
      ["Acabamentos", "Pisos vinílicos, esquadrias e complementos para as etapas de acabamento da obra."],
    ],
  },
  maxSteel: {
    marca: "Max Steel",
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
} satisfies Record<string, Empresa>;

export const EMPRESAS_ES: Record<string, string> = {
  "Loja de materiais de construção": "Tienda de materiales de construcción",
  "A Fast é a loja de materiais de construção do Grupo Fast, especializada em construção a seco. Encontre materiais para construir ou reformar, com atendimento nas lojas e catálogo online.": "Fast es la tienda de materiales de construcción del Grupo Fast, especializada en construcción en seco. Encuentra materiales para construir o renovar, con atención en tiendas y catálogo en línea.",
  "Interior de uma loja Fast Sistemas Construtivos": "Interior de una tienda Fast Sistemas Construtivos",
  "Acessar loja online": "Ir a la tienda en línea",
  "Encontrar uma loja": "Encontrar una tienda",
  "O que você encontra na Fast": "Qué encontrarás en Fast",
  "Drywall e Steel Frame": "Drywall y Steel Frame",
  "Chapas, perfis e complementos para paredes, forros e estruturas em construção a seco.": "Placas, perfiles y complementos para paredes, cielorrasos y estructuras de construcción en seco.",
  "Forros e acústica": "Cielorrasos y acústica",
  "Forros removíveis e materiais para isolamento e tratamento acústico.": "Cielorrasos desmontables y materiales para aislamiento y tratamiento acústico.",
  "Acabamentos": "Acabados",
  "Pisos vinílicos, esquadrias e complementos para as etapas de acabamento da obra.": "Pisos vinílicos, aberturas y complementos para los acabados de la obra.",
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
};
