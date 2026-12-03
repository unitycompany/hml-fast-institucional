import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/steel-frame/sistemas",
  idioma: "es",
  title: "Sistemas steel frame: Glasroc X y basecoat",
  description: "Sistema steel frame completo: placa Glasroc X, membrana hidrófuga Tyvek, basecoat, malla y primer para cerramiento externo. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
