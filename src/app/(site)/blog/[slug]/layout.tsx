import type { Metadata } from "next";
import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";
import { postPeloSlug } from "../_data/posts";

// título, descrição e canonical de cada artigo (antes no head.tsx, que o App Router ignora)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await postPeloSlug(slug);
  if (!post) return metadataDaPagina({ pathname: "/blog", title: "Blog: Drywall, Steel Frame e Acústica", description: "O artigo não foi encontrado." });
  return metadataDaPagina({ pathname: `/blog/${post.slug}`, title: post.title, description: post.excerpt, ogType: "article" });
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
