import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/franquicia/empresario",
  idioma: "es",
  title: "Franquicia de construcción en seco para empresarios",
  description: "Franquicia Fast para quien ya opera un negocio: inversión de R$ 300.000 detallada línea por línea, 12 meses sin regalías ni fondo de publicidad y la mayor red de construcción en seco de Brasil.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
