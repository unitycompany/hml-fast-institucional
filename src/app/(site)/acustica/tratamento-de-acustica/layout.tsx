import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/acustica/tratamento-de-acustica",
  title: "Projeto Acústico Personalizado",
  description: "Serviço de acústica da Fast: especialistas criam projetos acústicos personalizados para cada ambiente, do diagnóstico à solução ideal.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
