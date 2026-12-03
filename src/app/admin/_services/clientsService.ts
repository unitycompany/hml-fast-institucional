/**
 * Clients CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { Client } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toClient = (row: any): Client => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  logoUrl: row.logo_url || "",
  description: row.description || "",
  websiteUrl: row.website_url || "",
  sortOrder: row.sort_order ?? 0,
  active: row.active ?? true,
});

export async function fetchAllClients(): Promise<Client[]> {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("sort_order");
  if (error) throw error;
  return (data || []).map(toClient);
}

export async function fetchClientById(id: number): Promise<Client | null> {
  const { data, error } = await supabase.from("clients").select("*").eq("id", id).single();
  if (error) return null;
  return toClient(data);
}

export async function createClient(c: Omit<Client, "id">): Promise<void> {
  const { error } = await supabase.from("clients").insert({
    name: c.name, slug: c.slug, logo_url: c.logoUrl, description: c.description,
    website_url: c.websiteUrl, sort_order: c.sortOrder, active: c.active,
  });
  if (error) throw error;
}

export async function updateClient(id: number, c: Partial<Client>): Promise<void> {
  const update: Record<string, unknown> = {};
  if (c.name !== undefined) update.name = c.name;
  if (c.slug !== undefined) update.slug = c.slug;
  if (c.logoUrl !== undefined) update.logo_url = c.logoUrl;
  if (c.description !== undefined) update.description = c.description;
  if (c.websiteUrl !== undefined) update.website_url = c.websiteUrl;
  if (c.sortOrder !== undefined) update.sort_order = c.sortOrder;
  if (c.active !== undefined) update.active = c.active;
  const { error } = await supabase.from("clients").update(update).eq("id", id);
  if (error) throw error;
}

export async function deleteClient(id: number): Promise<void> {
  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) throw error;
}
