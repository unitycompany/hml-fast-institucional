import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/mayorista",
  idioma: "es",
  title: "Venta mayorista de construcción en seco",
  description: "Venta mayorista Fast: compras en gran volumen de drywall, steel frame, acústica y cielorrasos, con condiciones para constructoras y revendedores.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
