/* ────────────────────────────────────────────────────────
   Admin — Blog CRUD service (Supabase)
   ──────────────────────────────────────────────────────── */

import { supabase } from "@/lib/supabase";
import type { BlogPost, ContentBlock } from "@/app/(site)/blog/_data/posts";

/* ── Row ↔ Model mappers ────────────────────────────────── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toPost(row: any): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    category: row.category ?? "",
    categoryColor: row.category_color ?? "#D01218",
    coverImage: row.cover_image ?? "",
    coverAlt: row.cover_alt ?? "",
    publishedAt: row.published_at ?? "",
    readingTime: row.reading_time ?? "5 min",
    author: row.author ?? "Equipe Fast",
    tags: row.tags ?? [],
    content: (row.content ?? []) as ContentBlock[],
    featured: row.featured ?? false,
  };
}

function toRow(post: Partial<BlogPost> & { slug: string }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const row: Record<string, any> = { slug: post.slug };
  if (post.title !== undefined) row.title = post.title;
  if (post.excerpt !== undefined) row.excerpt = post.excerpt;
  if (post.category !== undefined) row.category = post.category;
  if (post.categoryColor !== undefined) row.category_color = post.categoryColor;
  if (post.coverImage !== undefined) row.cover_image = post.coverImage;
  if (post.coverAlt !== undefined) row.cover_alt = post.coverAlt;
  if (post.publishedAt !== undefined) row.published_at = post.publishedAt;
  if (post.readingTime !== undefined) row.reading_time = post.readingTime;
  if (post.author !== undefined) row.author = post.author;
  if (post.tags !== undefined) row.tags = post.tags;
  if (post.content !== undefined) row.content = post.content;
  if (post.featured !== undefined) row.featured = post.featured;
  return row;
}

/* ── CRUD ─────────────────────────────────────────────── */

export async function fetchAllPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(toPost);
}

export async function fetchPostBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toPost(data) : null;
}

export async function createPost(post: BlogPost): Promise<BlogPost> {
  const { data, error } = await supabase
    .from("blog_posts")
    .insert(toRow(post))
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toPost(data);
}

export async function updatePost(slug: string, patch: Partial<BlogPost>): Promise<BlogPost> {
  const { data, error } = await supabase
    .from("blog_posts")
    .update(toRow({ slug, ...patch }))
    .eq("slug", slug)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toPost(data);
}

export async function deletePost(slug: string): Promise<void> {
  const { error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("slug", slug);

  if (error) throw new Error(error.message);
}

export async function countPosts(): Promise<number> {
  const { count, error } = await supabase
    .from("blog_posts")
    .select("*", { count: "exact", head: true });

  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function fetchCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("category");

  if (error) throw new Error(error.message);
  return [...new Set((data ?? []).map((r) => r.category).filter(Boolean))];
}
