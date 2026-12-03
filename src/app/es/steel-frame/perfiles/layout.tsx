import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/steel-frame/perfiles",
  idioma: "es",
  title: "Perfil steel frame: montante y guía",
  description: "Perfiles para steel frame de acero galvanizado: montante, guía, perfil estructural y tornillos para la estructura de tu construcción. Compra en Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
