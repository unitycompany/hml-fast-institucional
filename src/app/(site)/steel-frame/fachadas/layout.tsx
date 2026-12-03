import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/steel-frame/fachadas",
  title: "Fachada em Steel Frame com Glasroc X",
  description: "Fachada em steel frame: perfis galvanizados, placa Glasroc X e basecoat para fachadas, platibandas e revestimento externo. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
