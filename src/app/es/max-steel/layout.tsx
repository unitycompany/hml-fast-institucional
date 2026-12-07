import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/max-steel",
  idioma: "es",
  title: "Max Steel: perfiles de acero para construcción en seco",
  description: "Conoce Max Steel, la industria del Grupo Fast que fabrica perfiles metálicos para Drywall y Steel Frame.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
