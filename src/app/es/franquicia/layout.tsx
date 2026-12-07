import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/franquicia",
  idioma: "es",
  title: "Franquicia Fast: sé franquiciado",
  description: "Conoce los dos modelos de franquicia del Grupo Fast: tienda de materiales de construcción con Fast Tienda o prestación de servicios con Steel Conecta.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
