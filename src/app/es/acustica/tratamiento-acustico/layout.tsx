import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/acustica/tratamiento-acustico",
  idioma: "es",
  title: "Tratamiento acústico para ambientes",
  description: "Tratamiento acústico: soluciones que eliminan el eco y el ruido para ambientes silenciosos y confortables en casas, oficinas y salas comerciales.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
