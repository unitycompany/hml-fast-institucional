"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { montarConteudo, type CmsPagina, type Conteudo } from "@/content/editavel";
import { montarFormulario, type ChaveFormulario } from "@/content/formularios";
import { idiomaDoCaminho } from "@/i18n/idioma";
import type { BlogPost } from "@/app/(site)/blog/_data/posts";

/** Conteúdo do CMS lido na publicação (no layout raiz) e os artigos do blog do CMS. */
const Ctx = createContext<{ cms: CmsPagina | null; artigos: BlogPost[]; urlArtigos: string; urlFormularios: string }>({ cms: null, artigos: [], urlArtigos: "", urlFormularios: "" });

export function ConteudoProvider({ cms, artigos, urlArtigos, urlFormularios, children }: {
  cms: CmsPagina | null; artigos: BlogPost[]; urlArtigos: string; urlFormularios: string; children: ReactNode;
}) {
  const valor = useMemo(() => ({ cms, artigos, urlArtigos, urlFormularios }), [cms, artigos, urlArtigos, urlFormularios]);
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

/** Conteúdo editável no idioma da página, já junto com o código. */
export function useConteudo(): Conteudo {
  const { cms } = useContext(Ctx);
  const idioma = idiomaDoCaminho(usePathname());
  return useMemo(() => montarConteudo(cms, idioma), [cms, idioma]);
}

/** Um formulário no idioma da página, com o endereço de entrega no CMS ("" sem CMS). `t`: o do useIdioma da página. */
export function useFormulario(chave: ChaveFormulario, t: (pt: string) => string) {
  const { cms, urlFormularios } = useContext(Ctx);
  const idioma = idiomaDoCaminho(usePathname());
  return useMemo(() => ({
    ...montarFormulario(cms, chave, idioma, t), urlCms: urlFormularios && `${urlFormularios}/${chave}`,
  }), [cms, urlFormularios, chave, idioma, t]);
}

/** Endereço da lista de artigos no CMS ("" sem CMS configurado). */
export function useUrlDosArtigosDoCms(): string {
  return useContext(Ctx).urlArtigos;
}

/** Artigos publicados no CMS, no formato do blog do site. */
export function useArtigosDoCms(): BlogPost[] {
  return useContext(Ctx).artigos;
}
