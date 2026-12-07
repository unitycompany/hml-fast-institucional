import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";
import { PAGINA_FRANQUIA_FAST_LOJA } from "@/components/layout/_data/menuPrincipal";

export const metadata = metadataDaPagina({
  pathname: PAGINA_FRANQUIA_FAST_LOJA,
  title: "Franquia Fast Loja | Materiais para construção a seco",
  description: "Conheça a franquia de loja de materiais para Drywall, Steel Frame e soluções acústicas. Escolha seu perfil e descubra como abrir uma unidade Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
