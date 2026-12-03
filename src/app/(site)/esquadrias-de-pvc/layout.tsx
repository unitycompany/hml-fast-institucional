import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/esquadrias-de-pvc",
  title: "Esquadrias de PVC: Janelas e Portas",
  description: "Esquadrias de PVC: janelas e portas em PVC com conforto térmico e acústico, durabilidade e fácil manutenção. Conheça na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
