import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-removiveis",
  title: "Forro Removível: PVC e Isopor",
  description: "Forro removível e forro modular de PVC e isopor (EPS): leves, fáceis de instalar e com acesso rápido às instalações. Compre na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
