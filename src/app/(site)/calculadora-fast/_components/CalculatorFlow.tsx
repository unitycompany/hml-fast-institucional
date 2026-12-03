"use client";
import ContextualCta from "@/components/ui/ContextualCta";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "@emotion/styled";
import { css, keyframes } from "@emotion/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftIcon,
  CalculatorIcon,
  CaretDownIcon,
  ChatTeardropDotsIcon,
  ClockCounterClockwiseIcon,
  CubeIcon,
  DropIcon,
  HouseLineIcon,
  ListChecksIcon,
  MicrophoneIcon,
  PackageIcon,
  PaintBrushBroadIcon,
  SlidersHorizontalIcon,
  SquaresFourIcon,
  StackIcon,
  TrashIcon,
  WallIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CATEGORY_GROUPS, getCategoryLabel } from "../_lib/categories";
import { calculate, getRequiredFields } from "../_lib/engine";
import { saveToHistory, getHistory, removeFromHistory, clearHistory } from "../_lib/history";
import { getProductImage, GROUP_HERO_IMAGES } from "../_lib/productImages";
import type {
  CalculatorCategory,
  CalculatorInput,
  CalculationResult,
  CalculatorHistoryEntry,
  MontanteType,
  PlacaSize,
  PlacaType,
  SteelFrameMontante,
  CimenticiaEspessura,
} from "../_lib/types";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { useIdioma } from "@/i18n/useIdioma";
import { CALCULADORA_ES, nomeDoMaterialEmEspanhol } from "../es";

// ════════════════════════════════════════════════════════
// Visual Groups — agrupa as categorias do engine
// ════════════════════════════════════════════════════════

interface VisualGroup {
  id: string;
  label: string;
  description: string;
  accent: string;
  brand?: string;
  icon: React.ReactNode;
  sourceGroupIds: string[];
}

const VISUAL_GROUPS: VisualGroup[] = [
  {
    id: "paredes",
    label: "Paredes & Revestimentos",
    description: "Drywall, cimentícia e glasroc",
    accent: "#0072CE",
    brand: "Placo",
    icon: <WallIcon weight="duotone" />,
    sourceGroupIds: ["drywall", "fechamento"],
  },
  {
    id: "forros",
    label: "Forros",
    description: "Gesso acartonado, removível e PVC",
    accent: "#374151",
    icon: <StackIcon weight="duotone" />,
    sourceGroupIds: ["forro-acartonado", "forro-removivel", "forro-pvc"],
  },
  {
    id: "steel-frame",
    label: "Steel Frame",
    description: "Estrutura metálica leve",
    accent: "#1F2937",
    icon: <HouseLineIcon weight="duotone" />,
    sourceGroupIds: ["steel-frame"],
  },
  {
    id: "acustica",
    label: "Tratamento Acústico",
    description: "Sonex, Fiberwood e Nexacústica",
    accent: "#047857",
    brand: "Ecophon",
    icon: <MicrophoneIcon weight="duotone" />,
    sourceGroupIds: ["acustica"],
  },
  {
    id: "pisos",
    label: "Pisos",
    description: "Vinílico e porcelanato",
    accent: "#92400E",
    icon: <SquaresFourIcon weight="duotone" />,
    sourceGroupIds: ["piso-vinilico", "porcelanato"],
  },
  {
    id: "impermeabilizacao",
    label: "Impermeabilização",
    description: "Tecplus Top, Lastic e Manta Líquida",
    accent: "#E67E22",
    brand: "Quartzolit",
    icon: <DropIcon weight="duotone" />,
    sourceGroupIds: ["impermeabilizacao"],
  },
  {
    id: "texturas",
    label: "Texturas & Acabamentos",
    description: "Textura rolada e flocada",
    accent: "#E67E22",
    brand: "Quartzolit",
    icon: <PaintBrushBroadIcon weight="duotone" />,
    sourceGroupIds: ["textura"],
  },
];

function getCategoriesForVisualGroup(vg: VisualGroup) {
  const categories: { id: CalculatorCategory; label: string; description?: string; groupLabel: string }[] = [];
  for (const gid of vg.sourceGroupIds) {
    const group = CATEGORY_GROUPS.find((g) => g.id === gid);
    if (!group) continue;
    for (const cat of group.categories) {
      categories.push({ ...cat, groupLabel: group.label });
    }
  }
  return categories;
}

// ════════════════════════════════════════════════════════
// Guided Wizard — question tree (leigo-friendly)
// ════════════════════════════════════════════════════════

interface WizardOption {
  id: string;
  label: string;
  description?: string;
  emoji?: string;
  next?: WizardQuestion;
  resolve?: {
    category: CalculatorCategory;
    presets?: Partial<{ placaType1: PlacaType; placaType2: PlacaType; montanteType: MontanteType }>;
  };
}

interface WizardQuestion {
  id: string;
  question: string;
  subtitle?: string;
  options: WizardOption[];
}

