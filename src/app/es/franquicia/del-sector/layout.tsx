import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/franquicia/del-sector",
  idioma: "es",
  title: "Franquicia de drywall y steel frame para quien es del sector",
  description: "Franquicia Fast para quien ya trabaja en construcción en seco: convierte tu experiencia en un negocio propio, con marca, proveedores, capacitación y 12 meses sin regalías ni fondo de publicidad.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
