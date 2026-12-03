import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/acustica/la-de-pet",
  title: "Lã de PET: Isolamento Acústico",
  description: "Lã de PET: isolamento acústico e térmico feito de garrafas recicladas, para paredes de drywall, forros e steel frame. Compre na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
