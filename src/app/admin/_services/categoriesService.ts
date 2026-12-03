/**
 * Blog Categories CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { BlogCategory } from "../_types";

/* ── Mappers ─────────────────────────────────────────────── */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toCategory = (row: any): BlogCategory => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  color: row.color || "#D01218",
  description: row.description || "",
});

/* ── CRUD ─────────────────────────────────────────────────── */
export async function fetchAllCategories(): Promise<BlogCategory[]> {
  const { data, error } = await supabase
    .from("blog_categories")
    .select("*")
    .order("name");
  if (error) throw error;
  return (data || []).map(toCategory);
}

export async function fetchCategoryById(id: number): Promise<BlogCategory | null> {
  const { data, error } = await supabase
    .from("blog_categories")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return toCategory(data);
}

export async function createCategory(cat: Omit<BlogCategory, "id">): Promise<void> {
  const { error } = await supabase.from("blog_categories").insert({
    name: cat.name,
    slug: cat.slug,
    color: cat.color,
    description: cat.description,
  });
  if (error) throw error;
}

export async function updateCategory(id: number, cat: Partial<BlogCategory>): Promise<void> {
  const { error } = await supabase
    .from("blog_categories")
    .update({
      name: cat.name,
      slug: cat.slug,
      color: cat.color,
      description: cat.description,
    })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteCategory(id: number): Promise<void> {
  const { error } = await supabase.from("blog_categories").delete().eq("id", id);
  if (error) throw error;
}
