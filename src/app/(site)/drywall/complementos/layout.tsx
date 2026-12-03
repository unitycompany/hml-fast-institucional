import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/drywall/complementos",
  title: "Massa, Fita e Acessórios para Drywall",
  description: "Complementos para drywall: massa para junta, fita de papel, fita telada, banda acústica, bucha e placa OSB para acabamento e fixação. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
