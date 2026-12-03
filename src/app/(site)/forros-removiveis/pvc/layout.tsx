import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-removiveis/pvc",
  title: "Forro de PVC Removível",
  description: "Forro de PVC removível e forro de gesso com película de PVC: resistentes à umidade e fáceis de limpar para cozinha, banheiro e área de serviço.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
