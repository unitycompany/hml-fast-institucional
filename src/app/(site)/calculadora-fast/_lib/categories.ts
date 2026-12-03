import type { CategoryGroup } from "./types";

export const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: "drywall",
    label: "Drywall",
    icon: "wall",
    categories: [
      {
        id: "parede-drywall",
        label: "Parede Drywall",
        description: "Parede com 1 placa de cada lado — montante a cada 60 cm",
      },
      {
        id: "revestimento-drywall",
        label: "Revestimento Drywall",
        description: "Revestimento com 1 placa de 1 lado só",
      },
    ],
  },
  {
    id: "forro-acartonado",
    label: "Forro Acartonado",
    icon: "ceiling",
    categories: [
      {
        id: "forro-acartonado-f530",
        label: "Forro F530 / Estruturado",
        description: "Forro gesso acartonado com perfil a cada 60 cm",
      },
      {
        id: "forro-acartonado-fhp",
        label: "Forro FHP / Aramado",
        description: "Forro gesso acartonado aramado",
      },
      {
        id: "forro-acartonado-stud",
        label: "Forro Stud",
        description: "Para fixações acima de 1,20 m — solução exclusiva Fast",
      },
      {
        id: "forro-cleaneo",
        label: "Forro Cleaneo Perfurado",
        description: "Forro acústico perfurado — perfil a cada 40 cm",
      },
      {
        id: "forro-faixa",
        label: "Faixa de Gesso",
        description: "Faixa de gesso até 20 cm",
      },
    ],
  },
  {
    id: "steel-frame",
    label: "Steel Frame",
    icon: "structure",
    categories: [
      {
        id: "steel-frame",
        label: "Estrutura Steel Frame",
        description: "Somente perfil — sem placa",
      },
    ],
  },
  {
    id: "fechamento",
    label: "Fechamento",
    icon: "layers",
    categories: [
      {
        id: "fechamento-cimenticia-sf",
        label: "Cimentícia + Drywall (Steel Frame)",
        description: "Placa cimentícia de 1 lado e drywall do outro — estrutura SF",
      },
      {
        id: "fechamento-cimenticia-dw",
        label: "Cimentícia + Drywall (Drywall)",
        description: "Placa cimentícia de 1 lado e drywall do outro — estrutura DW",
      },
      {
        id: "fechamento-glasroc",
        label: "Glasroc + Drywall",
        description: "Glasroc de um lado e placa drywall do outro — estrutura SF",
      },
    ],
  },
  {
    id: "forro-removivel",
    label: "Forro Removível",
    icon: "grid",
    categories: [
      {
        id: "forro-removivel-retangular",
        label: "Retangular 1250×625",
        description: "OWA, Armstrong, PVC modular, Forroterm, Gyprex",
      },
      {
        id: "forro-removivel-quadrado",
        label: "Quadrado 625×625",
        description: "OWA, Armstrong, PVC modular, Forroterm, Gyprex",
      },
      {
        id: "forro-removivel-oculto",
        label: "Perfil Oculto Quadrado",
        description: "Placa especial para perfil oculto",
      },
    ],
  },
  {
    id: "forro-pvc",
    label: "Forro PVC",
    icon: "rows",
    categories: [
      {
        id: "forro-pvc",
        label: "Forro PVC Régua",
        description: "Forro PVC em réguas — cor branca",
      },
    ],
  },
  {
    id: "acustica",
    label: "Acústica",
    icon: "sound",
    categories: [
      {
        id: "acustica-sonex",
        label: "Espuma Sonex Illtec",
        description: "Fixado com adesivo sobre parede ou teto",
      },
      {
        id: "acustica-fiberwood",
        label: "Fiberwood",
        description: "Fixado em estrutura de perfil F530",
      },
      {
        id: "acustica-nexacustic",
        label: "Nexacustic Régua",
        description: "Revestimento em régua com perfil metálico",
      },
    ],
  },
  {
    id: "piso-vinilico",
    label: "Piso Vinílico",
    icon: "floor",
    categories: [
      {
        id: "piso-vinilico-basico",
        label: "Básico — Cimentado",
        description: "Áreas secas, residências e escritórios — sobre contrapiso",
      },
      {
        id: "piso-vinilico-sobreposicao",
        label: "Sobreposição",
        description: "Sobre cerâmicas ou porcelanatos existentes",
      },
      {
        id: "piso-vinilico-umidade",
        label: "Umidade Ascendente — Térreo",
        description: "Áreas secas sobre contrapiso — piso térreo",
      },
      {
        id: "piso-vinilico-grande-fluxo",
        label: "Grande Fluxo",
        description: "Restaurantes, hospitais, hotéis, academias",
      },
    ],
  },
  {
    id: "impermeabilizacao",
    label: "Impermeabilização",
    icon: "drop",
    categories: [
      {
        id: "impermeabilizacao-tecplus-top",
        label: "Tecplus Top",
        description: "Cimentício — áreas úmidas, muros, fundação",
      },
      {
        id: "impermeabilizacao-lastic",
        label: "Tecplus Lastic 7000",
        description: "Laje, varanda, reservatório, piscinas",
      },
      {
        id: "impermeabilizacao-manta-liquida",
        label: "Super Manta Líquida",
        description: "Lajes, varandas, terraços — resiste UV",
      },
    ],
  },
  {
    id: "porcelanato",
    label: "Porcelanato / Cerâmica",
    icon: "tile",
    categories: [
      {
        id: "porcelanato",
        label: "Assentamento Porcelanato",
        description: "Argamassa ACIII para drywall e steel frame",
      },
    ],
  },
  {
    id: "textura",
    label: "Textura",
    icon: "paint",
    categories: [
      {
        id: "textura-classic",
        label: "Textura Classic (Rolada)",
        description: "Rolo de textura grossa — fachada",
      },
      {
        id: "textura-flocada",
        label: "Textura Flocada (Desempenadeira)",
        description: "Desempenadeira lisa — fachada",
      },
    ],
  },
];

export function getCategoryLabel(categoryId: string): string {
  for (const group of CATEGORY_GROUPS) {
    for (const cat of group.categories) {
      if (cat.id === categoryId) return cat.label;
    }
  }
  return categoryId;
}

export function getGroupForCategory(categoryId: string): CategoryGroup | undefined {
  return CATEGORY_GROUPS.find((g) =>
    g.categories.some((c) => c.id === categoryId)
  );
}
