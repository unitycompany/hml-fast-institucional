import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/drywall/perfiles",
  idioma: "es",
  title: "Perfiles para drywall: montante, guía y F530",
  description: "Perfiles para drywall: montante y guía para pared, perfil F530 (canaleta) y tensor para cielorraso, en acero galvanizado. Estructura de drywall en Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
