import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/virar-franqueado-fast",
  title: "Franquia Fast: Seja um Franqueado",
  description: "Seja um franqueado da Fast, a maior rede de construção a seco do Brasil. Conheça o modelo de franquia e faça parte da rede.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
