import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (os mesmos dados que estavam no head.tsx, que o App Router ignora)
export const metadata = metadataDaPagina({
  pathname: "/politicas/termos",
  title: "Termos de Uso",
  description: "Condições de uso do site institucional da Fast Sistemas Construtivos: responsabilidades, limitações e diretrizes.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
