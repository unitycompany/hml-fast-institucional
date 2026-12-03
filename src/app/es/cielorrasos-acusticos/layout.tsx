import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/cielorrasos-acusticos",
  idioma: "es",
  title: "Cielorraso acústico: mineral, lana de vidrio y drywall",
  description: "Cielorraso acústico: mineral, de lana de vidrio y de drywall para reducir el eco en oficinas, tiendas y casas. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
