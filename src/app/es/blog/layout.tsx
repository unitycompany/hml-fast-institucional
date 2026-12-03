import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/blog",
  idioma: "es",
  title: "Blog: drywall, steel frame y acústica",
  description: "Artículos y consejos sobre drywall, steel frame, acústica, cielorrasos y pisos vinílicos para planificar y ejecutar tu obra. Blog de Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
