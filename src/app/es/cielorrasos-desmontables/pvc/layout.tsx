import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-desmontables/pvc",
  idioma: "es",
  title: "Cielorraso de PVC desmontable",
  description: "Cielorraso de PVC desmontable y placa de yeso con película de PVC: resistentes a la humedad y fáciles de limpiar para cocina, baño y lavadero.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