const WIZARD_TREE: WizardQuestion = {
  id: "root",
  question: "O que você quer fazer na sua obra?",
  subtitle: "Escolha a opção que mais se encaixa — nós cuidamos do resto.",
  options: [
    {
      id: "parede",
      label: "Construir uma PAREDE",
      description: "Drywall, fechamento ou revestimento",
      emoji: "🧱",
      next: {
        id: "parede-local",
        question: "Essa parede fica dentro ou fora da casa?",
        options: [
          {
            id: "interna",
            label: "Dentro de casa",
            description: "Quarto, sala, escritório, corredor",
            emoji: "🏠",
            next: {
              id: "parede-interna-tipo",
              question: "Vai montar uma parede nova ou revestir uma existente?",
              options: [
                {
                  id: "nova",
                  label: "Parede nova (dividir ambientes)",
                  description: "Construir uma parede do zero",
                  emoji: "🔨",
                  next: {
                    id: "parede-agua",
                    question: "Esse ambiente tem contato com água?",
                    subtitle: "Banheiro, lavanderia, cozinha = sim",
                    options: [
                      {
                        id: "sim-agua",
                        label: "Sim, tem contato com água",
                        description: "Banheiro, lavanderia, cozinha",
                        emoji: "💧",
                        resolve: {
                          category: "parede-drywall",
                          presets: { placaType1: "ru", placaType2: "ru" },
                        },
                      },
                      {
                        id: "nao-agua",
                        label: "Não, é um ambiente seco",
                        description: "Quarto, sala, escritório, corredor",
                        emoji: "☀️",
                        resolve: {
                          category: "parede-drywall",
                          presets: { placaType1: "st", placaType2: "st" },
                        },
                      },
                    ],
                  },
                },
                {
                  id: "revestir",
                  label: "Revestir parede que já existe",
                  description: "Colocar placa sobre uma parede pronta",
                  emoji: "🪵",
                  resolve: { category: "revestimento-drywall" },
                },
              ],
            },
          },
          {
            id: "externa",
            label: "Fora de casa (fachada)",
            description: "Fachada, muro ou área exposta",
            emoji: "🌧️",
            next: {
              id: "parede-externa-req",
              question: "Qual o principal requisito dessa parede?",
              options: [
                {
                  id: "padrao",
                  label: "Acabamento padrão (reboco/textura)",
                  description: "Parece uma parede normal por fora",
                  emoji: "🏗️",
                  next: {
                    id: "parede-estrutura",
                    question: "A estrutura da casa é de Steel Frame?",
                    subtitle: "Se não souber, provavelmente não é.",
                    options: [
                      {
                        id: "sf",
                        label: "Sim, é Steel Frame",
                        emoji: "🏗️",
                        resolve: { category: "fechamento-cimenticia-sf" },
                      },
                      {
                        id: "conv",
                        label: "Não, é convencional",
                        emoji: "🧱",
                        resolve: { category: "fechamento-cimenticia-dw" },
                      },
                    ],
                  },
                },
                {
                  id: "fogo",
                  label: "Resistência ao fogo",
                  description: "Garagem, depósito ou exigência de norma",
                  emoji: "🔥",
                  resolve: { category: "fechamento-glasroc" },
                },
              ],
            },
          },
          {
            id: "estrutura",
            label: "Só a estrutura metálica (Steel Frame)",
            description: "Somente perfis — sem placa de fechamento",
            emoji: "⚒️",
            resolve: { category: "steel-frame" },
          },
        ],
      },
    },
    {
      id: "piso",
      label: "Colocar um PISO",
      description: "Vinílico ou porcelanato",
      emoji: "🪵",
      next: {
        id: "piso-tipo",
        question: "Que tipo de piso você vai instalar?",
        options: [
          {
            id: "porcelanato",
            label: "Porcelanato ou Cerâmica",
            description: "A Fast vende a argamassa e o rejunte",
            emoji: "🔲",
            resolve: { category: "porcelanato" },
          },
          {
            id: "vinilico",
            label: "Piso Vinílico",
            description: "Réguas ou placas de piso vinílico",
            emoji: "🪵",
            next: {
              id: "piso-base",
              question: "Vai colocar por cima de um piso que já existe ou direto no contrapiso?",
              options: [
                {
                  id: "sobreposicao",
                  label: "Por cima de piso que já existe",
                  description: "Sobre cerâmica, porcelanato ou outro piso",
                  emoji: "📋",
                  resolve: { category: "piso-vinilico-sobreposicao" },
                },
                {
                  id: "contrapiso",
                  label: "Direto no contrapiso (chão nu)",
                  description: "Sem piso anterior, só o cimento",
                  emoji: "🏗️",
                  next: {
                    id: "piso-uso",
                    question: "Qual vai ser o uso desse ambiente?",
                    options: [
                      {
                        id: "residencial",
                        label: "Casa ou escritório (uso normal)",
                        description: "Pouco movimento, uso residencial",
                        emoji: "🏠",
                        next: {
                          id: "piso-terreo",
                          question: "O piso fica no térreo (andar de baixo)?",
                          subtitle: "Pisos térreos podem ter umidade do solo.",
                          options: [
                            {
                              id: "sim-terreo",
                              label: "Sim, é térreo",
                              description: "Pode ter umidade do solo subindo",
                              emoji: "💧",
                              resolve: { category: "piso-vinilico-umidade" },
                            },
                            {
                              id: "nao-terreo",
                              label: "Não, é andar de cima",
                              description: "Sem risco de umidade pelo chão",
                              emoji: "🏢",
                              resolve: { category: "piso-vinilico-basico" },
                            },
                          ],
                        },
                      },
                      {
                        id: "comercial",
                        label: "Grande fluxo de pessoas",
                        description: "Restaurante, hospital, academia, hotel",
                        emoji: "🏥",
                        resolve: { category: "piso-vinilico-grande-fluxo" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      id: "teto",
      label: "Fazer um TETO / FORRO",
      description: "Gesso, modular, PVC ou sanca",
      emoji: "📐",
      next: {
        id: "teto-tipo",
        question: "Que tipo de teto você quer?",
        options: [
          {
            id: "gesso",
            label: "Teto de gesso (liso, fixo)",
            description: "Forro acartonado — o mais comum em casas",
            emoji: "⬜",
            next: {
              id: "teto-gesso-sit",
              question: "Qual a situação do ambiente?",
              options: [
                {
                  id: "simples",
                  label: "Quarto, sala, corredor (simples)",
                  description: "Estrutura padrão — o mais usado",
                  emoji: "🏠",
                  resolve: { category: "forro-acartonado-f530" },
                },
                {
                  id: "reforcado",
                  label: "Precisa de mais resistência",
                  description: "Área úmida, garagem ou vão maior",
                  emoji: "💪",
                  resolve: { category: "forro-acartonado-fhp" },
                },
                {
                  id: "alto",
                  label: "Pé-direito muito alto (+1,20 m)",
                  description: "Distância grande entre laje e forro",
                  emoji: "📏",
                  resolve: { category: "forro-acartonado-stud" },
                },
                {
                  id: "acustico",
                  label: "Teto acústico perfurado",
                  description: "Absorve som — escritório, consultório",
                  emoji: "🔇",
                  resolve: { category: "forro-cleaneo" },
                },
                {
                  id: "faixa",
                  label: "Só uma faixa de gesso (sanca / tabica)",
                  description: "Faixa estreita de até 20 cm",
                  emoji: "📐",
                  resolve: { category: "forro-faixa" },
                },
              ],
            },
          },
          {
            id: "modular",
            label: "Teto modular (plaquinhas removíveis)",
            description: "Fácil de manter — escritórios e comércios",
            emoji: "🔲",
            next: {
              id: "teto-modular-formato",
              question: "Qual o formato da placa?",
              options: [
                {
                  id: "retangular",
                  label: "Retangular (1250 × 625 mm)",
                  description: "OWA, Armstrong, PVC modular",
                  emoji: "▬",
                  resolve: { category: "forro-removivel-retangular" },
                },
                {
                  id: "quadrado",
                  label: "Quadrado (625 × 625 mm)",
                  description: "O formato mais popular",
                  emoji: "⬜",
                  resolve: { category: "forro-removivel-quadrado" },
                },
                {
                  id: "oculto",
                  label: "Perfil oculto (acabamento premium)",
                  description: "Sem grid aparente — visual limpo",
                  emoji: "✨",
                  resolve: { category: "forro-removivel-oculto" },
                },
              ],
            },
          },
          {
            id: "pvc",
            label: "Forro de PVC (réguas)",
            description: "Econômico — banheiro, varanda, área de serviço",
            emoji: "📋",
            resolve: { category: "forro-pvc" },
          },
        ],
      },
    },
    {
      id: "acabamento",
      label: "Aplicar TEXTURA / ACABAMENTO",
      description: "Textura para fachada ou parede",
      emoji: "🎨",
      next: {
        id: "textura-tipo",
        question: "Qual tipo de textura você quer?",
        options: [
          {
            id: "rolada",
            label: "Textura Rolada (rolo grosso)",
            description: "Aplicação com rolo — a mais comum",
            emoji: "🖌️",
            resolve: { category: "textura-classic" },
          },
          {
            id: "flocada",
            label: "Textura Flocada (desempenadeira)",
            description: "Acabamento mais suave e liso",
            emoji: "✋",
            resolve: { category: "textura-flocada" },
          },
        ],
      },
    },
    {
      id: "impermeabilizacao",
      label: "IMPERMEABILIZAR uma superfície",
      description: "Proteção contra água e umidade",
      emoji: "💧",
      next: {
        id: "imper-local",
        question: "Onde vai aplicar a impermeabilização?",
        options: [
          {
            id: "area-umida",
            label: "Banheiro, muro ou fundação",
            description: "Impermeabilizante cimentício — Tecplus Top",
            emoji: "🚿",
            resolve: { category: "impermeabilizacao-tecplus-top" },
          },
          {
            id: "laje",
            label: "Laje, varanda, piscina ou reservatório",
            description: "Impermeabilizante flexível — Tecplus Lastic",
            emoji: "🏊",
            resolve: { category: "impermeabilizacao-lastic" },
          },
          {
            id: "terraco",
            label: "Laje ou terraço exposto ao sol",
            description: "Manta líquida — resiste a raios UV",
            emoji: "☀️",
            resolve: { category: "impermeabilizacao-manta-liquida" },
          },
        ],
      },
    },
    {
      id: "acustica",
      label: "Tratar a ACÚSTICA",
      description: "Isolamento ou absorção de som",
      emoji: "🔇",
      next: {
        id: "acustica-tipo",
        question: "Que tipo de tratamento acústico?",
        options: [
          {
            id: "espuma",
            label: "Espuma acústica (Sonex)",
            description: "Estúdio, home office, quarto — cola na parede",
            emoji: "🎙️",
            resolve: { category: "acustica-sonex" },
          },
          {
            id: "painel",
            label: "Painel de fibra de madeira",
            description: "Decorativo e acústico — visual de madeira",
            emoji: "🪵",
            resolve: { category: "acustica-fiberwood" },
          },
          {
            id: "regua",
            label: "Régua acústica (ripado)",
            description: "Sala de reunião, auditório, recepção",
            emoji: "📏",
            resolve: { category: "acustica-nexacustic" },
          },
        ],
      },
    },
  ],
};

/** Navigate wizard tree by path */
function getWizardNode(path: string[]): WizardQuestion {
  let node = WIZARD_TREE;
  for (const id of path) {
    const opt = node.options.find((o) => o.id === id);
    if (opt?.next) node = opt.next;
    else break;
  }
  return node;
}

/** Get breadcrumb labels for each step in the wizard path */
function getWizardBreadcrumbs(path: string[]): { id: string; label: string }[] {
  const crumbs: { id: string; label: string }[] = [];
  let node = WIZARD_TREE;
  for (const id of path) {
    const opt = node.options.find((o) => o.id === id);
    if (opt) {
      crumbs.push({ id, label: opt.label });
      if (opt.next) node = opt.next;
      else break;
    }
  }
  return crumbs;
}

/** Accent color based on root wizard choice */
function getWizardAccent(path: string[]): string {
  if (!path.length) return "#D01218";
  switch (path[0]) {
    case "parede": return "#0072CE";
    case "piso": return "#92400E";
    case "teto": return "#374151";
    case "acabamento": return "#E67E22";
    case "impermeabilizacao": return "#E67E22";
    case "acustica": return "#047857";
    default: return "#D01218";
  }
}

/** Map root wizard option to GroupIllustration id */
const ROOT_ILLUSTRATION: Record<string, string> = {
  parede: "paredes",
  piso: "pisos",
  teto: "forros",
  acabamento: "texturas",
  impermeabilizacao: "impermeabilizacao",
  acustica: "acustica",
};

/** Map root wizard option to accent */
const ROOT_ACCENT: Record<string, string> = {
  parede: "#0072CE",
  piso: "#92400E",
  teto: "#374151",
  acabamento: "#E67E22",
  impermeabilizacao: "#E67E22",
  acustica: "#047857",
};

// ════════════════════════════════════════════════════════
// Architectural Illustrations
// ════════════════════════════════════════════════════════

function GroupIllustration({ groupId, accent }: { groupId: string; accent: string }) {
  const { t } = useIdioma(CALCULADORA_ES);
  const base = { viewBox: "0 0 120 80", fill: "none", stroke: accent, strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (groupId) {
    case "paredes":
      return (
        <svg {...base}>
          <rect x="18" y="10" width="84" height="56" rx="1" strokeWidth="1.5" />
          <line x1="42" y1="10" x2="42" y2="66" strokeDasharray="4 3" strokeWidth="0.8" />
          <line x1="60" y1="10" x2="60" y2="66" strokeDasharray="4 3" strokeWidth="0.8" />
          <line x1="78" y1="10" x2="78" y2="66" strokeDasharray="4 3" strokeWidth="0.8" />
          <rect x="13" y="10" width="5" height="56" rx="1.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="102" y="10" width="5" height="56" rx="1.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <line x1="8" y1="38" x2="13" y2="38" strokeWidth="0.8" />
          <line x1="107" y1="38" x2="112" y2="38" strokeWidth="0.8" />
          <text x="60" y="78" textAnchor="middle" fontSize="5" fill={accent} stroke="none" fontFamily="monospace" opacity={0.5}>{t("SEÇÃO")}</text>
        </svg>
      );

    case "forros":
      return (
        <svg {...base}>
          <path d="M20 65 L10 25 L110 25 L100 65 Z" strokeWidth="1" fill={accent} fillOpacity={0.04} />
          <line x1="40" y1="65" x2="36" y2="25" strokeWidth="0.8" />
          <line x1="60" y1="65" x2="60" y2="25" strokeWidth="0.8" />
          <line x1="80" y1="65" x2="84" y2="25" strokeWidth="0.8" />
          <line x1="15" y1="38" x2="105" y2="38" strokeWidth="0.8" />
          <line x1="12" y1="50" x2="108" y2="50" strokeWidth="0.8" />
          <line x1="36" y1="25" x2="36" y2="14" strokeDasharray="2 2" strokeWidth="0.6" />
          <line x1="60" y1="25" x2="60" y2="14" strokeDasharray="2 2" strokeWidth="0.6" />
          <line x1="84" y1="25" x2="84" y2="14" strokeDasharray="2 2" strokeWidth="0.6" />
          <circle cx="36" cy="13" r="1.5" fill={accent} fillOpacity={0.3} strokeWidth="0" />
          <circle cx="60" cy="13" r="1.5" fill={accent} fillOpacity={0.3} strokeWidth="0" />
          <circle cx="84" cy="13" r="1.5" fill={accent} fillOpacity={0.3} strokeWidth="0" />
        </svg>
      );

    case "steel-frame":
      return (
        <svg {...base}>
          <path d="M60 8 L105 32 L105 70 L15 70 L15 32 Z" strokeWidth="1.5" />
          <line x1="15" y1="32" x2="105" y2="32" strokeWidth="1" />
          <line x1="35" y1="32" x2="35" y2="70" strokeWidth="1" />
          <line x1="60" y1="32" x2="60" y2="70" strokeWidth="1" />
          <line x1="85" y1="32" x2="85" y2="70" strokeWidth="1" />
          <line x1="60" y1="8" x2="37" y2="32" strokeDasharray="3 2" strokeWidth="0.7" />
          <line x1="60" y1="8" x2="83" y2="32" strokeDasharray="3 2" strokeWidth="0.7" />
          <rect x="42" y="46" width="14" height="24" rx="1" fill={accent} fillOpacity={0.08} strokeWidth="0.8" />
          <rect x="70" y="40" width="10" height="10" rx="0.5" fill={accent} fillOpacity={0.08} strokeWidth="0.8" />
          <line x1="75" y1="40" x2="75" y2="50" strokeWidth="0.6" />
          <line x1="70" y1="45" x2="80" y2="45" strokeWidth="0.6" />
        </svg>
      );

    case "acustica":
      return (
        <svg {...base}>
          <rect x="15" y="12" width="90" height="56" rx="2" strokeWidth="1.5" />
          <circle cx="36" cy="40" r="3" fill={accent} fillOpacity={0.25} strokeWidth="1" />
          <path d="M44 40 C46 34, 46 34, 44 28" fill="none" strokeWidth="1" />
          <path d="M50 40 C54 30, 54 30, 50 20" fill="none" strokeWidth="0.9" />
          <path d="M56 40 C62 26, 62 26, 56 12" fill="none" strokeWidth="0.8" opacity={0.6} />
          <rect x="15" y="16" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="15" y="28" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="15" y="40" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="15" y="52" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="102" y="16" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="102" y="28" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="102" y="40" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <rect x="102" y="52" width="3" height="8" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
          <path d="M98 22 C92 28, 92 28, 98 34" fill="none" strokeWidth="0.7" opacity={0.4} />
        </svg>
      );

    case "pisos":
      return (
        <svg {...base}>
          <path d="M10 65 L30 20 L110 20 L90 65 Z" strokeWidth="1.2" fill={accent} fillOpacity={0.04} />
          <line x1="14" y1="53" x2="98" y2="53" strokeWidth="0.7" />
          <line x1="18" y1="42" x2="102" y2="42" strokeWidth="0.7" />
          <line x1="24" y1="31" x2="106" y2="31" strokeWidth="0.7" />
          <line x1="42" y1="65" x2="50" y2="20" strokeWidth="0.7" />
          <line x1="58" y1="65" x2="70" y2="20" strokeWidth="0.7" />
          <line x1="74" y1="65" x2="90" y2="20" strokeWidth="0.7" />
          <line x1="10" y1="72" x2="90" y2="72" strokeDasharray="3 2" strokeWidth="0.6" opacity={0.5} />
          <circle cx="10" cy="72" r="1" fill={accent} fillOpacity={0.4} strokeWidth="0" />
          <circle cx="90" cy="72" r="1" fill={accent} fillOpacity={0.4} strokeWidth="0" />
        </svg>
      );

    case "impermeabilizacao":
      return (
        <svg {...base}>
          <rect x="10" y="42" width="100" height="28" rx="1" strokeWidth="0.8" fill={accent} fillOpacity={0.05} />
          <rect x="10" y="36" width="100" height="6" rx="1" strokeWidth="1.2" fill={accent} fillOpacity={0.18} />
          <text x="60" y="41" textAnchor="middle" fontSize="4.5" fill={accent} stroke="none" fontFamily="monospace" opacity={0.45}>MANTA</text>
          <circle cx="35" cy="18" r="3" fill={accent} fillOpacity={0.2} strokeWidth="0.8" />
          <path d="M35 15 L35 10" strokeWidth="0.8" />
          <circle cx="60" cy="22" r="2.5" fill={accent} fillOpacity={0.15} strokeWidth="0.8" />
          <path d="M60 19 L60 14" strokeWidth="0.8" />
          <circle cx="82" cy="16" r="3.5" fill={accent} fillOpacity={0.2} strokeWidth="0.8" />
          <path d="M82 12 L82 7" strokeWidth="0.8" />
          <path d="M32 36 L28 30" strokeWidth="0.6" opacity={0.4} />
          <path d="M38 36 L42 30" strokeWidth="0.6" opacity={0.4} />
          <path d="M57 36 L54 31" strokeWidth="0.6" opacity={0.4} />
          <path d="M63 36 L66 31" strokeWidth="0.6" opacity={0.4} />
          <path d="M79 36 L75 28" strokeWidth="0.6" opacity={0.4} />
          <path d="M85 36 L89 28" strokeWidth="0.6" opacity={0.4} />
        </svg>
      );

    case "texturas":
      return (
        <svg {...base}>
          <rect x="12" y="10" width="72" height="60" rx="2" strokeWidth="1.2" />
          <line x1="16" y1="16" x2="80" y2="16" strokeWidth="0.4" opacity={0.25} strokeDasharray="1 2" />
          <line x1="16" y1="22" x2="80" y2="22" strokeWidth="0.4" opacity={0.25} strokeDasharray="1 2" />
          <line x1="16" y1="28" x2="80" y2="28" strokeWidth="0.4" opacity={0.25} strokeDasharray="1 2" />
          <line x1="16" y1="34" x2="80" y2="34" strokeWidth="0.4" opacity={0.25} strokeDasharray="1 2" />
          <line x1="16" y1="40" x2="80" y2="40" strokeWidth="0.4" opacity={0.25} strokeDasharray="1 2" />
          <line x1="16" y1="46" x2="80" y2="46" strokeWidth="0.4" opacity={0.25} strokeDasharray="1 2" />
          <rect x="16" y="12" width="64" height="36" fill={accent} fillOpacity={0.06} strokeWidth="0" rx="1" />
          <rect x="92" y="28" width="8" height="22" rx="4" strokeWidth="1.2" fill={accent} fillOpacity={0.2} />
          <line x1="96" y1="50" x2="96" y2="65" strokeWidth="1.5" />
          <line x1="92" y1="65" x2="100" y2="65" strokeWidth="1.5" />
          <path d="M96 24 L96 16 M92 20 L96 16 L100 20" strokeWidth="0.8" opacity={0.5} />
        </svg>
      );

    default:
      return null;
  }
}

// ════════════════════════════════════════════════════════
// Category Illustrations (subcategory step)
// ════════════════════════════════════════════════════════

function CategoryIllustration({ categoryId, accent }: { categoryId: string; accent: string }) {
  const base = { viewBox: "0 0 120 80", fill: "none", stroke: accent, strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  // ── Drywall ──
  if (categoryId === "parede-drywall") return (
    <svg {...base}>
      <rect x="20" y="8" width="80" height="64" rx="1" strokeWidth="1.2" />
      <line x1="40" y1="8" x2="40" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <line x1="60" y1="8" x2="60" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <line x1="80" y1="8" x2="80" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <rect x="16" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.2} strokeWidth="0" />
      <rect x="100" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.2} strokeWidth="0" />
      <text x="60" y="78" textAnchor="middle" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>2 PLACAS</text>
    </svg>
  );

  if (categoryId === "revestimento-drywall") return (
    <svg {...base}>
      <rect x="30" y="8" width="60" height="64" rx="1" strokeWidth="1.2" />
      <line x1="50" y1="8" x2="50" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <line x1="70" y1="8" x2="70" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <rect x="90" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.2} strokeWidth="0" />
      <rect x="26" y="14" width="4" height="16" rx="0.5" fill={accent} fillOpacity={0.1} strokeWidth="0.6" />
      <rect x="26" y="36" width="4" height="16" rx="0.5" fill={accent} fillOpacity={0.1} strokeWidth="0.6" />
      <text x="60" y="78" textAnchor="middle" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>1 PLACA</text>
    </svg>
  );

  // ── Fechamento ──
  if (categoryId.startsWith("fechamento-cimenticia")) return (
    <svg {...base}>
      <rect x="20" y="8" width="80" height="64" rx="1" strokeWidth="1.2" />
      <line x1="46" y1="8" x2="46" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <line x1="74" y1="8" x2="74" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <rect x="16" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.25} strokeWidth="0" />
      <rect x="100" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.1} strokeWidth="0" />
      <text x="16" y="78" textAnchor="start" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>CIMENT.</text>
      <text x="104" y="78" textAnchor="end" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>DW</text>
    </svg>
  );

  if (categoryId === "fechamento-glasroc") return (
    <svg {...base}>
      <rect x="20" y="8" width="80" height="64" rx="1" strokeWidth="1.2" />
      <line x1="46" y1="8" x2="46" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <line x1="74" y1="8" x2="74" y2="72" strokeDasharray="3 2" strokeWidth="0.7" />
      <rect x="16" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.3} strokeWidth="0" />
      <rect x="100" y="8" width="4" height="64" rx="1" fill={accent} fillOpacity={0.1} strokeWidth="0" />
      <text x="16" y="78" textAnchor="start" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>GLASROC</text>
      <text x="104" y="78" textAnchor="end" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>DW</text>
    </svg>
  );

  // ── Forros ──
  if (categoryId === "forro-acartonado-f530" || categoryId === "forro-cleaneo") return (
    <svg {...base}>
      <line x1="10" y1="24" x2="110" y2="24" strokeWidth="1.2" />
      <line x1="30" y1="24" x2="30" y2="14" strokeDasharray="2 2" strokeWidth="0.7" />
      <line x1="60" y1="24" x2="60" y2="14" strokeDasharray="2 2" strokeWidth="0.7" />
      <line x1="90" y1="24" x2="90" y2="14" strokeDasharray="2 2" strokeWidth="0.7" />
      <circle cx="30" cy="12" r="1.5" fill={accent} fillOpacity={0.4} strokeWidth="0" />
      <circle cx="60" cy="12" r="1.5" fill={accent} fillOpacity={0.4} strokeWidth="0" />
      <circle cx="90" cy="12" r="1.5" fill={accent} fillOpacity={0.4} strokeWidth="0" />
      <line x1="30" y1="24" x2="30" y2="68" strokeWidth="0.7" />
      <line x1="60" y1="24" x2="60" y2="68" strokeWidth="0.7" />
      <line x1="90" y1="24" x2="90" y2="68" strokeWidth="0.7" />
      <line x1="10" y1="68" x2="110" y2="68" strokeWidth="1.2" fill={accent} fillOpacity={0.08} />
      <rect x="10" y="68" width="100" height="4" rx="0.5" fill={accent} fillOpacity={0.1} strokeWidth="0" />
    </svg>
  );

  if (categoryId === "forro-acartonado-fhp") return (
    <svg {...base}>
      <line x1="10" y1="24" x2="110" y2="24" strokeWidth="1.2" />
      <path d="M30 24 L30 14 L60 14 L60 24" strokeWidth="0.7" />
      <path d="M60 24 L60 14 L90 14 L90 24" strokeWidth="0.7" />
      <line x1="30" y1="24" x2="30" y2="68" strokeDasharray="2 3" strokeWidth="0.7" />
      <line x1="60" y1="24" x2="60" y2="68" strokeDasharray="2 3" strokeWidth="0.7" />
      <line x1="90" y1="24" x2="90" y2="68" strokeDasharray="2 3" strokeWidth="0.7" />
      <rect x="10" y="68" width="100" height="4" rx="0.5" fill={accent} fillOpacity={0.1} strokeWidth="0" />
      <line x1="10" y1="68" x2="110" y2="68" strokeWidth="1.2" />
    </svg>
  );

  if (categoryId === "forro-acartonado-stud") return (
    <svg {...base}>
      <line x1="10" y1="18" x2="110" y2="18" strokeWidth="1" />
      <rect x="28" y="18" width="4" height="50" rx="0.5" fill={accent} fillOpacity={0.12} strokeWidth="0.7" />
      <rect x="58" y="18" width="4" height="50" rx="0.5" fill={accent} fillOpacity={0.12} strokeWidth="0.7" />
      <rect x="88" y="18" width="4" height="50" rx="0.5" fill={accent} fillOpacity={0.12} strokeWidth="0.7" />
      <line x1="10" y1="68" x2="110" y2="68" strokeWidth="1.2" />
      <rect x="10" y="68" width="100" height="4" rx="0.5" fill={accent} fillOpacity={0.1} strokeWidth="0" />
      <text x="60" y="78" textAnchor="middle" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>STUD</text>
    </svg>
  );

  if (categoryId === "forro-faixa") return (
    <svg {...base}>
      <rect x="10" y="30" width="100" height="12" rx="1" fill={accent} fillOpacity={0.1} strokeWidth="1" />
      <line x1="10" y1="36" x2="0" y2="36" strokeDasharray="2 2" strokeWidth="0.6" />
      <line x1="110" y1="36" x2="120" y2="36" strokeDasharray="2 2" strokeWidth="0.6" />
      <text x="60" y="39" textAnchor="middle" fontSize="5" fill={accent} stroke="none" fontFamily="monospace" opacity={0.5}>≤ 20cm</text>
    </svg>
  );

  // ── Forro removível ──
  if (categoryId === "forro-removivel-retangular") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="1" />
      <line x1="10" y1="30" x2="110" y2="30" strokeWidth="0.7" />
      <line x1="10" y1="50" x2="110" y2="50" strokeWidth="0.7" />
      <line x1="60" y1="10" x2="60" y2="70" strokeWidth="0.7" />
      <rect x="14" y="14" width="42" height="12" rx="0.5" fill={accent} fillOpacity={0.06} strokeWidth="0" />
      <rect x="64" y="34" width="42" height="12" rx="0.5" fill={accent} fillOpacity={0.06} strokeWidth="0" />
    </svg>
  );

  if (categoryId === "forro-removivel-quadrado") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="1" />
      <line x1="10" y1="30" x2="110" y2="30" strokeWidth="0.7" />
      <line x1="10" y1="50" x2="110" y2="50" strokeWidth="0.7" />
      <line x1="35" y1="10" x2="35" y2="70" strokeWidth="0.7" />
      <line x1="60" y1="10" x2="60" y2="70" strokeWidth="0.7" />
      <line x1="85" y1="10" x2="85" y2="70" strokeWidth="0.7" />
      <rect x="38" y="33" width="19" height="14" rx="0.5" fill={accent} fillOpacity={0.08} strokeWidth="0" />
    </svg>
  );

  if (categoryId === "forro-removivel-oculto") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="1" />
      <line x1="35" y1="10" x2="35" y2="70" strokeDasharray="2 3" strokeWidth="0.5" opacity={0.4} />
      <line x1="60" y1="10" x2="60" y2="70" strokeDasharray="2 3" strokeWidth="0.5" opacity={0.4} />
      <line x1="85" y1="10" x2="85" y2="70" strokeDasharray="2 3" strokeWidth="0.5" opacity={0.4} />
      <line x1="10" y1="30" x2="110" y2="30" strokeDasharray="2 3" strokeWidth="0.5" opacity={0.4} />
      <line x1="10" y1="50" x2="110" y2="50" strokeDasharray="2 3" strokeWidth="0.5" opacity={0.4} />
      <rect x="12" y="12" width="96" height="56" rx="0.5" fill={accent} fillOpacity={0.04} strokeWidth="0" />
      <text x="60" y="78" textAnchor="middle" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>OCULTO</text>
    </svg>
  );

  // ── Forro PVC ──
  if (categoryId === "forro-pvc") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="14" y={14 + i * 11} width="92" height="8" rx="0.5" fill={accent} fillOpacity={0.07 + i * 0.02} strokeWidth="0.5" />
      ))}
    </svg>
  );

  // ── Acústica ──
  if (categoryId === "acustica-sonex") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="0.8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${20 + i * 20} 10 Q${25 + i * 20} 30, ${30 + i * 20} 10`} strokeWidth="0.8" fill={accent} fillOpacity={0.08} />
      ))}
      <circle cx="70" cy="50" r="3" fill={accent} fillOpacity={0.2} strokeWidth="0.8" />
      <path d="M76 50 C78 46, 78 46, 76 42" strokeWidth="0.8" />
      <path d="M80 50 C84 42, 84 42, 80 34" strokeWidth="0.7" opacity={0.6} />
    </svg>
  );

  if (categoryId === "acustica-fiberwood") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="0.8" />
      <line x1="10" y1="35" x2="110" y2="35" strokeWidth="0.6" />
      <line x1="10" y1="45" x2="110" y2="45" strokeWidth="0.6" />
      <rect x="14" y="37" width="92" height="6" rx="0.5" fill={accent} fillOpacity={0.12} strokeWidth="0" />
      <line x1="35" y1="10" x2="35" y2="35" strokeDasharray="2 2" strokeWidth="0.6" />
      <line x1="60" y1="10" x2="60" y2="35" strokeDasharray="2 2" strokeWidth="0.6" />
      <line x1="85" y1="10" x2="85" y2="35" strokeDasharray="2 2" strokeWidth="0.6" />
    </svg>
  );

  if (categoryId === "acustica-nexacustic") return (
    <svg {...base}>
      <rect x="10" y="10" width="100" height="60" rx="1" strokeWidth="0.8" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={16 + i * 13} y="16" width="8" height="48" rx="0.5" fill={accent} fillOpacity={0.08 + (i % 2) * 0.06} strokeWidth="0.6" />
      ))}
    </svg>
  );

  // ── Pisos ──
  if (categoryId.startsWith("piso-vinilico")) return (
    <svg {...base}>
      <path d="M10 65 L30 20 L110 20 L90 65 Z" strokeWidth="1" fill={accent} fillOpacity={0.04} />
      <line x1="14" y1="53" x2="98" y2="53" strokeWidth="0.6" />
      <line x1="20" y1="42" x2="104" y2="42" strokeWidth="0.6" />
      <line x1="26" y1="31" x2="108" y2="31" strokeWidth="0.6" />
      <line x1="50" y1="65" x2="58" y2="20" strokeWidth="0.6" />
      <line x1="72" y1="65" x2="84" y2="20" strokeWidth="0.6" />
      {categoryId === "piso-vinilico-umidade" && (
        <>
          <circle cx="30" cy="14" r="2" fill={accent} fillOpacity={0.2} strokeWidth="0.6" />
          <path d="M30 12 L30 8" strokeWidth="0.6" />
          <circle cx="50" cy="12" r="1.5" fill={accent} fillOpacity={0.15} strokeWidth="0.6" />
        </>
      )}
      {categoryId === "piso-vinilico-grande-fluxo" && (
        <rect x="10" y="65" width="80" height="6" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0.6" />
      )}
    </svg>
  );

  // ── Porcelanato ──
  if (categoryId === "porcelanato") return (
    <svg {...base}>
      <path d="M10 65 L30 20 L110 20 L90 65 Z" strokeWidth="1" fill={accent} fillOpacity={0.04} />
      <line x1="14" y1="53" x2="98" y2="53" strokeWidth="0.6" />
      <line x1="20" y1="42" x2="104" y2="42" strokeWidth="0.6" />
      <line x1="26" y1="31" x2="108" y2="31" strokeWidth="0.6" />
      <line x1="50" y1="65" x2="58" y2="20" strokeWidth="0.6" />
      <line x1="72" y1="65" x2="84" y2="20" strokeWidth="0.6" />
      <rect x="34" y="24" width="12" height="4" rx="0.5" fill={accent} fillOpacity={0.15} strokeWidth="0" />
      <text x="60" y="77" textAnchor="middle" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.4}>ACIII</text>
    </svg>
  );

  // ── Impermeabilização ──
  if (categoryId === "impermeabilizacao-tecplus-top") return (
    <svg {...base}>
      <rect x="10" y="40" width="100" height="28" rx="1" strokeWidth="0.8" fill={accent} fillOpacity={0.04} />
      <rect x="10" y="34" width="100" height="6" rx="1" strokeWidth="1" fill={accent} fillOpacity={0.2} />
      <circle cx="40" cy="22" r="3" fill={accent} fillOpacity={0.2} strokeWidth="0.8" />
      <path d="M40 19 L40 14" strokeWidth="0.7" />
      <circle cx="80" cy="18" r="3" fill={accent} fillOpacity={0.2} strokeWidth="0.8" />
      <path d="M80 15 L80 10" strokeWidth="0.7" />
    </svg>
  );

  if (categoryId === "impermeabilizacao-lastic") return (
    <svg {...base}>
      <rect x="10" y="40" width="100" height="28" rx="1" strokeWidth="0.8" fill={accent} fillOpacity={0.04} />
      <rect x="10" y="34" width="100" height="6" rx="1" strokeWidth="1" fill={accent} fillOpacity={0.22} />
      <rect x="10" y="28" width="100" height="6" rx="1" strokeWidth="0.8" fill={accent} fillOpacity={0.1} />
      <circle cx="60" cy="18" r="4" fill={accent} fillOpacity={0.15} strokeWidth="0.8" />
      <path d="M60 14 L60 8" strokeWidth="0.8" />
    </svg>
  );

  if (categoryId === "impermeabilizacao-manta-liquida") return (
    <svg {...base}>
      <rect x="10" y="40" width="100" height="28" rx="1" strokeWidth="0.8" fill={accent} fillOpacity={0.04} />
      <path d="M10 40 Q35 30, 60 40 Q85 50, 110 40" strokeWidth="1.2" fill={accent} fillOpacity={0.12} />
      <circle cx="30" cy="20" r="8" fill="none" strokeWidth="0.8" opacity={0.3} />
      <circle cx="30" cy="20" r="4" fill="none" strokeWidth="0.6" opacity={0.2} />
      <line x1="30" y1="12" x2="30" y2="8" strokeWidth="0.5" opacity={0.3} />
      <line x1="22" y1="14" x2="19" y2="11" strokeWidth="0.5" opacity={0.3} />
      <line x1="38" y1="14" x2="41" y2="11" strokeWidth="0.5" opacity={0.3} />
      <text x="80" y="16" textAnchor="middle" fontSize="4" fill={accent} stroke="none" fontFamily="monospace" opacity={0.35}>UV</text>
    </svg>
  );

  // ── Textura ──
  if (categoryId === "textura-classic") return (
    <svg {...base}>
      <rect x="10" y="8" width="72" height="64" rx="2" strokeWidth="1" />
      <rect x="14" y="12" width="64" height="56" rx="0.5" fill={accent} fillOpacity={0.06} strokeWidth="0" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1="14" y1={15 + i * 7} x2="78" y2={15 + i * 7} strokeWidth="0.4" opacity={0.2} />
      ))}
      <circle cx="96" cy="40" r="10" strokeWidth="1.2" fill={accent} fillOpacity={0.12} />
      <circle cx="96" cy="40" r="4" strokeWidth="0.8" fill={accent} fillOpacity={0.08} />
      <line x1="96" y1="50" x2="96" y2="68" strokeWidth="1.5" />
    </svg>
  );

  if (categoryId === "textura-flocada") return (
    <svg {...base}>
      <rect x="10" y="8" width="72" height="64" rx="2" strokeWidth="1" />
      <rect x="14" y="12" width="64" height="56" rx="0.5" fill={accent} fillOpacity={0.08} strokeWidth="0" />
      <rect x="88" y="20" width="20" height="40" rx="1" strokeWidth="1" fill={accent} fillOpacity={0.06} />
      <line x1="92" y1="26" x2="104" y2="26" strokeWidth="0.5" opacity={0.3} />
      <line x1="92" y1="32" x2="104" y2="32" strokeWidth="0.5" opacity={0.3} />
      <line x1="98" y1="60" x2="98" y2="70" strokeWidth="1.5" />
    </svg>
  );

  // ── Fallback: use the group illustration ──
  return <GroupIllustration groupId={categoryId.split("-")[0]} accent={accent} />;
}

