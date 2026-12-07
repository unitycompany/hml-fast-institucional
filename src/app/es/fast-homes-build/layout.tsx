import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/fast-homes-build",
  idioma: "es",
  title: "Fast Homes & Build: proyectos y obras en Steel Frame",
  description: "Conoce el trabajo del Grupo Fast en proyectos y obras de casas, chalés y espacios corporativos.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
