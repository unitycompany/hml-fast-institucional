/**
 * Hero Banners CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { HeroBanner } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toBanner = (row: any): HeroBanner => ({
  id: row.id,
  title: row.title || "",
  imageDesktop: row.image_desktop || "",
  imageMobile: row.image_mobile || "",
  alt: row.alt || "",
  redirectUrl: row.redirect_url || "",
  sortOrder: row.sort_order ?? 0,
  active: row.active ?? true,
});

export async function fetchAllBanners(): Promise<HeroBanner[]> {
  const { data, error } = await supabase
    .from("hero_banners")
    .select("*")
    .order("sort_order");
  if (error) throw error;
  return (data || []).map(toBanner);
}

export async function fetchBannerById(id: number): Promise<HeroBanner | null> {
  const { data, error } = await supabase.from("hero_banners").select("*").eq("id", id).single();
  if (error) return null;
  return toBanner(data);
}

export async function createBanner(b: Omit<HeroBanner, "id">): Promise<void> {
  const { error } = await supabase.from("hero_banners").insert({
    title: b.title, image_desktop: b.imageDesktop, image_mobile: b.imageMobile,
    alt: b.alt, redirect_url: b.redirectUrl, sort_order: b.sortOrder, active: b.active,
  });
  if (error) throw error;
}

export async function updateBanner(id: number, b: Partial<HeroBanner>): Promise<void> {
  const update: Record<string, unknown> = {};
  if (b.title !== undefined) update.title = b.title;
  if (b.imageDesktop !== undefined) update.image_desktop = b.imageDesktop;
  if (b.imageMobile !== undefined) update.image_mobile = b.imageMobile;
  if (b.alt !== undefined) update.alt = b.alt;
  if (b.redirectUrl !== undefined) update.redirect_url = b.redirectUrl;
  if (b.sortOrder !== undefined) update.sort_order = b.sortOrder;
  if (b.active !== undefined) update.active = b.active;
  const { error } = await supabase.from("hero_banners").update(update).eq("id", id);
  if (error) throw error;
}

export async function deleteBanner(id: number): Promise<void> {
  const { error } = await supabase.from("hero_banners").delete().eq("id", id);
  if (error) throw error;
}
