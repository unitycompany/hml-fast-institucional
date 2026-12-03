import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/steel-frame/sistemas",
  title: "Sistemas Steel Frame: Glasroc X e Basecoat",
  description: "Sistema steel frame completo: placa Glasroc X, membrana hidrófuga Tyvek, basecoat, malha e primer para fechamento externo. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
