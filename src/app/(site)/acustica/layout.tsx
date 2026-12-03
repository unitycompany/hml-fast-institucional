import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/acustica",
  title: "Isolamento Acústico e Térmico",
  description: "Isolamento acústico e térmico na Fast: lã de vidro, lã de rocha, lã de PET, forros acústicos e tratamento acústico para paredes e tetos.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
