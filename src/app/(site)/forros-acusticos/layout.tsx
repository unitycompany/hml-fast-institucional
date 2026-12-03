import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-acusticos",
  title: "Forro Acústico: Mineral, Lã de Vidro e Drywall",
  description: "Forro acústico para teto: forro mineral, forro de lã de vidro e forro de drywall para reduzir eco em escritórios, lojas e casas. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
