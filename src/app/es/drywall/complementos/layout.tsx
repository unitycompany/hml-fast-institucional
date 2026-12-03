import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/drywall/complementos",
  idioma: "es",
  title: "Masilla, cinta y accesorios para drywall",
  description: "Complementos para drywall: masilla para juntas, cinta de papel, cinta de malla, banda acústica, tarugo y placa OSB para acabado y fijación. En Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
