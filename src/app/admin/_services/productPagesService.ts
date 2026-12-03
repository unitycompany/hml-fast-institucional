/**
 * Product Pages CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { ProductPage, Product } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toProductPage = (row: any): ProductPage => ({
  id: row.id,
  slug: row.slug,
  parentCategory: row.parent_category || "",
  title: row.title || "",
  heroTitleBefore: row.hero_title_before || "",
  heroTitleImage: row.hero_title_image || "",
  heroTitleAfter: row.hero_title_after || "",
  heroDescription: row.hero_description || "",
  heroProductImage: row.hero_product_image || "",
  heroStatLabel: row.hero_stat_label || "",
  heroStatDescription: row.hero_stat_description || "",
  heroStatPercentage: row.hero_stat_percentage ?? 0,
  companyImage: row.company_image || "",
  companyTitle: row.company_title || "",
  companyDescription: row.company_description || "",
  companyColor: row.company_color || "#D01218",
  companyContrastColor: row.company_contrast_color || "#FFFFFF",
  featuredProductId: row.featured_product_id,
  featuredProductBadge: row.featured_product_badge || "",
  benefits: row.benefits || [],
  gallery: row.gallery || [],
  advantages: row.advantages || [],
  active: row.active ?? true,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toProduct = (row: any): Product => ({
  id: row.id, name: row.name, slug: row.slug, description: row.description || "",
  imageUrl: row.image_url || "", badgeText: row.badge_text || "",
  ecommerceUrl: row.ecommerce_url || "", categorySlug: row.category_slug || "",
  brand: row.brand || "", active: row.active ?? true,
});

export async function fetchAllProductPages(): Promise<ProductPage[]> {
  const { data, error } = await supabase
    .from("product_pages")
    .select("*")
    .order("parent_category, title");
  if (error) throw error;
  return (data || []).map(toProductPage);
}

export async function fetchProductPageById(id: number): Promise<ProductPage | null> {
  const { data, error } = await supabase.from("product_pages").select("*").eq("id", id).single();
  if (error) return null;
  return toProductPage(data);
}

export async function createProductPage(p: Omit<ProductPage, "id" | "products">): Promise<number> {
  const { data, error } = await supabase.from("product_pages").insert({
    slug: p.slug,
    parent_category: p.parentCategory,
    title: p.title,
    hero_title_before: p.heroTitleBefore,
    hero_title_image: p.heroTitleImage,
    hero_title_after: p.heroTitleAfter,
    hero_description: p.heroDescription,
    hero_product_image: p.heroProductImage,
    hero_stat_label: p.heroStatLabel,
    hero_stat_description: p.heroStatDescription,
    hero_stat_percentage: p.heroStatPercentage,
    company_image: p.companyImage,
    company_title: p.companyTitle,
    company_description: p.companyDescription,
    company_color: p.companyColor,
    company_contrast_color: p.companyContrastColor,
    featured_product_id: p.featuredProductId,
    featured_product_badge: p.featuredProductBadge,
    benefits: p.benefits,
    gallery: p.gallery,
    advantages: p.advantages,
    active: p.active,
  }).select("id").single();
  if (error) throw error;
  return data.id;
}

export async function updateProductPage(id: number, p: Partial<ProductPage>): Promise<void> {
  const update: Record<string, unknown> = {};
  if (p.slug !== undefined) update.slug = p.slug;
  if (p.parentCategory !== undefined) update.parent_category = p.parentCategory;
  if (p.title !== undefined) update.title = p.title;
  if (p.heroTitleBefore !== undefined) update.hero_title_before = p.heroTitleBefore;
  if (p.heroTitleImage !== undefined) update.hero_title_image = p.heroTitleImage;
  if (p.heroTitleAfter !== undefined) update.hero_title_after = p.heroTitleAfter;
  if (p.heroDescription !== undefined) update.hero_description = p.heroDescription;
  if (p.heroProductImage !== undefined) update.hero_product_image = p.heroProductImage;
  if (p.heroStatLabel !== undefined) update.hero_stat_label = p.heroStatLabel;
  if (p.heroStatDescription !== undefined) update.hero_stat_description = p.heroStatDescription;
  if (p.heroStatPercentage !== undefined) update.hero_stat_percentage = p.heroStatPercentage;
  if (p.companyImage !== undefined) update.company_image = p.companyImage;
  if (p.companyTitle !== undefined) update.company_title = p.companyTitle;
  if (p.companyDescription !== undefined) update.company_description = p.companyDescription;
  if (p.companyColor !== undefined) update.company_color = p.companyColor;
  if (p.companyContrastColor !== undefined) update.company_contrast_color = p.companyContrastColor;
  if (p.featuredProductId !== undefined) update.featured_product_id = p.featuredProductId;
  if (p.featuredProductBadge !== undefined) update.featured_product_badge = p.featuredProductBadge;
  if (p.benefits !== undefined) update.benefits = p.benefits;
  if (p.gallery !== undefined) update.gallery = p.gallery;
  if (p.advantages !== undefined) update.advantages = p.advantages;
  if (p.active !== undefined) update.active = p.active;
  const { error } = await supabase.from("product_pages").update(update).eq("id", id);
  if (error) throw error;
}

export async function deleteProductPage(id: number): Promise<void> {
  const { error } = await supabase.from("product_pages").delete().eq("id", id);
  if (error) throw error;
}

/* ── Carousel products (junction table) ──────────────────── */
export async function fetchPageProducts(pageId: number): Promise<Product[]> {
  const { data, error } = await supabase
    .from("product_page_items")
    .select("sort_order, products(*)")
    .eq("page_id", pageId)
    .order("sort_order");
  if (error) throw error;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data || []).map((r: any) => toProduct(r.products));
}

export async function setPageProducts(pageId: number, productIds: number[]): Promise<void> {
  // Delete existing
  await supabase.from("product_page_items").delete().eq("page_id", pageId);
  // Insert new
  if (productIds.length > 0) {
    const rows = productIds.map((pid, i) => ({
      page_id: pageId,
      product_id: pid,
      sort_order: i,
    }));
    const { error } = await supabase.from("product_page_items").insert(rows);
    if (error) throw error;
  }
}
