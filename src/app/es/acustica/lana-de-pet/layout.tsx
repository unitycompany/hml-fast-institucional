import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/acustica/lana-de-pet",
  idioma: "es",
  title: "Lana de PET: aislamiento acústico",
  description: "Lana de PET: aislamiento acústico y térmico hecho de botellas recicladas, para paredes de drywall, cielorrasos y steel frame. Compra en Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
