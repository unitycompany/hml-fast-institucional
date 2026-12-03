import { metadataDaPagina } from "@/app/_seo/metadata";
import { absoluteUrl, jsonLdArticle, jsonLdBreadcrumbList, jsonLdWebPage } from "@/app/seo";
import { migalhasDaRota } from "@/app/_seo/breadcrumbs";
import { getAllPosts, getPostBySlug } from "../_data/posts";
import BlogArticleClient from "./BlogArticleClient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artigo nao encontrado" };
  return metadataDaPagina({
    pathname: "/blog/" + post.slug,
    title: post.title,
    description: post.excerpt,
  });
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div style={{ padding: "96px 0", textAlign: "center" }}>
        <h1>Artigo não encontrado</h1>
        <p>O artigo que você procura não existe ou foi removido.</p>
      </div>
    );
  }

  const url = absoluteUrl(`/blog/${post.slug}/`);
  // sem image: as capas em _data/posts.ts apontam para arquivos que não existem no repositório
  const jsonLd = [
    jsonLdWebPage({ url, name: post.title, description: post.excerpt }),
    jsonLdArticle({ url, headline: post.title, description: post.excerpt, datePublished: post.publishedAt }),
    jsonLdBreadcrumbList({ crumbs: [...(migalhasDaRota("/blog") ?? []), { name: post.title, url }] }),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogArticleClient post={post} />
    </>
  );
}
