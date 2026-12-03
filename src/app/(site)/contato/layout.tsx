import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/contato",
  title: "Contato e Orçamento",
  description: "Fale com a Fast: peça orçamento de drywall, steel frame, forros e acústica, tire suas dúvidas e encontre a loja mais próxima de você.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
