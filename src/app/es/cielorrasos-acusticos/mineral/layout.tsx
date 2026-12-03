import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-acusticos/mineral",
  idioma: "es",
  title: "Cielorraso mineral acústico",
  description: "Cielorraso mineral modular (625x625 y 1250x625) con perfil T, tensor y presilla: absorción sonora y cielorraso desmontable para oficinas. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
