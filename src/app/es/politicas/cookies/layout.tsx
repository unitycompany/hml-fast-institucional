import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/politicas/cookies",
  idioma: "es",
  title: "Política de Cookies",
  description: "Conoce cómo utilizamos cookies y tecnologías similares, cómo puedes gestionar tus preferencias y qué finalidades se aplican.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
