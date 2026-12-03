import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/aberturas-de-pvc",
  idioma: "es",
  title: "Aberturas de PVC: ventanas y puertas",
  description: "Aberturas de PVC: ventanas y puertas de PVC con confort térmico y acústico, durabilidad y fácil mantenimiento. Conoce en Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
