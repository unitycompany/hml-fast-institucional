import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/fast-sistemas-construtivos",
  idioma: "es",
  title: "Fast Sistemas Construtivos: tienda de materiales de construcción",
  description: "Conoce la tienda de materiales del Grupo Fast y encuentra productos para obras en Drywall, Steel Frame y acústica.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
