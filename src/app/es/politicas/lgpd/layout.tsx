import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/politicas/lgpd",
  idioma: "es",
  title: "Central LGPD",
  description: "Central LGPD: derechos del titular, canales de atención e información sobre el tratamiento de datos personales por parte de Fast.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
