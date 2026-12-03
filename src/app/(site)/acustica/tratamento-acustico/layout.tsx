import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/acustica/tratamento-acustico",
  title: "Tratamento Acústico para Ambientes",
  description: "Tratamento acústico: soluções que eliminam eco e ruído para ambientes silenciosos e confortáveis em casas, escritórios e salas comerciais.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
