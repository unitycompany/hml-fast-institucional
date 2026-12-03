import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/calculadora-fast",
  title: "Calculadora de Materiais para Drywall",
  description: "Calculadora Fast: descubra a quantidade de material de drywall, steel frame, forros e acústica para a sua obra de forma rápida e precisa.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
