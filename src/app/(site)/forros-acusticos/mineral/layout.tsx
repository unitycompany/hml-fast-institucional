import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-acusticos/mineral",
  title: "Forro Mineral Acústico",
  description: "Forro mineral modular (625x625 e 1250x625) com perfil T, tirante e presilha: absorção sonora e forro removível para escritórios. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
