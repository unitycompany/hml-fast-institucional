/* ────────────────────────────────────────────────────────
   Admin — Edit Blog Article (server wrapper)
   ──────────────────────────────────────────────────────── */

import { getAllPosts } from "@/app/(site)/blog/_data/posts";
import EditPostClient from "./EditPostClient";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function AdminBlogEditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <EditPostClient slug={slug} />;
}