// ════════════════════════════════════════════════════════
// Animations
// ════════════════════════════════════════════════════════

const ease = [0.22, 1, 0.36, 1] as const;

const slideIn = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16, scale: 0.98 },
  transition: { duration: 0.4, ease },
};

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease },
};

const shimmer = keyframes`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

const progressFill = keyframes`
  0% { width: 0%; }
  30% { width: 45%; }
  60% { width: 72%; }
  85% { width: 90%; }
  100% { width: 100%; }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 var(--glow-color); }
  50% { box-shadow: 0 0 20px 4px var(--glow-color); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

// ════════════════════════════════════════════════════════
// Styled Components
// ════════════════════════════════════════════════════════

const Page = styled.main`
  min-height: 100svh;
  width: 100%;
  background: var(--color-bg);
  overflow-x: hidden;
  position: relative;

  &::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(208,18,24,0.03) 0%, transparent 60%),
      radial-gradient(ellipse 60% 40% at 80% 60%, rgba(0,114,206,0.02) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }

  & > * {
    position: relative;
    z-index: 1;
  }
`;

const HeroArea = styled.section<{ accent: string }>`
  width: 100%;
  padding: 56px 0 36px;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      ${(p) => p.accent}0D 0%,
      ${(p) => p.accent}05 40%,
      var(--color-bg) 100%
    );
    transition: background 0.6s var(--ease-standard);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: min(100% - 48px, 800px);
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, ${(p) => p.accent}25 50%, transparent 100%);
  }

  @media (max-width: 768px) {
    padding: 40px 0 28px;
  }
`;

const HeroTitle = styled.h1`
  font-size: clamp(30px, 4.5vw, 48px);
  font-weight: 700;
  letter-spacing: -2px;
  line-height: 1.05;
  color: var(--color-dark);
  font-family: var(--font-display);
  margin: 0 0 10px;
  position: relative;
`;

const HeroSub = styled.p`
  font-size: clamp(14px, 2vw, 17px);
  line-height: 1.55;
  color: var(--color-muted);
  font-family: var(--font-alt);
  margin: 0 auto;
  max-width: 500px;
  font-weight: 300;
  letter-spacing: -0.3px;
  position: relative;
`;

const Container = styled.div`
  padding: 12px 0 56px;

  @media (max-width: 768px) {
    padding: 8px 0 40px;
  }
`;

const Card = styled.div<{ accent?: string }>`
  background: var(--color-surface);
  border: 1px solid var(--color-gray-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  position: relative;
  box-shadow: var(--shadow-sm);

  ${(p) =>
    p.accent &&
    css`
      border-top: 3px solid ${p.accent};
    `}
`;

const CardBody = styled.div`
  padding: 28px 32px 32px;

  @media (max-width: 768px) {
    padding: 20px 16px 24px;
  }
`;

/* ── Group Selection Grid ───────────────────────────── */

const GroupGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  @media (max-width: 840px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const GroupCard = styled(motion.button)<{ accent: string }>`
  display: flex;
  flex-direction: column;
  padding: 0;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-gray-surface);
  background: var(--color-surface);
  cursor: pointer;
  text-align: left;
  font-family: var(--font-body);
  width: 100%;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: border-color var(--dur-normal) var(--ease-standard),
              box-shadow var(--dur-slow) var(--ease-standard),
              transform var(--dur-slow) var(--ease-standard);

  &:hover {
    border-color: ${(p) => `${p.accent}50`};
    box-shadow: var(--shadow-md), 0 0 0 1px ${(p) => `${p.accent}12`};
    transform: translateY(-6px);
  }

  & .gc-illustration {
    width: 100%;
    height: 120px;
    background: ${(p) => `${p.accent}06`};
    display: grid;
    place-items: center;
    padding: 18px 28px;
    border-bottom: 1px solid var(--color-gray-surface);
    transition: background var(--dur-slow) var(--ease-standard);
    position: relative;

    & svg {
      width: 100%;
      height: 100%;
      max-width: 140px;
      transition: transform var(--dur-slow) var(--ease-standard);
    }
  }

  &:hover .gc-illustration {
    background: ${(p) => `${p.accent}0C`};

    & svg {
      transform: scale(1.08);
    }
  }

  & .gc-content {
    padding: 14px 18px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  & .gc-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .gc-label {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.4px;
    color: var(--color-dark);
    line-height: 1.2;
  }

  & .gc-desc {
    font-size: 12px;
    font-weight: 300;
    color: var(--color-muted);
    line-height: 1.35;
  }

  & .gc-brand {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${(p) => p.accent};
    margin-top: 2px;
  }

  & .gc-arrow {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--color-border);
    transition: transform var(--dur-normal) var(--ease-standard), color var(--dur-normal) var(--ease-standard);
  }

  &:hover .gc-arrow {
    color: ${(p) => p.accent};
    transform: translateX(3px);
  }
`;

/* ── Wizard Option List (sub-questions) ─────────────── */

const WizOptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 680px;
`;

const WizOptionCard = styled(motion.button)<{ accent: string }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-gray-surface);
  background: var(--color-surface);
  cursor: pointer;
  text-align: left;
  font-family: var(--font-body);
  width: 100%;
  box-shadow: var(--shadow-sm);
  transition: border-color var(--dur-normal) var(--ease-standard),
              box-shadow var(--dur-slow) var(--ease-standard),
              transform var(--dur-normal) var(--ease-standard);

  &:hover {
    border-color: ${(p) => `${p.accent}40`};
    box-shadow: var(--shadow-md), 0 0 0 1px ${(p) => `${p.accent}0A`};
    transform: translateX(6px);
  }

  & .wo-emoji {
    font-size: 26px;
    width: 50px;
    height: 50px;
    display: grid;
    place-items: center;
    background: ${(p) => `${p.accent}08`};
    border-radius: var(--radius-md);
    flex-shrink: 0;
    transition: background var(--dur-normal) var(--ease-standard), transform var(--dur-normal) var(--ease-standard);
  }

  &:hover .wo-emoji {
    background: ${(p) => `${p.accent}14`};
    transform: scale(1.08);
  }

  & .wo-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .wo-label {
    font-size: 15px;
    font-weight: 600;
    color: var(--color-dark);
    letter-spacing: -0.3px;
    line-height: 1.25;
    transition: color var(--dur-normal) var(--ease-standard);
  }

  &:hover .wo-label {
    color: ${(p) => p.accent};
  }

  & .wo-desc {
    font-size: 13px;
    font-weight: 300;
    color: var(--color-muted);
    line-height: 1.35;
  }

  & .wo-arrow {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: var(--color-border);
    transition: transform var(--dur-normal) var(--ease-standard), color var(--dur-normal) var(--ease-standard);
  }

  &:hover .wo-arrow {
    color: ${(p) => p.accent};
    transform: translateX(4px);
  }

  @media (max-width: 640px) {
    padding: 14px 16px;
    gap: 12px;

    & .wo-emoji {
      width: 42px;
      height: 42px;
      font-size: 22px;
    }
  }
`;

const WizQuestion = styled.div`
  margin-bottom: 28px;

  & h2 {
    font-size: clamp(22px, 3.2vw, 30px);
    font-weight: 700;
    letter-spacing: -1.2px;
    color: var(--color-dark);
    font-family: var(--font-display);
    margin: 0 0 8px;
    line-height: 1.1;
  }

  & p {
    font-size: 15px;
    font-weight: 300;
    color: var(--color-muted);
    margin: 0;
    font-family: var(--font-alt);
    line-height: 1.55;
    max-width: 500px;
  }
`;

/* ── Configure Step ─────────────────────────────────── */

const ConfigHeader = styled.div<{ accent: string }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 28px;
  background: ${(p) => `${p.accent}06`};
  border-bottom: 1px solid var(--color-gray-surface);

  & .ch-image {
    width: 56px;
    height: 56px;
    border-radius: var(--radius-md);
    overflow: hidden;
    background: var(--color-surface);
    box-shadow: var(--shadow-sm);
    flex-shrink: 0;
    display: grid;
    place-items: center;

    & img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    & svg {
      width: 24px;
      height: 24px;
      color: ${(p) => p.accent};
    }
  }

  & .ch-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .ch-title {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.5px;
    color: var(--color-dark);
    font-family: var(--font-display);
    line-height: 1.2;
  }

  & .ch-subtitle {
    font-size: 13px;
    font-weight: 300;
    color: var(--color-muted);
    font-family: var(--font-alt);
  }

  & .ch-brand {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${(p) => p.accent};
  }

  @media (max-width: 768px) {
    padding: 18px 16px;
    gap: 12px;

    & .ch-image {
      width: 48px;
      height: 48px;
    }
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FieldLabel = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.2px;
  color: var(--color-dark);
  font-family: var(--font-body);
`;

const FieldHint = styled.span`
  font-weight: 300;
  font-size: 12px;
  color: var(--color-muted);
`;

const FieldInput = styled.input<{ accent?: string }>`
  width: 100%;
  padding: 14px 18px;
  border: 1px solid var(--color-gray-surface);
  border-radius: var(--radius-md);
  font-size: 17px;
  font-weight: 500;
  font-family: var(--font-body);
  color: var(--color-dark);
  background: var(--color-bg);
  transition: border-color var(--dur-normal) var(--ease-standard), box-shadow var(--dur-normal) var(--ease-standard);
  outline: none;

  &:hover {
    border-color: var(--color-border);
  }

  &:focus {
    border-color: ${(p) => p.accent || "var(--color-dark)"};
    box-shadow: 0 0 0 3px ${(p) => (p.accent ? `${p.accent}12` : "rgba(0,0,0,0.04)")};
  }

  &::placeholder {
    color: var(--color-border);
    font-weight: 300;
    font-size: 15px;
  }
`;

const FieldSelect = styled.select<{ accent?: string }>`
  width: 100%;
  padding: 14px 18px;
  border: 1px solid var(--color-gray-surface);
  border-radius: var(--radius-md);
  font-size: 15px;
  font-family: var(--font-body);
  color: var(--color-dark);
  background: var(--color-bg);
  transition: border-color var(--dur-normal) var(--ease-standard), box-shadow var(--dur-normal) var(--ease-standard);
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%23999' d='M4 6l4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;

  &:hover {
    border-color: var(--color-border);
  }

  &:focus {
    border-color: ${(p) => p.accent || "var(--color-dark)"};
    box-shadow: 0 0 0 3px ${(p) => (p.accent ? `${p.accent}12` : "rgba(0,0,0,0.04)")};
  }
`;

const AdvancedToggle = styled(motion.button)<{ accent: string }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  background: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted);
  font-family: var(--font-body);
  letter-spacing: -0.2px;
  width: 100%;
  justify-content: center;
  transition: border-color var(--dur-normal) var(--ease-standard), color var(--dur-normal) var(--ease-standard);

  &:hover {
    border-color: ${(p) => p.accent};
    color: ${(p) => p.accent};
  }

  & svg {
    width: 16px;
    height: 16px;
    transition: transform var(--dur-slow) var(--ease-standard);
  }
`;

const AdvancedPanel = styled(motion.div)`
  overflow: hidden;
`;

const AdvancedInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0 0;
`;

const ButtonRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 28px;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    gap: 10px;
  }
`;

const BackBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  color: var(--color-muted);
  font-family: var(--font-body);
  letter-spacing: -0.3px;
  transition: color var(--dur-normal) var(--ease-standard), background var(--dur-normal) var(--ease-standard);
  border-radius: var(--radius-sm);

  &:hover {
    color: var(--color-dark);
    background: var(--color-gray-surface);
  }

  & svg {
    width: 16px;
    height: 16px;
    transition: transform var(--dur-normal) var(--ease-standard);
  }

  &:hover svg {
    transform: translateX(-2px);
  }
`;

const CalcBtn = styled(motion.button)<{ accent: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 32px;
  border: none;
  border-radius: var(--radius-all);
  font-size: 15px;
  font-weight: 600;
  font-family: var(--font-body);
  letter-spacing: -0.4px;
  cursor: pointer;
  background: ${(p) => p.accent};
  color: #fff;
  transition: opacity var(--dur-normal) var(--ease-standard), box-shadow var(--dur-slow) var(--ease-standard);
  box-shadow: 0 2px 8px ${(p) => `${p.accent}28`};
  --glow-color: ${(p) => `${p.accent}35`};

  &:hover {
    animation: ${pulseGlow} 1.5s ease infinite;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    animation: none;
    box-shadow: none;
  }

  & svg {
    width: 18px;
    height: 18px;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

/* ── Loading Step ───────────────────────────────────── */

const LoadingWrap = styled.div<{ accent: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 80px 32px;
  text-align: center;
`;

const LoadingIcon = styled(motion.div)<{ accent: string }>`
  width: 72px;
  height: 72px;
  border-radius: 18px;
  background: ${(p) => `${p.accent}0A`};
  display: grid;
  place-items: center;
  animation: ${float} 2s ease-in-out infinite;
  box-shadow: 0 4px 24px ${(p) => `${p.accent}10`};

  & svg {
    width: 36px;
    height: 36px;
    color: ${(p) => p.accent};
  }
`;

const ProgressTrack = styled.div`
  width: 220px;
  height: 3px;
  border-radius: var(--radius-all);
  background: var(--color-gray-surface);
  overflow: hidden;
`;

const ProgressBar = styled.div<{ accent: string }>`
  height: 100%;
  border-radius: var(--radius-all);
  background: ${(p) => p.accent};
  animation: ${progressFill} 2.5s ease-out forwards;
`;

const LoadingText = styled(motion.p)`
  font-size: 15px;
  font-weight: 400;
  color: var(--color-muted);
  font-family: var(--font-alt);
  letter-spacing: -0.3px;
`;

/* ── Result Step ────────────────────────────────────── */

const ResultBanner = styled.div<{ accent: string }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 28px;
  background: ${(p) => `${p.accent}06`};
  border-bottom: 1px solid var(--color-gray-surface);

  & .rb-check {
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md);
    background: ${(p) => p.accent};
    color: #fff;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    box-shadow: 0 2px 8px ${(p) => `${p.accent}28`};

    & svg {
      width: 22px;
      height: 22px;
    }
  }

  & .rb-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .rb-title {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.6px;
    color: var(--color-dark);
    font-family: var(--font-display);
    line-height: 1.15;
  }

  & .rb-meta {
    font-size: 13px;
    font-weight: 300;
    color: var(--color-muted);
    font-family: var(--font-alt);
  }

  @media (max-width: 768px) {
    padding: 18px 16px;
  }
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  padding: 20px 28px;
  border-bottom: 1px solid var(--color-gray-surface);

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    padding: 16px;
  }
`;

const StatCard = styled(motion.div)<{ accent: string }>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  background: ${(p) => `${p.accent}05`};
  border-radius: var(--radius-md);
  border: 1px solid ${(p) => `${p.accent}10`};

  & .sl {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: ${(p) => p.accent};
    font-family: var(--font-alt);
  }

  & .sv {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.5px;
    color: var(--color-dark);
    font-family: var(--font-display);
    line-height: 1;
  }
`;

const SectionTitle = styled.h3<{ accent?: string }>`
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.3px;
  color: var(--color-dark);
  font-family: var(--font-display);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;

  & svg {
    width: 16px;
    height: 16px;
    color: ${(p) => p.accent || "var(--color-muted)"};
  }
`;

const MaterialList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const MatRow = styled(motion.div)<{ isOptional?: boolean; accent?: string }>`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  border: 1px solid ${(p) => (p.isOptional ? `${p.accent || "#3B82F6"}18` : "var(--color-gray-surface)")};
  background: ${(p) => (p.isOptional ? `${p.accent || "#3B82F6"}03` : "var(--color-bg)")};
  transition: border-color var(--dur-normal) var(--ease-standard), box-shadow var(--dur-normal) var(--ease-standard);

  &:hover {
    border-color: ${(p) => `${p.accent || "var(--color-dark)"}40`};
    box-shadow: var(--shadow-sm);
  }

  & .mr-img {
    width: 44px;
    height: 44px;
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: var(--color-gray-surface);
    flex-shrink: 0;
    display: grid;
    place-items: center;

    & img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    & svg {
      width: 20px;
      height: 20px;
      color: var(--color-border);
    }
  }

  & .mr-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  & .mr-name {
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.2px;
    color: var(--color-dark);
    line-height: 1.3;
  }

  & .mr-code {
    font-size: 11px;
    font-weight: 300;
    color: var(--color-muted);
    font-family: monospace;
  }

  & .mr-alt {
    font-size: 11px;
    font-weight: 300;
    color: var(--color-muted);
    font-style: italic;
    line-height: 1.3;
    margin-top: 2px;
  }

  & .mr-qty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
    flex-shrink: 0;
    min-width: 60px;
  }

  & .mr-num {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.5px;
    color: var(--color-dark);
    font-family: var(--font-display);
    line-height: 1;
  }

  & .mr-unit {
    font-size: 11px;
    font-weight: 300;
    color: var(--color-muted);
    text-align: center;
    line-height: 1.2;
  }

  @media (max-width: 480px) {
    gap: 10px;
    padding: 12px;

    & .mr-img { width: 36px; height: 36px; }
    & .mr-name { font-size: 13px; }
  }
`;

const OptionalBadge = styled.span<{ accent: string }>`
  display: inline-flex;
  align-items: center;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${(p) => p.accent};
  background: ${(p) => `${p.accent}12`};
  padding: 2px 8px;
  border-radius: 6px;
  margin-left: 6px;
`;

const ResultActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 20px 28px 28px;

  @media (max-width: 480px) {
    flex-direction: column;
    padding: 16px;
  }
`;

const CtaBtn = styled(motion.button)<{ accent: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 26px;
  border-radius: var(--radius-all);
  border: none;
  font-size: 14px;
  letter-spacing: -0.3px;
  font-weight: 600;
  font-family: var(--font-body);
  cursor: pointer;
  background: ${(p) => p.accent};
  color: #fff;
  box-shadow: 0 2px 8px ${(p) => `${p.accent}20`};
  transition: box-shadow var(--dur-normal) var(--ease-standard);

  &:hover {
    box-shadow: 0 4px 16px ${(p) => `${p.accent}30`};
  }

  & svg {
    width: 17px;
    height: 17px;
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const SecBtn = styled(CtaBtn)`
  background: var(--color-gray-surface);
  color: var(--color-dark);
  box-shadow: none;

  &:hover {
    box-shadow: var(--shadow-sm);
  }
`;

/* ── History ────────────────────────────────────────── */

const HistoryToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 18px;
  border: 1px solid var(--color-gray-surface);
  background: var(--color-surface);
  border-radius: var(--radius-all);
  font-size: 13px;
  font-weight: 400;
  color: var(--color-muted);
  font-family: var(--font-body);
  cursor: pointer;
  transition: border-color var(--dur-normal) var(--ease-standard), color var(--dur-normal) var(--ease-standard);
  width: 100%;
  margin-top: 24px;

  &:hover {
    border-color: var(--color-border);
    color: var(--color-dark);
  }

  & svg {
    width: 14px;
    height: 14px;
  }
`;

const HistoryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border: 1px solid var(--color-gray-surface);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: border-color var(--dur-normal) var(--ease-standard), box-shadow var(--dur-normal) var(--ease-standard);

  &:hover {
    border-color: var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  & .hi-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .hi-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-dark);
    letter-spacing: -0.3px;
  }

  & .hi-meta {
    font-size: 12px;
    font-weight: 300;
    color: var(--color-muted);
  }

  & .hi-del {
    padding: 6px;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--color-muted);
    border-radius: 8px;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(185, 28, 28, 0.08);
      color: #b91c1c;
    }

    & svg {
      width: 16px;
      height: 16px;
    }
  }
