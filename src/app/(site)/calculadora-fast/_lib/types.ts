// ────────────────────────────────────────────────────────
// Tipos da Calculadora Fast
// ────────────────────────────────────────────────────────

export type CalculatorCategory =
  | "parede-drywall"
  | "revestimento-drywall"
  | "forro-acartonado-f530"
  | "forro-acartonado-fhp"
  | "forro-acartonado-stud"
  | "forro-cleaneo"
  | "forro-faixa"
  | "steel-frame"
  | "fechamento-cimenticia-sf"
  | "fechamento-cimenticia-dw"
  | "fechamento-glasroc"
  | "forro-removivel-retangular"
  | "forro-removivel-quadrado"
  | "forro-removivel-oculto"
  | "forro-pvc"
  | "acustica-sonex"
  | "acustica-fiberwood"
  | "acustica-nexacustic"
  | "piso-vinilico-basico"
  | "piso-vinilico-sobreposicao"
  | "piso-vinilico-umidade"
  | "piso-vinilico-grande-fluxo"
  | "impermeabilizacao-tecplus-top"
  | "impermeabilizacao-lastic"
  | "impermeabilizacao-manta-liquida"
  | "porcelanato"
  | "textura-classic"
  | "textura-flocada";

export interface CategoryGroup {
  id: string;
  label: string;
  icon: string;
  categories: {
    id: CalculatorCategory;
    label: string;
    description?: string;
  }[];
}

export type MontanteType = 48 | 70 | 90;
export type PlacaSize = 1.8 | 2.4;
export type PlacaType = "st" | "ru" | "rf";
export type SteelFrameMontante = "90x0,80" | "90x0,95" | "140x0,95";
export type CimenticiaEspessura = 8 | 10 | 12;

export interface CalculatorInput {
  category: CalculatorCategory;
  area: number; // m²
  // Parede Drywall
  montanteType?: MontanteType;
  placaSize?: PlacaSize;
  placaType1?: PlacaType;
  placaType2?: PlacaType;
  // Steel Frame
  steelFrameMontante?: SteelFrameMontante;
  // Fechamento Cimentícia
  cimenticiaEspessura?: CimenticiaEspessura;
  // Forro Acartonado Stud
  forroStudMontante?: MontanteType;
  // Piso Vinílico
  pisoArea?: number;
  // Impermeabilização
  imperArea?: number;
}

export interface MaterialItem {
  code: string;
  name: string;
  quantity: number;
  unit: string;
  alternatives?: string;
  isOptional?: boolean;
}

export interface CalculationResult {
  category: CalculatorCategory;
  categoryLabel: string;
  area: number;
  materials: MaterialItem[];
  optionalMaterials: MaterialItem[];
  timestamp: number;
  id: string;
}

export interface CalculatorHistoryEntry {
  id: string;
  result: CalculationResult;
  createdAt: number;
}
