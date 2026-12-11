import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// Biblioteca con contenido desde el 11/12/2026: indexada y en el sitemap.
export const metadata = {
  ...metadataDaPagina({
    pathname: "/es/biblioteca",
    idioma: "es",
    title: "Biblioteca Fast",
    description: "Biblioteca Fast: guías por tema, normas técnicas del drywall, referencias del sector y preguntas técnicas sobre construcción en seco.",
  }),
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
