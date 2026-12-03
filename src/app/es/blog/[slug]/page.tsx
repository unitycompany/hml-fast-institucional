import { absoluteUrl, jsonLdArticle, jsonLdBreadcrumbList, jsonLdWebPage } from "@/app/seo";
import { migalhasDaRota } from "@/app/_seo/breadcrumbs";
import { getAllPosts, getPostBySlug } from "@/app/(site)/blog/_data/posts";
import { artigoEmEspanhol } from "@/app/(site)/blog/_data/posts.es";
import BlogArticleClient from "@/app/(site)/blog/[slug]/BlogArticleClient";

// Artigo em espanhol: mesmo slug do português. O conteúdo traduzido vem de _data/posts.es.ts
// (o BlogArticleClient troca pelo texto em espanhol quando está em /es).
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogArticleEsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const original = getPostBySlug(slug);

  if (!original) {
    return (
      <div style={{ padding: "96px 0", textAlign: "center" }}>
        <h1>Artículo no encontrado</h1>
        <p>El artículo que buscas no existe o fue eliminado.</p>
      </div>
    );
  }

  const post = artigoEmEspanhol(original);
  const url = absoluteUrl(`/es/blog/${post.slug}/`);
  const jsonLd = [
    jsonLdWebPage({ url, name: post.title, description: post.excerpt }),
    jsonLdArticle({ url, headline: post.title, description: post.excerpt, datePublished: post.publishedAt }),
    jsonLdBreadcrumbList({ crumbs: [...(migalhasDaRota("/es/blog") ?? []), { name: post.title, url }] }),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogArticleClient post={original} />
    </>
  );
}
