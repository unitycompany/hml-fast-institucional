import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/blog",
  title: "Blog: Drywall, Steel Frame e Acústica",
  description: "Artigos e dicas sobre drywall, steel frame, acústica, forros e pisos vinílicos para planejar e executar sua obra. Blog da Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
