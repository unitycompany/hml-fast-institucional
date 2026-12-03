import type { CalculatorCategory, CalculatorInput, MaterialItem, CalculationResult } from "./types";
import { getCategoryLabel } from "./categories";

// ────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────

const ceil = (n: number) => Math.ceil(n);

function sapPlacaDrywall(tipo: string, tamanho: number): string {
  if (tipo === "st") return tamanho === 1.8 ? "DW00057" : "DW00046";
  if (tipo === "ru") return tamanho === 1.8 ? "DW00046" : "DW00048";
  if (tipo === "rf") return tamanho === 1.8 ? "DW00038" : "DW00040";
  return "ERRADO";
}

function sapMontante(m: number): string {
  if (m === 48) return "DW00026";
  if (m === 70) return "DW00028";
  if (m === 90) return "DW00030";
  return "ERRADO";
}

function sapGuia(m: number): string {
  if (m === 48) return "DW00012";
  if (m === 70) return "DW00013";
  if (m === 90) return "DW00015";
  return "ERRADO";
}

function sapSteelMontante(tipo: string): string {
  if (tipo === "90x0,80") return "SF00010";
  if (tipo === "90x0,95") return "SF00012";
  if (tipo === "140x0,95") return "SF00008";
  return "ERRADO";
}

function sapSteelGuia(tipo: string): string {
  if (tipo === "90x0,80") return "SF00004";
  if (tipo === "90x0,95") return "SF00005";
  if (tipo === "140x0,95") return "SF00002";
  return "ERRADO";
}

function sapCimenticia(espessura: number): string {
  if (espessura === 8) return "FS00044";
  if (espessura === 10) return "FS00036";
  if (espessura === 12) return "FS00039";
  return "ERRADO";
}

function placaArea(tamanho: number): number {
  return tamanho === 1.8 ? 2.16 : 2.88;
}

