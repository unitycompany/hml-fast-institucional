import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/pisos-vinilicos",
  idioma: "es",
  title: "Piso vinílico",
  description: "Piso vinílico en Fast: practicidad, confort e instalación rápida para casas y comercios. Conoce las opciones de piso vinílico en las tiendas Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
