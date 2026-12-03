import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/drywall/paredes",
  title: "Parede de Drywall: Placas ST, RU e RF",
  description: "Parede de drywall com placas de gesso Standard, RU (verde) e RF, estrutura de perfis e lã isolante para divisórias com isolamento acústico.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
