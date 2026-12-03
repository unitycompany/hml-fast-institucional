import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/franquicia",
  idioma: "es",
  title: "Franquicia Fast: sé franquiciado",
  description: "Sé franquiciado de Fast, la mayor red de construcción en seco de Brasil: conoce el modelo de franquicia y elige tu perfil.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
