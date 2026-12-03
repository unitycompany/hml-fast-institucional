import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-desmontables",
  idioma: "es",
  title: "Cielorraso desmontable: PVC y EPS",
  description: "Cielorraso desmontable y modular de PVC y EPS: livianos, fáciles de instalar y con acceso rápido a las instalaciones. Compra en Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
