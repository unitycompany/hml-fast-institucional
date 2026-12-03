import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/acustica/la-de-rocha",
  title: "Lã de Rocha: Isolamento Acústico",
  description: "Lã de rocha para isolamento acústico e térmico de alto desempenho, incombustível, para paredes de drywall, steel frame e forros. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
