import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/acustica/lana-de-roca",
  idioma: "es",
  title: "Lana de roca: aislamiento acústico",
  description: "Lana de roca para aislamiento acústico y térmico de alto desempeño, incombustible, para paredes de drywall, steel frame y cielorrasos. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
