import type { ComponentType } from "react";

/* Conteúdo das páginas das empresas do Grupo Fast (Fast Sistemas, Max Steel, Fast Homes & Build).
   Todo texto fica em português e passa por t() no componente; a tradução fica no es.ts da página.
   Regra: só dado já publicado pela Fast (site institucional e sites das empresas). */

export type Icone = ComponentType<{ "aria-hidden"?: boolean | "true" | "false"; weight?: "fill" | "regular" }>;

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
      itens: { icon: Icone; titulo: string; texto: string; href?: string; linkLabel?: string }[];
    }
  /** Faixa grafite com etapas numeradas */
  | {
      tipo: "etapas";
      id?: string;
      rotulo: string;
      titulo: string;
      intro?: string;
      itens: { icon: Icone; titulo: string; texto: string }[];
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
