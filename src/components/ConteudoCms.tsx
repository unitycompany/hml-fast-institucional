"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { montarConteudo, type CmsPagina, type Conteudo } from "@/content/editavel";
import { idiomaDoCaminho } from "@/i18n/idioma";
import type { BlogPost } from "@/app/(site)/blog/_data/posts";

/** Conteúdo do CMS lido na publicação (no layout raiz) e os artigos do blog do CMS. */
const Ctx = createContext<{ cms: CmsPagina | null; artigos: BlogPost[]; urlArtigos: string }>({ cms: null, artigos: [], urlArtigos: "" });

export function ConteudoProvider({ cms, artigos, urlArtigos, children }: {
  cms: CmsPagina | null; artigos: BlogPost[]; urlArtigos: string; children: ReactNode;
}) {
  const valor = useMemo(() => ({ cms, artigos, urlArtigos }), [cms, artigos, urlArtigos]);
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

/** Conteúdo editável no idioma da página, já junto com o código. */
export function useConteudo(): Conteudo {
  const { cms } = useContext(Ctx);
  const idioma = idiomaDoCaminho(usePathname());
  return useMemo(() => montarConteudo(cms, idioma), [cms, idioma]);
}

/** Endereço da lista de artigos no CMS ("" sem CMS configurado). */
export function useUrlDosArtigosDoCms(): string {
  return useContext(Ctx).urlArtigos;
}

/** Artigos publicados no CMS, no formato do blog do site. */
export function useArtigosDoCms(): BlogPost[] {
  return useContext(Ctx).artigos;
}
