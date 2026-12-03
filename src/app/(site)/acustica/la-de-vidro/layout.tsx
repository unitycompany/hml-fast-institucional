import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/acustica/la-de-vidro",
  title: "Lã de Vidro: Isolamento Termoacústico",
  description: "Lã de vidro para isolamento acústico e térmico de paredes de drywall, forros e coberturas. Compare lã de vidro e lã de rocha e compre na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
