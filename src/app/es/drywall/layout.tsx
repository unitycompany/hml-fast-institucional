import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/drywall",
  idioma: "es",
  title: "Drywall y yeso laminado",
  description: "Drywall y yeso laminado en Fast: placas de drywall, montantes, guías, masilla y cintas para paredes y cielorrasos. Tienda de drywall cerca de ti.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
