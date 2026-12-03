import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/fidelidad-fast",
  idioma: "es",
  title: "Fidelidad Fast: compra y gana puntos",
  description: "Programa Fidelidad Fast: regístrate, compra en las tiendas Fast y gana puntos para cambiar por beneficios y premios exclusivos.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
