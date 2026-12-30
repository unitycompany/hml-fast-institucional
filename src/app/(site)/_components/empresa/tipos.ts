import type { ComponentType } from "react";

/* Conteúdo das páginas das empresas do Grupo Fast (Fast Sistemas, Max Steel, Fast Homes & Build).
   Todo texto fica em português e passa por t() no componente; a tradução fica no es.ts da página.
   Regra: só dado já publicado pela Fast (site institucional e sites das empresas). */

export type Icone = ComponentType<{ "aria-hidden"?: boolean | "true" | "false"; weight?: "fill" | "regular" }>;

/** Logo oficial de empresa (arquivo em /public). Quando existe, aparece no lugar do ícone e do nome. */
export type Logo = { src: string; largura: number; altura: number };

/* Logos oficiais já presentes no projeto. EcoFrame e LogExpress ainda não têm arquivo. */
export const LOGOS = {
  fast: { src: "/logo-fast-sistemas-construtivos-2026.webp", largura: 460, altura: 120 },
  maxSteel: { src: "/ecosystem/logo-maxsteel.webp", largura: 896, altura: 293 },
  steelConecta: { src: "/ecosystem/logo-steelconecta-black.webp", largura: 120, altura: 70 },
  fastHomes: { src: "/ecosystem/logo-fasthomes.webp", largura: 120, altura: 64 },
  fastObras: { src: "/ecosystem/logo-fastobras.webp", largura: 120, altura: 65 },
  saintGobain: { src: "/brands/saint-gobain.webp", largura: 738, altura: 313 },
} satisfies Record<string, Logo>;

export type Imagem = { src: string; alt: string; /** "contain" para foto de produto em fundo neutro */ ajuste?: "cover" | "contain" };

export type Acao = {
  label: string;
  href: string;
  /** id do cta_click: <área>_<elemento> */
  id: string;
  variante?: "solid" | "outline";
};

export type Secao =
  /** Cards com foto (ou só texto) e link opcional */
  | {
      tipo: "cards";
      id?: string;
      rotulo: string;
      titulo: string;
      intro?: string;
      colunas?: 2 | 3 | 4;
      itens: { titulo: string; texto: string; imagem?: Imagem; href?: string; linkLabel?: string; dados?: string[] }[];
      rodape?: Acao;
      /** Lista curta de links abaixo dos cards (ex.: outras categorias) */
      links?: { label: string; href: string }[];
    }
  /** Grade de itens com ícone */
  | {
      tipo: "icones";
      id?: string;
      rotulo: string;
      titulo: string;
      intro?: string;
      itens: {
        icon: Icone;
        logo?: Logo;
        /** Bandeira no lugar do ícone (ex.: loja no Paraguai) */
        bandeira?: "paraguai";
        /** Cor do ícone quando o tema pede uma cor própria (ex.: dourado na Fidelidade); sem ela, segue a paleta do site */
        cor?: string;
        titulo: string;
        texto: string;
        href?: string;
        linkLabel?: string;
      }[];
    }
  /** Faixa grafite com etapas numeradas */
  | {
      tipo: "etapas";
      /** Faixa cinza-clara com cards brancos, no lugar da grafite */
      clara?: boolean;
      id?: string;
      /** Sem a numeração 01, 02… (quando os itens não são uma sequência, ex.: empresas) */
      semNumeros?: boolean;
      rotulo: string;
      titulo: string;
      intro?: string;
      /** imagem: foto no topo do card, com o ícone numa etiqueta sobre ela (só na versão clara) */
      itens: { icon: Icone; logo?: Logo; titulo: string; texto: string; imagem?: Imagem }[];
    }
  /** Texto + imagem lado a lado, com lista e botão opcionais */
  | {
      tipo: "destaque";
      id?: string;
      rotulo: string;
      titulo: string;
      texto: string;
      lista?: string[];
      imagem: Imagem;
      acao?: Acao;
      invertido?: boolean;
    };

export type ConteudoEmpresa = {
  /** Prefixo do rastreamento (cta_local = <area>_<seção>) */
  area: string;
  marca: string;
  logo: { src: string; largura: number; altura: number };
  rotulo: string;
  titulo: string;
  lead: string;
  garantias: string[];
  imagem: Imagem;
  selo?: { titulo: string; texto: string };
  acoes: Acao[];
  numeros: { valor: string; rotulo: string }[];
  /** Fonte dos números, quando vêm do site de outra empresa do grupo */
  numerosFonte?: string;
  secoes: Secao[];
  cta: { titulo: string; texto: string; acoes: Acao[] };
  /** Rota das perguntas frequentes (app/_seo/perguntasFrequentes.ts) */
  faq: string;
  /** Mostra a assinatura "Uma empresa do Grupo Fast" no fim */
  assinatura: boolean;
};
