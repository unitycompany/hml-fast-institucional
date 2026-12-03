import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/lojas",
  title: "Lojas Fast em Todo o Brasil",
  description: "Encontre a loja Fast mais próxima entre mais de 45 unidades no Brasil: endereços, horários e contatos para comprar materiais de construção a seco.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
