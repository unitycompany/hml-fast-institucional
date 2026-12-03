import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-acusticos/drywall",
  idioma: "es",
  title: "Cielorraso de drywall acústico",
  description: "Cielorraso de drywall acústico: techos bajados, gargantas e iluminación empotrada, con lana aislante para confort térmico y acústico. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
