import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/max-steel",
  idioma: "pt",
  title: "Max Steel: perfis de aço para construção a seco",
  description: "Conheça a Max Steel, indústria do Grupo Fast que fabrica perfis metálicos para Drywall e Steel Frame.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
