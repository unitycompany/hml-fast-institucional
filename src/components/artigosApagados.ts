"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { useUrlDosArtigosDoCms } from "./ConteudoCms";

/* Artigo excluído ou despublicado no CMS some do site na hora.

   O site é estático: a página do artigo só deixa de existir na próxima publicação (uns 10 min). Até lá, o
   navegador pergunta ao CMS quais artigos estão publicados e as telas escondem os outros. Se o CMS não
   responder, ou responder uma lista vazia, nada é escondido: o site continua como foi publicado. */

const VALIDADE_MS = 60_000;
const TEMPO_LIMITE_MS = 8_000;

let publicados: Set<string> | null = null;
let lidoEm = 0;
let lendo = false;
const ouvintes = new Set<() => void>();

async function ler(url: string) {
  if (lendo || Date.now() - lidoEm < VALIDADE_MS) return;
  lendo = true;
  try {
    const slugs = new Set<string>();
    for (let inicio = 0; ; inicio += 50) {
      const resposta = await fetch(`${url}?limit=50&offset=${inicio}`, { cache: "no-store", signal: AbortSignal.timeout(TEMPO_LIMITE_MS) });
      if (!resposta.ok) return;
      const pagina = (await resposta.json()) as { slug: string }[];
      pagina.forEach((artigo) => slugs.add(artigo.slug));
      if (pagina.length < 50) break;
    }
    if (!slugs.size) return;
    publicados = slugs;
    ouvintes.forEach((avisar) => avisar());
  } catch {
    // sem resposta do CMS: fica o que foi publicado
  } finally {
    lendo = false;
    lidoEm = Date.now();
  }
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  return () => { ouvintes.delete(avisar); };
}

/** Diz se um artigo saiu do CMS depois desta publicação. `ativo: false` adia a pergunta ao CMS. */
export function useArtigoApagado(ativo = true) {
  const url = useUrlDosArtigosDoCms();
  const lista = useSyncExternalStore(assinar, () => publicados, () => null);
  useEffect(() => { if (ativo && url) void ler(url); }, [ativo, url]);
  return useCallback((slug: string) => lista !== null && !lista.has(slug), [lista]);
}
