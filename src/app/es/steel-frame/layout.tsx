import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/steel-frame",
  idioma: "es",
  title: "Steel frame: perfiles, placas y sistemas",
  description: "Steel frame y light steel frame en Fast: perfiles de acero galvanizado, placas, membrana y basecoat para casas, ampliaciones y fachadas en construcción en seco.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
