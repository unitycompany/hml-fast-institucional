import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/fast-sistemas-construtivos",
  idioma: "pt",
  title: "Fast Sistemas Construtivos: loja de materiais de construção",
  description: "Conheça a loja de materiais do Grupo Fast e encontre produtos para obras em Drywall, Steel Frame e acústica.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
