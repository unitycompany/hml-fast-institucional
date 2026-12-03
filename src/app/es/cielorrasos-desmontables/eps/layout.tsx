import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-desmontables/eps",
  idioma: "es",
  title: "Cielorraso de EPS desmontable",
  description: "Cielorraso de EPS (poliestireno expandido) desmontable: liviano, con aislamiento térmico e instalación fácil para comercios, oficinas y casas. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
