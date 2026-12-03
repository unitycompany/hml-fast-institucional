import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (os mesmos dados que estavam no head.tsx, que o App Router ignora)
export const metadata = metadataDaPagina({
  pathname: "/politicas/cookies",
  title: "Política de Cookies",
  description: "Saiba como usamos cookies e tecnologias similares, como você pode gerenciar preferências e quais finalidades se aplicam.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
