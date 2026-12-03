import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-removiveis/isopor",
  title: "Forro de Isopor (EPS) Removível",
  description: "Forro de isopor (placa EPS) removível: leve, com isolamento térmico e instalação fácil para comércios, escritórios e casas. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
