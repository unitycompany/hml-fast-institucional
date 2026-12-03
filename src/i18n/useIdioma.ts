"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { idiomaDoCaminho, localizar, type Idioma } from "./idioma";
import { ES, type Dicionario } from "./es";

export type Traducao = {
  idioma: Idioma;
  // A chave é a própria frase em português: em /pt devolve o texto intacto, então a página não muda em nada.
  t: (pt: string) => string;
  rota: (href: string) => string;
};

// `extra` é o dicionário da própria área (calculadora, lojas...), para não pesar nas outras páginas.
export function useIdioma(extra?: Dicionario): Traducao {
  const idioma = idiomaDoCaminho(usePathname());
  return useMemo(() => {
    if (idioma === "pt") return { idioma, t: (pt: string) => pt, rota: (href: string) => href };
    return {
      idioma,
      t: (pt: string) => extra?.[pt] ?? ES[pt] ?? pt,
      rota: localizar,
    };
  }, [idioma, extra]);
}
