import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/atacado",
  title: "Atacado de Construção a Seco",
  description: "Atacado Fast: compras em grande volume de drywall, steel frame, acústica e forros, com condições especiais para construtoras e revendas.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
