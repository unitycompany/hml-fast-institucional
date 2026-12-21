"use client";

import { useIdioma } from "@/i18n/useIdioma";

// Página em construção. Ao ganhar conteúdo: todo texto via t() + dicionário es.ts da área (ver CLAUDE.md).
const ES = {
  "Pisos Vinílicos": "Pisos vinílicos",
  "Conteúdo em construção.": "Contenido en construcción.",
};

export default function PisosVinilicosPage() {
  const { t } = useIdioma(ES);
  return (
    <section className="fast-placeholder">
      <h1>{t("Pisos Vinílicos")}</h1>
      <p>{t("Conteúdo em construção.")}</p>
    </section>
  );
}
