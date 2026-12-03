import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/calculadora-fast",
  idioma: "es",
  title: "Calculadora de materiales para drywall",
  description: "Calculadora Fast: descubre la cantidad de material de drywall, steel frame, cielorrasos y acústica para tu obra de forma rápida y precisa.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
