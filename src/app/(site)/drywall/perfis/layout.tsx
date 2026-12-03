import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/drywall/perfis",
  title: "Perfis para Drywall: Montante, Guia e F530",
  description: "Perfis para drywall: montante e guia para parede, perfil F530 (canaleta) e tirante para forro, em aço galvanizado. Estrutura de drywall na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
