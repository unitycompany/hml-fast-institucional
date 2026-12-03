import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/drywall/paredes",
  idioma: "es",
  title: "Pared de drywall: placas ST, RU y RF",
  description: "Pared de drywall con placas de yeso Standard, RU (verde) y RF, estructura de perfiles y lana aislante para divisorias con aislamiento acústico.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
