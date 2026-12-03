/**
 * Products CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { Product } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toProduct = (row: any): Product => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  description: row.description || "",
  imageUrl: row.image_url || "",
  badgeText: row.badge_text || "",
  ecommerceUrl: row.ecommerce_url || "",
  categorySlug: row.category_slug || "",
  brand: row.brand || "",
  active: row.active ?? true,
});

export async function fetchAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("name");
  if (error) throw error;
  return (data || []).map(toProduct);
}

export async function fetchProductById(id: number): Promise<Product | null> {
  const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
  if (error) return null;
  return toProduct(data);
}

export async function createProduct(p: Omit<Product, "id">): Promise<void> {
  const { error } = await supabase.from("products").insert({
    name: p.name, slug: p.slug, description: p.description,
    image_url: p.imageUrl, badge_text: p.badgeText,
    ecommerce_url: p.ecommerceUrl, category_slug: p.categorySlug,
    brand: p.brand, active: p.active,
  });
  if (error) throw error;
}

export async function updateProduct(id: number, p: Partial<Product>): Promise<void> {
  const update: Record<string, unknown> = {};
  if (p.name !== undefined) update.name = p.name;
  if (p.slug !== undefined) update.slug = p.slug;
  if (p.description !== undefined) update.description = p.description;
  if (p.imageUrl !== undefined) update.image_url = p.imageUrl;
  if (p.badgeText !== undefined) update.badge_text = p.badgeText;
  if (p.ecommerceUrl !== undefined) update.ecommerce_url = p.ecommerceUrl;
  if (p.categorySlug !== undefined) update.category_slug = p.categorySlug;
  if (p.brand !== undefined) update.brand = p.brand;
  if (p.active !== undefined) update.active = p.active;
  const { error } = await supabase.from("products").update(update).eq("id", id);
  if (error) throw error;
}

export async function deleteProduct(id: number): Promise<void> {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

export async function countProducts(): Promise<number> {
  const { count, error } = await supabase.from("products").select("*", { count: "exact", head: true });
  if (error) return 0;
  return count ?? 0;
}
