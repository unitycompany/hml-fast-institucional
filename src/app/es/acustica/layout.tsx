import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/acustica",
  idioma: "es",
  title: "Aislamiento acústico y térmico",
  description: "Aislamiento acústico y térmico en Fast: lana de vidrio, lana de roca, lana de PET, cielorrasos acústicos y tratamiento acústico para paredes y techos.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
