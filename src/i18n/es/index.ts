import { LAYOUT_ES } from "./layout";
import { SECOES_ES } from "./secoes";
import { MENU_ES } from "./menu";

export type Dicionario = Record<string, string>;

// Textos usados em todas as páginas. O que é de uma área só fica no dicionário dela, passado ao useIdioma.
export const ES: Dicionario = { ...SECOES_ES, ...LAYOUT_ES, ...MENU_ES };
