"use client";

import { useIdioma } from "@/i18n/useIdioma";

// Página em construção. Ao ganhar conteúdo: todo texto via t() + dicionário es.ts da área (ver CLAUDE.md).
const ES = {
  "Esquadrias de PVC": "Aberturas de PVC",
  "Conteúdo em construção.": "Contenido en construcción.",
};

export default function EsquadriasPvcPage() {
  const { t } = useIdioma(ES);
  return (
    <section className="fast-placeholder">
      <h1>{t("Esquadrias de PVC")}</h1>
      <p>{t("Conteúdo em construção.")}</p>
    </section>
  );
}
