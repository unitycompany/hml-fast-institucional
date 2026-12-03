import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-acusticos/lana-de-vidrio",
  idioma: "es",
  title: "Cielorraso de lana de vidrio",
  description: "Cielorraso de lana de vidrio modular: termoacústico, liviano y desmontable, con alta absorción sonora para oficinas, tiendas y galpones. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
