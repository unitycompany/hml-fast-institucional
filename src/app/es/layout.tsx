import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es",
  idioma: "es",
  title: "Drywall, Steel Frame y Acústica",
  description: "Fast Sistemas Construtivos, la mayor red de construcción en seco de Brasil: drywall, steel frame, acústica y cielorrasos en más de 45 tiendas.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
