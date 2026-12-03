import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/steel-frame",
  title: "Steel Frame: Perfis, Placas e Sistemas",
  description: "Steel frame e light steel frame na Fast: perfis de aço galvanizado, placas, membrana e basecoat para casas, ampliações e fachadas em construção a seco.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
