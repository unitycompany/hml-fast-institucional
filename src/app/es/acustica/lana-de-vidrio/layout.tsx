import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/acustica/lana-de-vidrio",
  idioma: "es",
  title: "Lana de vidrio: aislamiento termoacústico",
  description: "Lana de vidrio para aislamiento acústico y térmico de paredes de drywall, cielorrasos y cubiertas. Compara lana de vidrio y lana de roca y compra en Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
