import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-acusticos/drywall",
  title: "Forro de Drywall Acústico",
  description: "Forro de drywall acústico para teto: rebaixamento, sancas e iluminação embutida, com lã isolante para conforto térmico e acústico. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
