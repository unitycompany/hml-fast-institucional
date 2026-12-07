import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/steel-conecta",
  title: "Steel Conecta: mão de obra qualificada para obras",
  description: "Conheça a rede Steel Conecta para execução de obras em Steel Frame, reformas em Drywall e fachadas, e fale com a Fast sobre seu projeto.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
