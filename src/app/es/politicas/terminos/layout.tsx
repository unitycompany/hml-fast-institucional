import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/politicas/terminos",
  idioma: "es",
  title: "Términos de Uso",
  description: "Condiciones de uso del sitio institucional de Fast Sistemas Construtivos: responsabilidades, limitaciones y directrices.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
