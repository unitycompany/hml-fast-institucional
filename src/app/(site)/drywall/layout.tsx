import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/drywall",
  title: "Drywall e Gesso Acartonado",
  description: "Drywall e gesso acartonado na Fast: placas de drywall, montantes, guias, massa e fitas para paredes e forros. Loja de drywall perto de você.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
