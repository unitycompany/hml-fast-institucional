import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/pisos-vinilicos",
  title: "Piso Vinílico",
  description: "Piso vinílico na Fast: praticidade, conforto e instalação rápida para casas e comércios. Conheça as opções de piso vinílico nas lojas Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
