import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// En preparación: noindex hasta que entre el contenido (después quitar `robots` e incluir en el sitemap).
export const metadata = {
  ...metadataDaPagina({
    pathname: "/es/biblioteca",
    idioma: "es",
    title: "Biblioteca Fast",
    description: "Biblioteca Fast: materiales técnicos sobre construcción en seco, drywall y steel frame.",
  }),
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
