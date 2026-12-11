import { absoluteUrl, jsonLdArticle, jsonLdBreadcrumbList, jsonLdWebPage } from "@/app/seo";
import { migalhasDaRota } from "@/app/_seo/breadcrumbs";
import { postPeloSlug, todosOsPosts } from "@/app/(site)/blog/_data/posts";
import { artigoEmEspanhol } from "@/app/(site)/blog/_data/posts.es";
import BlogArticleClient from "@/app/(site)/blog/[slug]/BlogArticleClient";
import { comConteudo, traducaoCompleta } from "@/app/(site)/blog/_data/artigos-fast/servidor";

// Artigo em espanhol: mesmo slug do português. O conteúdo traduzido vem de _data/posts.es.ts
// (o BlogArticleClient troca pelo texto em espanhol quando está em /es).
// Artigo do CMS FAST sem tradução aparece em português (o CMS guarda só o português).
export async function generateStaticParams() {
  return (await todosOsPosts()).map((post) => ({ slug: post.slug }));
}

export default async function BlogArticleEsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const encontrado = await postPeloSlug(slug);

  if (!encontrado) {
    return (
      <div style={{ padding: "96px 0", textAlign: "center" }}>
        <h1>Artículo no encontrado</h1>
        <p>El artículo que buscas no existe o fue eliminado.</p>
      </div>
    );
  }

  const original = await comConteudo(encontrado);
  const traducao = await traducaoCompleta(slug);
  const post = traducao ? { ...original, ...traducao } : artigoEmEspanhol(original);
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
      <BlogArticleClient post={original} traducao={traducao} />
    </>
  );
}
