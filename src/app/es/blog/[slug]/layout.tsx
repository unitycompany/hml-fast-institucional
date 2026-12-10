import type { Metadata } from "next";
import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";
import { postPeloSlug } from "@/app/(site)/blog/_data/posts";
import { artigoEmEspanhol } from "@/app/(site)/blog/_data/posts.es";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const original = await postPeloSlug(slug);
  if (!original) {
    return metadataDaPagina({ pathname: "/es/blog", idioma: "es", title: "Blog: drywall, steel frame y acústica", description: "No se encontró el artículo." });
  }
  const post = artigoEmEspanhol(original);
  return metadataDaPagina({ pathname: `/es/blog/${post.slug}`, idioma: "es", title: post.title, description: post.excerpt, ogType: "article" });
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
