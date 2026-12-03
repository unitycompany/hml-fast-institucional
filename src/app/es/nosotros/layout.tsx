import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/nosotros",
  idioma: "es",
  title: "Quiénes somos: construcción en seco",
  description: "Conoce Fast Sistemas Construtivos, la mayor red de construcción en seco de Brasil, con más de 45 tiendas: nuestra historia, misión y valores.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
