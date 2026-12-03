import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/tiendas",
  idioma: "es",
  title: "Tiendas Fast en todo Brasil",
  description: "Encuentra la tienda Fast más cercana entre más de 45 unidades en Brasil: direcciones, horarios y contactos para comprar materiales de construcción en seco.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
