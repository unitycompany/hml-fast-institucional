/**
 * Blog Authors CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { BlogAuthor } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toAuthor = (row: any): BlogAuthor => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  email: row.email || "",
  avatarUrl: row.avatar_url || "",
  bio: row.bio || "",
});

export async function fetchAllAuthors(): Promise<BlogAuthor[]> {
  const { data, error } = await supabase
    .from("blog_authors")
    .select("*")
    .order("name");
  if (error) throw error;
  return (data || []).map(toAuthor);
}

export async function createAuthor(a: Omit<BlogAuthor, "id">): Promise<void> {
  const { error } = await supabase.from("blog_authors").insert({
    name: a.name,
    slug: a.slug,
    email: a.email,
    avatar_url: a.avatarUrl,
    bio: a.bio,
  });
  if (error) throw error;
}

export async function updateAuthor(id: number, a: Partial<BlogAuthor>): Promise<void> {
  const update: Record<string, unknown> = {};
  if (a.name !== undefined) update.name = a.name;
  if (a.slug !== undefined) update.slug = a.slug;
  if (a.email !== undefined) update.email = a.email;
  if (a.avatarUrl !== undefined) update.avatar_url = a.avatarUrl;
  if (a.bio !== undefined) update.bio = a.bio;
  const { error } = await supabase.from("blog_authors").update(update).eq("id", id);
  if (error) throw error;
}

export async function deleteAuthor(id: number): Promise<void> {
  const { error } = await supabase.from("blog_authors").delete().eq("id", id);
  if (error) throw error;
}
