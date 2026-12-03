import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/app/seo";

// confirmação depois do envio de formulário: fora do Google, e sem herdar o canonical da home
export const metadata: Metadata = {
  title: { absolute: "Obrigado | Fast Sistemas Construtivos" },
  alternates: { canonical: absoluteUrl("/obrigado/") },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