function uid(): string {
  return `calc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

// ────────────────────────────────────────────────────────
// Calculadora principal
// ────────────────────────────────────────────────────────

function calcParedeDrywall(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const montante = input.montanteType ?? 48;
  const tamPlaca = input.placaSize ?? 1.8;
  const tipo1 = input.placaType1 ?? "st";
  const tipo2 = input.placaType2 ?? "st";
  const areaPlaca = placaArea(tamPlaca);

  const materials: MaterialItem[] = [
    { code: sapPlacaDrywall(tipo1, tamPlaca), name: `Placa gesso acartonado 1º lado (${tipo1.toUpperCase()})`, quantity: ceil(m2 * 1.05 / areaPlaca), unit: "placa", alternatives: "Placa de 1,80 pode ser substituída por 2,40 e vice versa" },
    { code: sapPlacaDrywall(tipo2, tamPlaca), name: `Placa gesso acartonado 2º lado (${tipo2.toUpperCase()})`, quantity: ceil(m2 * 1.05 / areaPlaca), unit: "placa" },
    { code: sapMontante(montante), name: `Montante ${montante} — vara 3 m`, quantity: ceil(m2 * 3 / 3), unit: "vara", alternatives: "Montante 70 substitui M48 / M90 substitui M70" },
    { code: sapGuia(montante), name: "Guia — vara 3 m", quantity: ceil(m2 * 0.9 / 3), unit: "vara" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(m2 * 30 / 100), unit: "cento", alternatives: "FX00026 (broca) / FX00033 (35) / FX00030 (placo)" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 2 / 100), unit: "cento", alternatives: "FX00023 (broca) / FX00024 (broca placo)" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 / 25), unit: "balde", alternatives: "DW00128 (pó) / DW00079 (15kg)" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 2.8 / 90), unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 / 100), unit: "cento" },
  ];

  const guiaMetros = ceil(m2 * 0.9 / 3);
  const optionals: MaterialItem[] = [
    { code: "IR00004", name: `Banda Acústica ${montante}`, quantity: ceil(guiaMetros * 1.3 / 10), unit: "rolo 10 m", isOptional: true, alternatives: "Isola som e protege a guia de corrosão" },
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true, alternatives: "Melhora a acústica em até 75%" },
    { code: "IR00009", name: "Lã de Rocha 32 kg × 50 mm", quantity: ceil(m2 * 1.05 / 4.3), unit: "pacote 4,32 m²", isOptional: true },
  ];

  return { materials, optionals };
}

function calcRevestimentoDrywall(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const montante = input.montanteType ?? 48;
  const tamPlaca = input.placaSize ?? 2.4;
  const tipo = input.placaType1 ?? "st";
  const areaPlaca = placaArea(tamPlaca);

  const materials: MaterialItem[] = [
    { code: sapPlacaDrywall(tipo, tamPlaca), name: `Placa gesso acartonado (${tipo.toUpperCase()})`, quantity: ceil(m2 * 1.05 / areaPlaca), unit: "placa" },
    { code: sapMontante(montante), name: `Montante ${montante} — vara 3 m`, quantity: ceil(m2 * 3 / 3), unit: "vara" },
    { code: sapGuia(montante), name: "Guia — vara 3 m", quantity: ceil(m2 * 0.9 / 3), unit: "vara" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(m2 * 30 / 100), unit: "cento" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 2.8 / 90), unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 / 100), unit: "cento" },
  ];

  const guiaMetros = ceil(m2 * 0.9 / 3);
  const optionals: MaterialItem[] = [
    { code: "IR00004", name: `Banda Acústica ${montante}`, quantity: ceil(guiaMetros * 1.3 / 10), unit: "rolo 10 m", isOptional: true },
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true },
    { code: "IR00009", name: "Lã de Rocha 32 kg × 50 mm", quantity: ceil(m2 * 1.05 / 4.3), unit: "pacote 4,32 m²", isOptional: true },
  ];

  return { materials, optionals };
}

function calcForroF530(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "DW00026", name: "Placa 1,20 × 1,80 ST 13", quantity: ceil(1.05 * m2 / 2.16), unit: "placa" },
    { code: "DW00003", name: "Cantoneira Drywall 2530", quantity: ceil(m2 / 3), unit: "vara" },
    { code: "DW00033", name: "Perfil F530", quantity: ceil(2 * m2 / 3), unit: "vara" },
    { code: "DW00007", name: "Emenda F530", quantity: ceil(m2 / 3), unit: "peça" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 * 0.6 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 1.4 / 90), unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "DW00065", name: "Regulador F530", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FF00040", name: "Tirante de 1,00 m", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 / 100), unit: "sc" },
  ];

  const optionals: MaterialItem[] = [
    { code: "FF00044", name: "Tabica Branca Lisa", quantity: ceil(m2 / 3), unit: "vara 3 m", isOptional: true, alternatives: "Substitui cantoneira" },
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true },
  ];

  return { materials, optionals };
}

function calcForroFHP(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "DW00055", name: "Placa 0,60 × 2,00 ST 13", quantity: ceil(1.1 * m2 / 1.2), unit: "placa" },
    { code: "DW00008", name: "Gesso Cola — 5 kg", quantity: ceil(1.5 * m2 / 5), unit: "saco" },
    { code: "FF00010", name: "Hzinho", quantity: ceil(4.5 * m2), unit: "peça" },
    { code: "FX00003", name: "Arame #18", quantity: ceil(0.15 * m2), unit: "kg" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 2.8 / 90), unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 / 100), unit: "sc" },
  ];

  return { materials, optionals: [] };
}

function calcForroStud(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const montante = input.forroStudMontante ?? 70;

  const materials: MaterialItem[] = [
    { code: "DW00026", name: "Placa 1,20 × 1,80 ST 13", quantity: ceil(1.05 * m2 / 2.16), unit: "placa" },
    { code: "DW00003", name: "Cantoneira Drywall 2530", quantity: ceil(m2 / 3), unit: "vara" },
    { code: sapMontante(montante), name: `Montante ${montante} — vara 3 m`, quantity: ceil(2 * m2 / 3), unit: "vara" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 * 0.6 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 1.4 / 90), unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "SUSPMS", name: "Suspensão MS", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FF00040", name: "Tirante de 1,00 m", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 / 100), unit: "sc" },
  ];

  return { materials, optionals: [] };
}

function calcForroCleaneo(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "FF00019", name: "Placa Cleaneo ou Rigitone 1,20 × 2,00", quantity: ceil(m2 * 1.05 / 2.4), unit: "placa" },
    { code: "DW00003", name: "Cantoneira Drywall 2530", quantity: ceil(m2 / 3), unit: "vara" },
    { code: "DW00033", name: "Perfil F530", quantity: ceil(2 * m2 / 3), unit: "vara" },
    { code: "DW00007", name: "Emenda F530", quantity: ceil(m2 / 3), unit: "peça" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 * 0.5 / 25), unit: "balde" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 1.35 / 100), unit: "cento" },
    { code: "DW00065", name: "Regulador F530", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FF00040", name: "Tirante de 1,00 m", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 / 100), unit: "sc" },
  ];

  const optionals: MaterialItem[] = [
    { code: "FF00044", name: "Tabica Branca Lisa", quantity: ceil(m2 / 3), unit: "vara 3 m", isOptional: true },
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true },
  ];

  return { materials, optionals };
}

function calcForroFaixa(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const ml = input.area; // aqui é metros lineares

  const materials: MaterialItem[] = [
    { code: "DW00057", name: "Placa 1,20 × 1,80 ST 13", quantity: ceil(ml * 0.14), unit: "placa" },
    { code: "DW00003", name: "Cantoneira Drywall 2530", quantity: ceil(ml * 2 / 3), unit: "vara" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(ml * 20 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(ml * 0.02), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(ml * 0.02), unit: "rolo" },
  ];

  return { materials, optionals: [] };
}

function calcSteelFrame(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const tipo = input.steelFrameMontante ?? "90x0,80";

  const materials: MaterialItem[] = [
    { code: sapSteelMontante(tipo), name: `Montante Steel Frame ${tipo}`, quantity: ceil(m2 * 4.8 / 3), unit: "vara 3 m", alternatives: "Para obras térreas o perfil 0,80 atende" },
    { code: sapSteelGuia(tipo), name: `Guia Steel Frame ${tipo}`, quantity: ceil(m2 / 3), unit: "vara 3 m" },
    { code: "FX00066", name: "Parafuso Steel Frame 4,8 × 19 — Broca", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "FE00017", name: "Chumbador CBE 3/8 × 80", quantity: ceil(m2 * 3 / 2 / 0.6), unit: "peça", alternatives: "FE00016 — Chumbador CB 3/8 × 2.1/2" },
    { code: "TE00002", name: "Manta Asfáltica Adesiva 20 cm × 10 m", quantity: ceil(m2 * 3 / 2 / 10), unit: "rolo" },
  ];

  return { materials, optionals: [] };
}

function calcFechamentoCimenticaSF(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const tamPlaca = input.placaSize ?? 1.8;
  const espessura = input.cimenticiaEspessura ?? 10;
  const tipo2 = input.placaType2 ?? "st";

  const materials: MaterialItem[] = [
    { code: sapCimenticia(espessura), name: `Placa cimentícia ${espessura} mm — lado externo`, quantity: ceil(m2 * 1.05 / 2.88), unit: "placa" },
    { code: "FS00028", name: "Membrana Barreira de Vapor 30 × 0,90 m", quantity: ceil(m2 * 1.15 / 27), unit: "rolo" },
    { code: "SF00014", name: "Parafuso Cimentícia s/ aba 4,2 × 32", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "AC00096", name: "Primer Cimentícia Invisível", quantity: ceil(m2 * 0.2 / 3.6), unit: "bd 3,6 kg" },
    { code: "FS00019", name: "Tela Vertex 10 cm × 50 m", quantity: ceil(m2 * 1.4 / 50), unit: "rolo" },
    { code: "DW00077", name: "Massa Cimentícia Única 15 kg", quantity: ceil(m2 * 0.5 / 14), unit: "balde" },
    { code: sapPlacaDrywall(tipo2, tamPlaca), name: `Placa gesso acartonado (${tipo2.toUpperCase()}) — lado interno`, quantity: tamPlaca === 1.8 ? ceil(m2 * 1.05 / 2.16) : ceil(m2 * 1.05 / 2.88), unit: "placa" },
    { code: "FX00026", name: "Parafuso Drywall 25 — Broca", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "FX00066", name: "Parafuso Steel Frame 4,8 × 19 — Broca", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 2.8 / 90), unit: "rolo" },
  ];

  const optionals: MaterialItem[] = [
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true },
    { code: "AC00222", name: "Impermeabilizante Super Manta Líquida 12 kg", quantity: ceil(m2 / 10), unit: "balde", isOptional: true },
    { code: "AC00212", name: "Argamassa ACIII Flexível 20 kg", quantity: ceil(m2 / 4), unit: "saco", isOptional: true },
    { code: "AC00213", name: "Rejunte Acrílico Branco 1 kg", quantity: ceil(m2 / 3), unit: "kg", isOptional: true },
  ];

  return { materials, optionals };
}

function calcFechamentoCimenticaDW(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const tamPlaca = input.placaSize ?? 2.4;
  const espessura = input.cimenticiaEspessura ?? 10;
  const tipo2 = input.placaType2 ?? "st";

  const materials: MaterialItem[] = [
    { code: sapCimenticia(espessura), name: `Placa cimentícia ${espessura} mm — lado externo`, quantity: ceil(m2 * 1.05 / 2.88), unit: "placa" },
    { code: "FS00028", name: "Membrana Barreira de Vapor 30 × 0,90 m", quantity: ceil(m2 * 1.15 / 27), unit: "rolo" },
    { code: "SF00014", name: "Parafuso Cimentícia s/ aba 4,2 × 32", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "AC00096", name: "Primer Cimentícia Invisível", quantity: ceil(m2 * 0.2 / 3.6), unit: "bd 3,6 kg" },
    { code: "FS00019", name: "Tela Vertex 10 cm × 50 m", quantity: ceil(m2 * 1.4 / 50), unit: "rolo" },
    { code: "DW00077", name: "Massa Cimentícia Única 15 kg", quantity: ceil(m2 / 14), unit: "balde" },
    { code: sapPlacaDrywall(tipo2, tamPlaca), name: `Placa gesso acartonado (${tipo2.toUpperCase()}) — lado interno`, quantity: tamPlaca === 1.8 ? ceil(m2 * 1.05 / 2.16) : ceil(m2 * 1.05 / 2.88), unit: "placa" },
    { code: "FX00025", name: "Parafuso Drywall 25 — Agulha", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 2.8 / 90), unit: "rolo" },
  ];

  const optionals: MaterialItem[] = [
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true },
    { code: "AC00222", name: "Impermeabilizante Super Manta Líquida 12 kg", quantity: ceil(m2 / 10), unit: "balde", isOptional: true },
    { code: "AC00212", name: "Argamassa ACIII Flexível 20 kg", quantity: ceil(m2 / 4), unit: "saco", isOptional: true },
  ];

  return { materials, optionals };
}

function calcFechamentoGlasroc(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const tamPlaca = input.placaSize ?? 1.8;
  const tipo2 = input.placaType2 ?? "st";

  const materials: MaterialItem[] = [
    { code: "FS00018", name: "Glasroc Placa 12.5 — 1,20 × 2,40", quantity: ceil(m2 * 1.05 / 2.88), unit: "placa" },
    { code: "FS00028", name: "Membrana Barreira de Vapor 30 × 0,90 m", quantity: ceil(m2 * 1.15 / 27), unit: "rolo" },
    { code: "FS00061", name: "Massa Basecoat Glasroc GRX 20 kg", quantity: ceil(m2 * 6 / 20), unit: "saco" },
    { code: "FS00016", name: "Glasroc Parafuso 25 PB — cx 1.000", quantity: ceil(m2 * 25 / 1000), unit: "caixa" },
    { code: "FS00019", name: "Tela Vertex 10 cm × 50 m", quantity: ceil(m2 * 1.4 / 50), unit: "rolo" },
    { code: "FS00020", name: "Tela Vertex 1 m × 50 m", quantity: ceil(m2 * 1.1 / 50), unit: "rolo" },
    { code: sapPlacaDrywall(tipo2, tamPlaca), name: `Placa Performa (${tipo2.toUpperCase()}) — lado interno`, quantity: tamPlaca === 1.8 ? ceil(m2 * 1.05 / 2.16) : ceil(m2 * 1.05 / 2.88), unit: "placa" },
    { code: "FX00026", name: "Parafuso Drywall 25 — Broca", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "FX00066", name: "Parafuso Steel Frame 4,8 × 19 — Broca", quantity: ceil(m2 * 2 / 100), unit: "cento" },
    { code: "DW00078", name: "Massa Drywall — Balde 25 kg", quantity: ceil(m2 * 0.5 / 25), unit: "balde" },
    { code: "AC00073", name: "Fita Telada p/ Junta Drywall — Azul", quantity: ceil(m2 * 1.4 / 90), unit: "rolo" },
  ];

  const optionals: MaterialItem[] = [
    { code: "IR00013", name: "Lã de Vidro 50 mm — rolo 15 m²", quantity: ceil(m2 * 1.05 / 15), unit: "rolo 15 m²", isOptional: true },
    { code: "AC00222", name: "Impermeabilizante Super Manta Líquida 12 kg", quantity: ceil(m2 / 10), unit: "balde", isOptional: true },
    { code: "AC00212", name: "Argamassa ACIII Flexível 20 kg", quantity: ceil(m2 / 4), unit: "saco", isOptional: true },
  ];

  return { materials, optionals };
}

function calcForroRemovivelRetangular(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "VER-MODELO", name: "Placa Removível 1250 × 625", quantity: ceil(m2 * 1.05 / 0.78), unit: "placa" },
    { code: "FR00116", name: "Perfil Clicado Principal T24", quantity: ceil(m2 * 0.25), unit: "un" },
    { code: "FR00001", name: "Cantoneira Removível Branca", quantity: ceil(m2 * 0.2), unit: "un" },
    { code: "FR00133", name: "Travessa Clicada T24 — 1250 mm", quantity: ceil(m2 * 1.35), unit: "un" },
    { code: "FX00003", name: "Arame #18 — 1 kg", quantity: ceil(m2 * 0.03 * 0.7) * 2, unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 0.7 / 100) * 2, unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 0.7 / 100) * 2, unit: "cento" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 * 0.17 * 6 / 100), unit: "cento" },
  ];

  return { materials, optionals: [] };
}

function calcForroRemovivelQuadrado(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "VER-MODELO", name: "Placa Removível 625 × 625", quantity: ceil(m2 * 1.05 / 0.39), unit: "placa" },
    { code: "FR00116", name: "Perfil Clicado Principal", quantity: ceil(m2 * 0.5), unit: "un" },
    { code: "FR00001", name: "Cantoneira Removível Branca", quantity: ceil(m2 * 0.3), unit: "un" },
    { code: "FR00135", name: "Travessa Clicada T24 — 625 mm", quantity: ceil(m2 * 2 * 1.35), unit: "un" },
    { code: "FX00003", name: "Arame #18 — 1 kg", quantity: ceil(m2 * 0.03 * 0.7) * 4, unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 0.7 / 100) * 4, unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 0.7 / 100) * 4, unit: "cento" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 * 0.17 * 6 / 100), unit: "cento" },
  ];

  return { materials, optionals: [] };
}

function calcForroRemovivelOculto(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;
  const placas = ceil(m2 * 1.05 / 0.39);

  const materials: MaterialItem[] = [
    { code: "VER-MODELO", name: "Placa Removível 625 × 625 (Oculto)", quantity: placas, unit: "placa" },
    { code: "FR00116", name: "Perfil Clicado Principal", quantity: ceil(m2 * 0.5), unit: "un" },
    { code: "FR00001", name: "Cantoneira Removível Branca", quantity: ceil(m2 * 0.5), unit: "un" },
    { code: "FF00014", name: "Perfil Oculto — Barra Estabilizadora", quantity: ceil(placas / 3), unit: "un" },
    { code: "FF00015", name: "Perfil Oculto — Perfil L", quantity: ceil(placas * 2), unit: "un" },
    { code: "FX00003", name: "Arame #18 — 1 kg", quantity: ceil(m2 * 0.03 * 0.7) * 2, unit: "rolo" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 0.7 / 100) * 2, unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 0.7 / 100) * 2, unit: "cento" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 * 0.17 * 6 / 100), unit: "cento" },
  ];

  return { materials, optionals: [] };
}

function calcForroPVC(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "FR00167", name: "PVC Régua 200×7 mm Branca — 3,5 m (0,7 m²)", quantity: ceil(m2 * 1.1 / 0.7), unit: "régua" },
    { code: "FF00034", name: "PVC Rodaforro Tipo Rodateto U — 6 m", quantity: ceil(m2 * 0.17), unit: "vara 6 m" },
    { code: "FR00169", name: "PVC Tubete 2,5 × 2,0 cm — 6 m", quantity: ceil(m2 * 0.5), unit: "vara 6 m", alternatives: "Estrutura para fixar PVC a cada 40 cm" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 6 / 100), unit: "cento" },
    { code: "FX00003", name: "Arame #16 ou #18", quantity: ceil(m2 * 0.07), unit: "rolo 1 kg" },
    { code: "FX00054", name: "Parafuso Flangeado S6", quantity: ceil(m2 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6", quantity: ceil(m2 / 100), unit: "cento" },
    { code: "FX00083", name: "Prego de Aço", quantity: ceil(m2 / 100), unit: "cento" },
  ];

  return { materials, optionals: [] };
}

function calcAcusticaSonex(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "SONEX", name: "Espuma Sonex Illtec (placa 625 × 625 mm)", quantity: ceil(m2 * 1.1 / 0.38), unit: "placa" },
    { code: "PA-04", name: "Adesivo PA-04 Base Água", quantity: ceil(m2 / 2.5), unit: "tubo" },
  ];

  return { materials, optionals: [] };
}

function calcAcusticaFiberwood(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "FIBERWOOD", name: "Fiberwood (placa 120 × 60 cm)", quantity: ceil(m2 * 1.1 / 0.72), unit: "placa" },
    { code: "FX00055", name: "Parafuso S6 Longo", quantity: ceil(m2 * 15 / 100), unit: "cento" },
    { code: "DW00033", name: "Perfil F530 a cada 40 cm", quantity: ceil(2 * m2 / 3), unit: "vara" },
  ];

  return { materials, optionals: [] };
}

function calcAcusticaNexacustic(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "FR00106", name: "Nexacustic Régua 2,74 m × 16 cm", quantity: ceil(m2 * 1.1 / 0.43), unit: "peça" },
    { code: "FR00102", name: "Nexacustic Perfil Metálico LX", quantity: ceil(m2 * 0.65), unit: "vara 3 m" },
    { code: "FR00096", name: "Nexacustic Clip Início e Fim", quantity: ceil(m2 * 15), unit: "peça" },
    { code: "FR00098", name: "Nexacustic Clip Intermediário", quantity: ceil(m2 * 1.5), unit: "peça" },
    { code: "FX00022", name: "Parafuso Drywall 13 — Agulha", quantity: ceil(m2 * 1.1 / 100), unit: "cento" },
    { code: "FX00054", name: "Parafuso S6 Curto", quantity: ceil(m2 * 6 / 100), unit: "cento" },
    { code: "FX00008", name: "Bucha S6 com anel", quantity: ceil(m2 * 6 / 100), unit: "cento" },
  ];

  return { materials, optionals: [] };
}

function calcPisoVinilicoBasico(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "PISO", name: "Piso Vinílico (caixa 2,20 m²)", quantity: ceil(m2 * 1.1 / 2.2), unit: "caixa" },
    { code: "AC00220", name: "Primer Flex Quartzolit 3,6 L", quantity: ceil(m2 * 0.15 / 3.6), unit: "balde", alternatives: "2 demãos cruzadas — secagem 6 horas" },
    { code: "AC00215", name: "Argamassa Niveladora Rápida Quartzolit 20 kg", quantity: ceil(m2 * 1.7 * 3 / 20), unit: "saco", alternatives: "Estimado 3 mm de espessura" },
    { code: "AC00218", name: "Adesivo Quartzolit Branco Piso Vinílico 18 kg", quantity: ceil(m2 * 0.3 / 18), unit: "balde" },
  ];

  return { materials, optionals: [] };
}

function calcPisoVinilicoSobreposicao(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "PISO", name: "Piso Vinílico (caixa 2,20 m²)", quantity: ceil(m2 * 1.1 / 2.2), unit: "caixa" },
    { code: "AC00217", name: "Argamassa Prepara Pro Quartzolit 10 kg", quantity: ceil(m2 * 0.35 * 3 / 10), unit: "saco", alternatives: "Estimado 5 mm de espessura" },
    { code: "AC00218", name: "Adesivo Ultra Quartzolit Piso Vinílico 18 kg", quantity: ceil(m2 * 0.35 / 18), unit: "balde" },
  ];

  return { materials, optionals: [] };
}

function calcPisoVinilicoUmidade(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "PISO", name: "Piso Vinílico (caixa 2,20 m²)", quantity: ceil(m2 * 1.1 / 2.2), unit: "caixa" },
    { code: "PRIMER-ANTI", name: "Primer Anti Umidade Bicomponente 3,8 kg", quantity: ceil(m2 * 0.35 / 3.8), unit: "conjunto" },
    { code: "AC00220", name: "Primer Flex Quartzolit 3,6 L", quantity: ceil(m2 * 0.15 / 3.6), unit: "balde" },
    { code: "AC00215", name: "Argamassa Niveladora Rápida Quartzolit 20 kg", quantity: ceil(m2 * 1.7 * 3 / 20), unit: "saco" },
    { code: "AC00218", name: "Adesivo Ultra Quartzolit Piso Vinílico 18 kg", quantity: ceil(m2 * 0.35 / 18), unit: "balde" },
  ];

  return { materials, optionals: [] };
}

function calcPisoVinilicoGrandeFluxo(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "PISO", name: "Piso Vinílico (caixa 2,20 m²)", quantity: ceil(m2 * 1.1 / 2.2), unit: "caixa" },
    { code: "AC00217", name: "Argamassa Prepara Pro Quartzolit 10 kg", quantity: ceil(m2 * 0.35 * 5 / 10), unit: "saco" },
    { code: "AC00218", name: "Adesivo Ultra Quartzolit Piso Vinílico 18 kg", quantity: ceil(m2 * 0.35 / 18), unit: "balde" },
  ];

  return { materials, optionals: [] };
}

function calcImperTecplusTop(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "AC00232", name: "Impermeabilizante Tecplus Top Quartzolit 18 kg", quantity: ceil(m2 * 2 / 18), unit: "caixa", alternatives: "Com 2 demãos" },
    { code: "FS00020", name: "Tela Vertex 1 m × 50 m", quantity: ceil(m2 / 50), unit: "rolo", alternatives: "Para cantos, ralos e áreas acima de 25 m²" },
  ];

  return { materials, optionals: [] };
}

function calcImperLastic(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "AC00211", name: "Tecplus Lastic 7000 Quartzolit 18 kg", quantity: ceil(m2 * 2 / 18), unit: "caixa", alternatives: "Com 2 demãos — aceita pintura ou revestimento" },
    { code: "FS00020", name: "Tela Vertex 1 m × 50 m", quantity: ceil(m2 / 50), unit: "rolo" },
  ];

  return { materials, optionals: [] };
}

function calcImperMantaLiquida(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "AC00222", name: "Super Manta Líquida Quartzolit 12 kg", quantity: ceil(m2 * 1.2 / 12), unit: "balde", alternatives: "Com 2 demãos — resiste UV — secagem 30 min" },
    { code: "FS00020", name: "Tela Vertex 1 m × 50 m", quantity: ceil(m2 / 50), unit: "rolo" },
  ];

  return { materials, optionals: [] };
}

function calcPorcelanato(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "AC00212", name: "Argamassa ACIII Flexível Quartzolit 20 kg", quantity: ceil(m2 * 6 / 20), unit: "saco", alternatives: "Para drywall e steel frame — desempenadeira dentada 10 mm" },
  ];

  return { materials, optionals: [] };
}

function calcTexturaClassic(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "SELADOR", name: "Fundo Selador 18 L", quantity: ceil(m2 * 0.35 / 18), unit: "balde" },
    { code: "AC00208", name: "Textura Acrílica Classic Branco 25 kg", quantity: ceil(m2 * 2 / 25), unit: "balde", alternatives: "Rolo de textura grossa 2-4 mm — fachada" },
  ];

  return { materials, optionals: [] };
}

function calcTexturaFlocada(input: CalculatorInput): { materials: MaterialItem[]; optionals: MaterialItem[] } {
  const m2 = input.area;

  const materials: MaterialItem[] = [
    { code: "SELADOR", name: "Fundo Selador 18 L", quantity: ceil(m2 * 0.35 / 18), unit: "balde" },
    { code: "AC00209", name: "Textura Acrílica Flocado Branco 25 kg", quantity: ceil(m2 * 4.5 / 25), unit: "balde", alternatives: "Desempenadeira lisa 2-4 mm — fachada" },
  ];

  return { materials, optionals: [] };
}

// ────────────────────────────────────────────────────────
// Router de cálculo
// ────────────────────────────────────────────────────────

const CALCULATORS: Record<CalculatorCategory, (input: CalculatorInput) => { materials: MaterialItem[]; optionals: MaterialItem[] }> = {
  "parede-drywall": calcParedeDrywall,
  "revestimento-drywall": calcRevestimentoDrywall,
  "forro-acartonado-f530": calcForroF530,
  "forro-acartonado-fhp": calcForroFHP,
  "forro-acartonado-stud": calcForroStud,
  "forro-cleaneo": calcForroCleaneo,
  "forro-faixa": calcForroFaixa,
  "steel-frame": calcSteelFrame,
  "fechamento-cimenticia-sf": calcFechamentoCimenticaSF,
  "fechamento-cimenticia-dw": calcFechamentoCimenticaDW,
  "fechamento-glasroc": calcFechamentoGlasroc,
  "forro-removivel-retangular": calcForroRemovivelRetangular,
  "forro-removivel-quadrado": calcForroRemovivelQuadrado,
  "forro-removivel-oculto": calcForroRemovivelOculto,
  "forro-pvc": calcForroPVC,
  "acustica-sonex": calcAcusticaSonex,
  "acustica-fiberwood": calcAcusticaFiberwood,
  "acustica-nexacustic": calcAcusticaNexacustic,
  "piso-vinilico-basico": calcPisoVinilicoBasico,
  "piso-vinilico-sobreposicao": calcPisoVinilicoSobreposicao,
  "piso-vinilico-umidade": calcPisoVinilicoUmidade,
  "piso-vinilico-grande-fluxo": calcPisoVinilicoGrandeFluxo,
  "impermeabilizacao-tecplus-top": calcImperTecplusTop,
  "impermeabilizacao-lastic": calcImperLastic,
  "impermeabilizacao-manta-liquida": calcImperMantaLiquida,
  "porcelanato": calcPorcelanato,
  "textura-classic": calcTexturaClassic,
  "textura-flocada": calcTexturaFlocada,
};

export function calculate(input: CalculatorInput): CalculationResult {
  const fn = CALCULATORS[input.category];
  if (!fn) throw new Error(`Categoria não suportada: ${input.category}`);

  const { materials, optionals } = fn(input);

  return {
    category: input.category,
    categoryLabel: getCategoryLabel(input.category),
    area: input.area,
    materials: materials.filter((m) => m.quantity > 0),
    optionalMaterials: optionals.filter((m) => m.quantity > 0),
    timestamp: Date.now(),
    id: uid(),
  };
}

/**
 * Retorna os campos de configuração necessários para cada categoria
 */
export function getRequiredFields(category: CalculatorCategory): string[] {
  switch (category) {
    case "parede-drywall":
      return ["area", "montanteType", "placaSize", "placaType1", "placaType2"];
    case "revestimento-drywall":
      return ["area", "montanteType", "placaSize", "placaType1"];
    case "forro-acartonado-stud":
      return ["area", "forroStudMontante"];
    case "steel-frame":
      return ["area", "steelFrameMontante"];
    case "fechamento-cimenticia-sf":
    case "fechamento-cimenticia-dw":
      return ["area", "placaSize", "cimenticiaEspessura", "placaType2"];
    case "fechamento-glasroc":
      return ["area", "placaSize", "placaType2"];
    default:
      return ["area"];
  }
}
