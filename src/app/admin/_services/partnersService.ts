/**
 * Partners CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { Partner } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toPartner = (row: any): Partner => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  logoUrl: row.logo_url || "",
  description: row.description || "",
  websiteUrl: row.website_url || "",
  sortOrder: row.sort_order ?? 0,
  active: row.active ?? true,
});

export async function fetchAllPartners(): Promise<Partner[]> {
  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .order("sort_order");
  if (error) throw error;
  return (data || []).map(toPartner);
}

export async function fetchPartnerById(id: number): Promise<Partner | null> {
  const { data, error } = await supabase.from("partners").select("*").eq("id", id).single();
  if (error) return null;
  return toPartner(data);
}

export async function createPartner(p: Omit<Partner, "id">): Promise<void> {
  const { error } = await supabase.from("partners").insert({
    name: p.name, slug: p.slug, logo_url: p.logoUrl, description: p.description,
    website_url: p.websiteUrl, sort_order: p.sortOrder, active: p.active,
  });
  if (error) throw error;
}

export async function updatePartner(id: number, p: Partial<Partner>): Promise<void> {
  const update: Record<string, unknown> = {};
  if (p.name !== undefined) update.name = p.name;
  if (p.slug !== undefined) update.slug = p.slug;
  if (p.logoUrl !== undefined) update.logo_url = p.logoUrl;
  if (p.description !== undefined) update.description = p.description;
  if (p.websiteUrl !== undefined) update.website_url = p.websiteUrl;
  if (p.sortOrder !== undefined) update.sort_order = p.sortOrder;
  if (p.active !== undefined) update.active = p.active;
  const { error } = await supabase.from("partners").update(update).eq("id", id);
  if (error) throw error;
}

export async function deletePartner(id: number): Promise<void> {
  const { error } = await supabase.from("partners").delete().eq("id", id);
  if (error) throw error;
}
