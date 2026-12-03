import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/politicas/seguridad",
  idioma: "es",
  title: "Política de Seguridad",
  description: "Conoce las prácticas y medidas de seguridad adoptadas para proteger la información y reducir riesgos en el uso del sitio.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
