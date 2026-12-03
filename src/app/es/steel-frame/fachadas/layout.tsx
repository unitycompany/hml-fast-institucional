import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/steel-frame/fachadas",
  idioma: "es",
  title: "Fachada en steel frame con Glasroc X",
  description: "Fachada en steel frame: perfiles galvanizados, placa Glasroc X y basecoat para fachadas, parapetos y revestimiento externo. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
