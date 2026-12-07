import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/franquicia/fast-tienda",
  idioma: "es",
  title: "Franquicia Fast Tienda | Materiales para construcción en seco",
  description: "Conoce la franquicia de tienda de materiales para drywall, steel frame y soluciones acústicas. Elige tu perfil y descubre cómo abrir una unidad Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
