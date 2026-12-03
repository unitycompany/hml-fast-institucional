/**
 * Blog Tags CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { BlogTag } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toTag = (row: any): BlogTag => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
});

export async function fetchAllTags(): Promise<BlogTag[]> {
  const { data, error } = await supabase
    .from("blog_tags")
    .select("*")
    .order("name");
  if (error) throw error;
  return (data || []).map(toTag);
}

export async function createTag(tag: Omit<BlogTag, "id">): Promise<void> {
  const { error } = await supabase.from("blog_tags").insert({
    name: tag.name,
    slug: tag.slug,
  });
  if (error) throw error;
}

export async function updateTag(id: number, tag: Partial<BlogTag>): Promise<void> {
  const { error } = await supabase
    .from("blog_tags")
    .update({ name: tag.name, slug: tag.slug })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteTag(id: number): Promise<void> {
  const { error } = await supabase.from("blog_tags").delete().eq("id", id);
  if (error) throw error;
}