`;

const StepBadge = styled.span<{ accent: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: ${(p) => p.accent};
  font-family: var(--font-alt);
  margin-bottom: 6px;
  padding: 4px 10px 4px 8px;
  background: ${(p) => `${p.accent}08`};
  border-radius: var(--radius-sm);
  width: fit-content;

  & svg {
    width: 13px;
    height: 13px;
  }
`;

const Breadcrumbs = styled.div<{ accent: string }>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
  margin-bottom: 20px;
  font-size: 12px;
  font-weight: 400;
  font-family: var(--font-alt);
  color: var(--color-muted);

  & button {
    all: unset;
    cursor: pointer;
    color: var(--color-muted);
    transition: color var(--dur-normal) var(--ease-standard);
    border-radius: var(--radius-sm);
    padding: 2px 6px;

    &:hover {
      color: ${(p) => p.accent};
      text-decoration: underline;
    }
  }

  & .bc-sep {
    color: var(--color-border);
    font-size: 10px;
    user-select: none;
    padding: 0 2px;
  }

  & .bc-current {
    color: ${(p) => p.accent};
    font-weight: 600;
    padding: 2px 6px;
  }
`;

// ════════════════════════════════════════════════════════
// Loading Messages
// ════════════════════════════════════════════════════════

const LOADING_MESSAGES = [
  "Analisando seu projeto...",
  "Calculando quantidades...",
  "Verificando opcionais...",
  "Preparando resultado...",
];

// ════════════════════════════════════════════════════════
// Main Component
// ════════════════════════════════════════════════════════

type Step = "wizard" | "configure" | "loading" | "result" | "history";

export default function CalculatorFlow() {
  const { t, idioma } = useIdioma(CALCULADORA_ES);
  // O nome do material pode vir montado pelo motor (com número no meio) e o motor segue em português
  const tNome = (nome: string) => (idioma === "es" ? nomeDoMaterialEmEspanhol(nome) : nome);

  // ── State ──
  const [step, setStep] = useState<Step>("wizard");
  const [wizardPath, setWizardPath] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CalculatorCategory | null>(null);
  const [activeVisualGroup, setActiveVisualGroup] = useState<VisualGroup | null>(null);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [history, setHistory] = useState<CalculatorHistoryEntry[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(0);

  // ── Inputs ──
  const [area, setArea] = useState("");
  const [montanteType, setMontanteType] = useState<MontanteType>(48);
  const [placaSize, setPlacaSize] = useState<PlacaSize>(1.8);
  const [placaType1, setPlacaType1] = useState<PlacaType>("st");
  const [placaType2, setPlacaType2] = useState<PlacaType>("st");
  const [steelFrameMontante, setSteelFrameMontante] = useState<SteelFrameMontante>("90x0,80");
  const [cimenticiaEspessura, setCimenticiaEspessura] = useState<CimenticiaEspessura>(10);
  const [forroStudMontante, setForroStudMontante] = useState<MontanteType>(70);

  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  // ── scroll to top on step/wizard change ──
  useEffect(() => {
    pageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, wizardPath]);

  // ── Effects ──
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  // Autofocus area input when entering configure step
  useEffect(() => {
    if (step === "configure") {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [step]);

  // Loading message cycling
  useEffect(() => {
    if (step !== "loading") return;

    setLoadingMsg(0);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i >= LOADING_MESSAGES.length) {
        clearInterval(interval);
        return;
      }
      setLoadingMsg(i);
    }, 600);

    loadingTimerRef.current = setTimeout(() => {
      setStep("result");
    }, 2600);

    return () => {
      clearInterval(interval);
      if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
    };
  }, [step]);

  // ── Derived ──
  const accent = activeVisualGroup?.accent ?? "#D01218";
  const brand = activeVisualGroup?.brand;

  const requiredFields = useMemo(
    () => (selectedCategory ? getRequiredFields(selectedCategory) : []),
    [selectedCategory]
  );

  const hasAdvancedFields = useMemo(
    () => requiredFields.some((f) => f !== "area"),
    [requiredFields]
  );

  const canCalculate = useMemo(() => {
    const areaNum = parseFloat(area);
    return selectedCategory && !isNaN(areaNum) && areaNum > 0;
  }, [selectedCategory, area]);

  // ── Handlers ──
  const resetForm = useCallback(() => {
    setArea("");
    setShowAdvanced(false);
    setMontanteType(48);
    setPlacaSize(1.8);
    setPlacaType1("st");
    setPlacaType2("st");
    setSteelFrameMontante("90x0,80");
    setCimenticiaEspessura(10);
    setForroStudMontante(70);
  }, []);

  const handleWizardSelect = useCallback(
    (opt: WizardOption) => {
      if (opt.resolve) {
        const { category, presets } = opt.resolve;
        setSelectedCategory(category);

        // Find the visual group for accent/brand context
        for (const vg of VISUAL_GROUPS) {
          const cats = getCategoriesForVisualGroup(vg);
          if (cats.some((c) => c.id === category)) {
            setActiveVisualGroup(vg);
            break;
          }
        }

        resetForm();
        if (presets?.placaType1) setPlacaType1(presets.placaType1);
        if (presets?.placaType2) setPlacaType2(presets.placaType2);
        if (presets?.montanteType) setMontanteType(presets.montanteType);

        setStep("configure");
      } else if (opt.next) {
        setWizardPath((p) => [...p, opt.id]);
      }
    },
    [resetForm]
  );

  const handleCalculate = useCallback(() => {
    if (!selectedCategory || !canCalculate) return;
    const areaNum = parseFloat(area);

    const input: CalculatorInput = {
      category: selectedCategory,
      area: areaNum,
      montanteType,
      placaSize,
      placaType1,
      placaType2,
      steelFrameMontante,
      cimenticiaEspessura,
      forroStudMontante,
    };

    const calcResult = calculate(input);
    setResult(calcResult);
    saveToHistory(calcResult);
    setHistory(getHistory());
    setStep("loading");
  }, [selectedCategory, canCalculate, area, montanteType, placaSize, placaType1, placaType2, steelFrameMontante, cimenticiaEspessura, forroStudMontante]);

  const handleNewCalc = useCallback(() => {
    setResult(null);
    setSelectedCategory(null);
    setActiveVisualGroup(null);
    setWizardPath([]);
    resetForm();
    setStep("wizard");
  }, [resetForm]);

  const handleRequestQuote = useCallback(() => {
    openContactConversionPopup({
      buttonId: "calculadora_orcamento",
      page: "/calculadora-fast",
      section: "resultado",
      label: "Solicitar Orçamento — Calculadora",
    });
  }, []);

  // ── Render: Wizard Step ──
  const renderWizard = () => {
    const currentQ = getWizardNode(wizardPath);
    const wAccent = getWizardAccent(wizardPath);
    const isRoot = wizardPath.length === 0;
    const crumbs = getWizardBreadcrumbs(wizardPath);

    return (
      <motion.div key={`wizard-${currentQ.id}`} {...slideIn}>
        <StepBadge accent={wAccent}>
          <CalculatorIcon style={{ width: 14, height: 14 }} />
          {isRoot ? t("Calculadora de Materiais") : t("Selecione uma opção")}
        </StepBadge>

        {crumbs.length > 0 && (
          <Breadcrumbs accent={wAccent}>
            <button onClick={() => setWizardPath([])}>{t("Início")}</button>
            {crumbs.map((crumb, i) => (
              <span key={crumb.id} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <span className="bc-sep">›</span>
                {i < crumbs.length - 1 ? (
                  <button onClick={() => setWizardPath(wizardPath.slice(0, i + 1))}>
                    {t(crumb.label)}
                  </button>
                ) : (
                  <span className="bc-current">{t(crumb.label)}</span>
                )}
              </span>
            ))}
          </Breadcrumbs>
        )}

        <WizQuestion>
          <h2>{t(currentQ.question)}</h2>
          {currentQ.subtitle && <p>{t(currentQ.subtitle)}</p>}
        </WizQuestion>

        {isRoot ? (
          <GroupGrid>
            {currentQ.options.map((opt, i) => {
              const optAccent = ROOT_ACCENT[opt.id] || wAccent;
              const illustrationId = ROOT_ILLUSTRATION[opt.id];
              return (
                <GroupCard
                  key={opt.id}
                  accent={optAccent}
                  onClick={() => handleWizardSelect(opt)}
                  whileTap={{ scale: 0.97 }}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.04 * i }}
                >
                  {illustrationId && (
                    <div className="gc-illustration">
                      <GroupIllustration groupId={illustrationId} accent={optAccent} />
                    </div>
                  )}
                  <div className="gc-content">
                    <div className="gc-info">
                      <span className="gc-label">{t(opt.label)}</span>
                      {opt.description && <span className="gc-desc">{t(opt.description)}</span>}
                    </div>
                    <svg className="gc-arrow" viewBox="0 0 16 16" fill="none">
                      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </GroupCard>
              );
            })}
          </GroupGrid>
        ) : (
          <WizOptionList>
            {currentQ.options.map((opt, i) => (
              <WizOptionCard
                key={opt.id}
                accent={wAccent}
                onClick={() => handleWizardSelect(opt)}
                whileTap={{ scale: 0.98 }}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.04 * i }}
              >
                {opt.emoji && <span className="wo-emoji">{opt.emoji}</span>}
                <div className="wo-info">
                  <span className="wo-label">{t(opt.label)}</span>
                  {opt.description && <span className="wo-desc">{t(opt.description)}</span>}
                </div>
                <svg className="wo-arrow" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </WizOptionCard>
            ))}
          </WizOptionList>
        )}

        {wizardPath.length > 0 && (
          <ButtonRow>
            <BackBtn onClick={() => setWizardPath((p) => p.slice(0, -1))}>
              <ArrowLeftIcon /> {t("Voltar")}
            </BackBtn>
          </ButtonRow>
        )}

        {isRoot && history.length > 0 && (
          <HistoryToggle onClick={() => setStep("history")}>
            <ClockCounterClockwiseIcon /> {t("Ver cálculos anteriores")} ({history.length})
          </HistoryToggle>
        )}
      </motion.div>
    );
  };

  // ── Render: Configure Step ──
  const renderConfigure = () => {
    if (!selectedCategory || !activeVisualGroup) return null;
    const isLinear = selectedCategory === "forro-faixa";
    const heroImg = GROUP_HERO_IMAGES[activeVisualGroup.id];

    return (
      <motion.div key="step-configure" {...slideIn}>
        <StepBadge accent={accent}>
          <SlidersHorizontalIcon style={{ width: 14, height: 14 }} /> {t("Configure seu projeto")}
        </StepBadge>

        <Card accent={accent}>
          <ConfigHeader accent={accent}>
            <div className="ch-image">
              {heroImg ? <img src={heroImg} alt="" /> : activeVisualGroup.icon}
            </div>
            <div className="ch-info">
              <span className="ch-title">{t(getCategoryLabel(selectedCategory))}</span>
              <span className="ch-subtitle">{t("Informe a área e calcule os materiais")}</span>
              {brand && <span className="ch-brand">{brand}</span>}
            </div>
          </ConfigHeader>

          <CardBody>
            <FieldGroup>
              <FieldLabel>
                {isLinear ? t("Quantidade em metros lineares (ml)") : t("Área total do projeto (m²)")}
                <FieldHint>{isLinear ? t("Ex: 100 ml") : t("Largura × Altura da superfície")}</FieldHint>
                <FieldInput
                  ref={inputRef}
                  type="number"
                  min={1}
                  step="any"
                  placeholder={isLinear ? t("Ex: 100") : t("Ex: 50")}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  accent={accent}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && canCalculate) handleCalculate();
                  }}
                />
              </FieldLabel>

              {/* Advanced Options */}
              {hasAdvancedFields && (
                <>
                  <AdvancedToggle
                    accent={accent}
                    onClick={() => setShowAdvanced((v) => !v)}
                    whileTap={{ scale: 0.98 }}
                  >
                    <SlidersHorizontalIcon style={{ transform: showAdvanced ? "rotate(180deg)" : "none" }} />
                    {showAdvanced ? t("Ocultar configurações avançadas") : t("Personalizar materiais (avançado)")}
                  </AdvancedToggle>

                  <AnimatePresence>
                    {showAdvanced && (
                      <AdvancedPanel
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <AdvancedInner>
                          {requiredFields.includes("montanteType") && (
                            <FieldLabel>
                              {t("Tipo de montante")}
                              <FieldHint>{t("48 (padrão), 70 ou 90 — quanto maior, mais resistente")}</FieldHint>
                              <FieldSelect accent={accent} value={montanteType} onChange={(e) => setMontanteType(Number(e.target.value) as MontanteType)}>
                                <option value={48}>{t("Montante 48 (mais comum)")}</option>
                                <option value={70}>Montante 70</option>
                                <option value={90}>Montante 90</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}

                          {requiredFields.includes("placaSize") && (
                            <FieldLabel>
                              {t("Tamanho da placa")}
                              <FieldHint>{t("1,80m é o padrão para a maioria das obras")}</FieldHint>
                              <FieldSelect accent={accent} value={placaSize} onChange={(e) => setPlacaSize(Number(e.target.value) as PlacaSize)}>
                                <option value={1.8}>{t("1,80 m (padrão)")}</option>
                                <option value={2.4}>2,40 m</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}

                          {requiredFields.includes("placaType1") && (
                            <FieldLabel>
                              {t("Tipo da placa")} {requiredFields.includes("placaType2") ? t("(lado externo)") : ""}
                              <FieldHint>{t("ST: padrão · RU: áreas úmidas · RF: resistente ao fogo")}</FieldHint>
                              <FieldSelect accent={accent} value={placaType1} onChange={(e) => setPlacaType1(e.target.value as PlacaType)}>
                                <option value="st">{t("ST — Standard (padrão)")}</option>
                                <option value="ru">{t("RU — Resistente à Umidade")}</option>
                                <option value="rf">{t("RF — Resistente ao Fogo")}</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}

                          {requiredFields.includes("placaType2") && (
                            <FieldLabel>
                              {t("Tipo da placa (lado interno)")}
                              <FieldSelect accent={accent} value={placaType2} onChange={(e) => setPlacaType2(e.target.value as PlacaType)}>
                                <option value="st">{t("ST — Standard (padrão)")}</option>
                                <option value="ru">{t("RU — Resistente à Umidade")}</option>
                                <option value="rf">{t("RF — Resistente ao Fogo")}</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}

                          {requiredFields.includes("steelFrameMontante") && (
                            <FieldLabel>
                              {t("Montante Steel Frame")}
                              <FieldHint>{t("Para obras térreas o perfil 0,80 atende bem")}</FieldHint>
                              <FieldSelect accent={accent} value={steelFrameMontante} onChange={(e) => setSteelFrameMontante(e.target.value as SteelFrameMontante)}>
                                <option value="90x0,80">{t("90 × 0,80 mm (padrão)")}</option>
                                <option value="90x0,95">90 × 0,95 mm</option>
                                <option value="140x0,95">140 × 0,95 mm</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}

                          {requiredFields.includes("cimenticiaEspessura") && (
                            <FieldLabel>
                              {t("Espessura da placa cimentícia")}
                              <FieldSelect accent={accent} value={cimenticiaEspessura} onChange={(e) => setCimenticiaEspessura(Number(e.target.value) as CimenticiaEspessura)}>
                                <option value={8}>8 mm</option>
                                <option value={10}>{t("10 mm (padrão)")}</option>
                                <option value={12}>12 mm</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}

                          {requiredFields.includes("forroStudMontante") && (
                            <FieldLabel>
                              {t("Montante do forro")}
                              <FieldSelect accent={accent} value={forroStudMontante} onChange={(e) => setForroStudMontante(Number(e.target.value) as MontanteType)}>
                                <option value={48}>Montante 48</option>
                                <option value={70}>{t("Montante 70 (padrão)")}</option>
                                <option value={90}>Montante 90</option>
                              </FieldSelect>
                            </FieldLabel>
                          )}
                        </AdvancedInner>
                      </AdvancedPanel>
                    )}
                  </AnimatePresence>
                </>
              )}
            </FieldGroup>

            <ButtonRow>
              <BackBtn onClick={() => { setWizardPath((p) => p.slice(0, -1)); setStep("wizard"); }}>
                <ArrowLeftIcon /> {t("Voltar")}
              </BackBtn>
              <CalcBtn
                accent={accent}
                disabled={!canCalculate}
                onClick={handleCalculate}
                whileHover={canCalculate ? { scale: 1.03 } : undefined}
                whileTap={canCalculate ? { scale: 0.97 } : undefined}
              >
                <CalculatorIcon /> {t("Calcular materiais")}
              </CalcBtn>
            </ButtonRow>
          </CardBody>
        </Card>
      </motion.div>
    );
  };

  // ── Render: Loading Step ──
  const renderLoading = () => (
    <motion.div key="step-loading" {...slideIn}>
      <Card accent={accent}>
        <LoadingWrap accent={accent}>
          <LoadingIcon accent={accent} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>
            <CalculatorIcon weight="duotone" />
          </LoadingIcon>

          <ProgressTrack>
            <ProgressBar accent={accent} />
          </ProgressTrack>

          <AnimatePresence mode="wait">
            <LoadingText
              key={loadingMsg}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {t(LOADING_MESSAGES[loadingMsg])}
            </LoadingText>
          </AnimatePresence>
        </LoadingWrap>
      </Card>
    </motion.div>
  );

  // ── Render: Result Step ──
  const renderResult = () => {
    if (!result) return null;
    const totalItems = result.materials.length + result.optionalMaterials.length;
    const totalQty = result.materials.reduce((s, m) => s + m.quantity, 0);
    const isLinear = result.category === "forro-faixa";
    const unitLabel = isLinear ? "ml" : "m²";

    return (
      <motion.div key="step-result" {...slideIn}>
        <Card accent={accent}>
          <ResultBanner accent={accent}>
            <div className="rb-check">
              <ListChecksIcon weight="bold" />
            </div>
            <div className="rb-info">
              <span className="rb-title">{t(result.categoryLabel)}</span>
              <span className="rb-meta">
                {result.area} {unitLabel} · {totalItems} {t("itens")} · {new Date(result.timestamp).toLocaleDateString("pt-BR")}
              </span>
            </div>
          </ResultBanner>

          <StatsRow>
            <StatCard accent={accent} {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
              <span className="sl">{t("Área")}</span>
              <span className="sv">{result.area} {unitLabel}</span>
            </StatCard>
            <StatCard accent={accent} {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
              <span className="sl">{t("Itens")}</span>
              <span className="sv">{totalItems}</span>
            </StatCard>
            <StatCard accent={accent} {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.3 }}>
              <span className="sl">{t("Peças")}</span>
              <span className="sv">{totalQty.toLocaleString("pt-BR")}</span>
            </StatCard>
          </StatsRow>

<ContextualCta kind="calculator" slot="result-summary" />
          {/* Main Materials */}
          <CardBody>
            <SectionTitle accent={accent} style={{ marginBottom: 12 }}>
              <PackageIcon weight="fill" /> {t("Materiais necessários")}
            </SectionTitle>

            <MaterialList>
              {result.materials.map((mat, i) => {
                const img = getProductImage(mat.code);
                return (
                  <MatRow
                    key={`${mat.code}-${i}`}
                    accent={accent}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: 0.03 * i }}
                  >
                    <div className="mr-img">
                      {img ? (
                        <img src={img} alt={tNome(mat.name)} loading="lazy" />
                      ) : (
                        <CubeIcon />
                      )}
                    </div>
                    <div className="mr-info">
                      <span className="mr-name">{tNome(mat.name)}</span>
                      <span className="mr-code">{mat.code}</span>
                      {mat.alternatives && <span className="mr-alt">{t(mat.alternatives)}</span>}
                    </div>
                    <div className="mr-qty">
                      <span className="mr-num">{mat.quantity}</span>
                      <span className="mr-unit">{t(mat.unit)}</span>
                    </div>
                  </MatRow>
                );
              })}
            </MaterialList>

            {/* Optional Materials */}
            {result.optionalMaterials.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <SectionTitle accent={accent} style={{ marginBottom: 12 }}>
                  <CubeIcon weight="fill" /> {t("Opcionais recomendados")}
                  <OptionalBadge accent={accent}>{t("Opcional")}</OptionalBadge>
                </SectionTitle>

                <MaterialList>
                  {result.optionalMaterials.map((mat, i) => {
                    const img = getProductImage(mat.code);
                    return (
                      <MatRow
                        key={`opt-${mat.code}-${i}`}
                        isOptional
                        accent={accent}
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.03 * i }}
                      >
                        <div className="mr-img">
                          {img ? (
                            <img src={img} alt={tNome(mat.name)} loading="lazy" />
                          ) : (
                            <CubeIcon />
                          )}
                        </div>
                        <div className="mr-info">
                          <span className="mr-name">{tNome(mat.name)}</span>
                          {mat.alternatives && <span className="mr-alt">{t(mat.alternatives)}</span>}
                        </div>
                        <div className="mr-qty">
                          <span className="mr-num">{mat.quantity}</span>
                          <span className="mr-unit">{t(mat.unit)}</span>
                        </div>
                      </MatRow>
                    );
                  })}
                </MaterialList>
              </div>
            )}
          </CardBody>

          <ResultActions>
            <CtaBtn accent={accent} onClick={handleRequestQuote} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <ChatTeardropDotsIcon weight="fill" /> {t("Solicitar orçamento")}
            </CtaBtn>
            <SecBtn accent="var(--color-gray-surface)" onClick={() => setStep("configure")} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <SlidersHorizontalIcon /> {t("Ajustar cálculo")}
            </SecBtn>
            <SecBtn accent="var(--color-gray-surface)" onClick={handleNewCalc} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <CalculatorIcon /> {t("Novo cálculo")}
            </SecBtn>
          </ResultActions>
        </Card>
      </motion.div>
    );
  };

  // ── Render: History Step ──
  const renderHistory = () => (
    <motion.div key="step-history" {...slideIn}>
      <StepBadge accent={accent}>
        <ClockCounterClockwiseIcon style={{ width: 14, height: 14 }} /> {t("Cálculos anteriores")}
      </StepBadge>

      <Card>
        <CardBody>
          {history.length === 0 ? (
            <p style={{ fontSize: 14, color: "var(--color-muted)", textAlign: "center", padding: "40px 0" }}>
              {t("Nenhum cálculo salvo ainda.")}
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {history.map((entry) => (
                <HistoryItem key={entry.id} onClick={() => {
                  setResult(entry.result);
                  // Try to restore visual group context
                  for (const vg of VISUAL_GROUPS) {
                    const cats = getCategoriesForVisualGroup(vg);
                    if (cats.some((c) => c.id === entry.result.category)) {
                      setActiveVisualGroup(vg);
                      break;
                    }
                  }
                  setStep("result");
                }}>
                  <div className="hi-info">
                    <span className="hi-name">{t(entry.result.categoryLabel)}</span>
                    <span className="hi-meta">
                      {entry.result.area} {entry.result.category === "forro-faixa" ? "ml" : "m²"} · {new Date(entry.createdAt).toLocaleDateString("pt-BR")} {t("às")}{" "}
                      {new Date(entry.createdAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <button
                    className="hi-del"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromHistory(entry.id);
                      setHistory(getHistory());
                    }}
                    aria-label={t("Excluir cálculo")}
                  >
                    <TrashIcon />
                  </button>
                </HistoryItem>
              ))}
            </div>
          )}

          <ButtonRow>
            <BackBtn onClick={() => { setWizardPath([]); setStep("wizard"); }}>
              <ArrowLeftIcon /> {t("Voltar")}
            </BackBtn>
            {history.length > 0 && (
              <BackBtn onClick={() => { clearHistory(); setHistory([]); }} style={{ color: "#b91c1c" }}>
                <TrashIcon /> {t("Limpar histórico")}
              </BackBtn>
            )}
          </ButtonRow>
        </CardBody>
      </Card>
    </motion.div>
  );

  // ── Hero content ──
  const heroContent = useMemo(() => {
    if (step === "configure" && selectedCategory) {
      return {
        title: t("Configure seu Projeto"),
        sub: t("Informe os dados e calcule a quantidade exata de materiais."),
      };
    }
    if (step === "loading") {
      return {
        title: t("Calculando..."),
        sub: t("Estamos preparando a lista de materiais para você."),
      };
    }
    if (step === "result") {
      return {
        title: t("Resultado Pronto!"),
        sub: t("Confira a lista completa de materiais para sua obra."),
      };
    }
    if (step === "history") {
      return {
        title: t("Seus Cálculos"),
        sub: t("Consulte ou refaça cálculos anteriores rapidamente."),
      };
    }
    if (wizardPath.length > 0) {
      const crumbs = getWizardBreadcrumbs(wizardPath);
      const lastLabel = crumbs[crumbs.length - 1]?.label || "";
      return {
        title: t(lastLabel),
        sub: t("Responda as perguntas para encontrar os materiais ideais."),
      };
    }
    return {
      title: t("Calculadora de Materiais"),
      sub: t("Descubra a quantidade exata de materiais para sua obra em segundos."),
    };
  }, [step, selectedCategory, wizardPath, t]);

  // ── Main Render ──
  return (
    <Page ref={pageRef}>
      <HeroArea accent={accent}>
        <AnimatePresence mode="wait">
          <motion.div
            key={heroContent.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
          >
            <HeroTitle>{heroContent.title}</HeroTitle>
            <HeroSub>{heroContent.sub}</HeroSub>
          </motion.div>
        </AnimatePresence>
      </HeroArea>

      <Container>
        <AnimatePresence mode="wait">
          {step === "wizard" && renderWizard()}
          {step === "configure" && renderConfigure()}
          {step === "loading" && renderLoading()}
          {step === "result" && renderResult()}
          {step === "history" && renderHistory()}
        </AnimatePresence>
      </Container>
    </Page>
  );
}
