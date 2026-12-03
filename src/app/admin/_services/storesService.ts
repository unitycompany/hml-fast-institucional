/* ────────────────────────────────────────────────────────
   Admin — Store Units CRUD service (Supabase)
   ──────────────────────────────────────────────────────── */

import { supabase } from "@/lib/supabase";
import type { StoreUnit } from "@/app/(site)/lojas/_data/storesDb";

/* ── Row ↔ Model mappers ────────────────────────────────── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toStore(row: any): StoreUnit {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    state: row.state,
    addressLine1: row.address_line1 ?? "",
    addressLine2: row.address_line2 ?? "",
    neighborhood: row.neighborhood ?? "",
    zipCode: row.zip_code ?? "",
    phone: row.phone ?? "",
    whatsapp: row.whatsapp ?? "",
    email: row.email ?? "",
    mapUrl: row.map_url ?? "",
    hours: row.hours ?? "",
    hoursWeekend: row.hours_weekend ?? "",
    imageUrl: row.image_url ?? "",
    lat: row.lat ?? undefined,
    lon: row.lon ?? undefined,
    comingSoon: row.coming_soon ?? false,
  };
}

function toRow(store: Partial<StoreUnit> & { id: string }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const row: Record<string, any> = { id: store.id };
  if ("name" in store) row.name = store.name ?? "";
  if ("city" in store) row.city = store.city ?? "";
  if ("state" in store) row.state = store.state ?? "";
  if ("addressLine1" in store) row.address_line1 = store.addressLine1 ?? "";
  if ("addressLine2" in store) row.address_line2 = store.addressLine2 ?? "";
  if ("neighborhood" in store) row.neighborhood = store.neighborhood ?? "";
  if ("zipCode" in store) row.zip_code = store.zipCode ?? "";
  if ("phone" in store) row.phone = String(store.phone ?? "");
  if ("whatsapp" in store) row.whatsapp = String(store.whatsapp ?? "");
  if ("email" in store) row.email = store.email ?? "";
  if ("mapUrl" in store) row.map_url = store.mapUrl ?? "";
  if ("hours" in store) row.hours = store.hours ?? "";
  if ("hoursWeekend" in store) row.hours_weekend = store.hoursWeekend ?? "";
  if ("imageUrl" in store) row.image_url = store.imageUrl ?? "";
  if ("lat" in store) row.lat = store.lat ?? null;
  if ("lon" in store) row.lon = store.lon ?? null;
  if ("comingSoon" in store) row.coming_soon = store.comingSoon ?? false;
  return row;
}

/* ── CRUD ─────────────────────────────────────────────── */

export async function fetchAllStores(): Promise<StoreUnit[]> {
  const { data, error } = await supabase
    .from("store_units")
    .select("*")
    .order("name");

  if (error) throw new Error(error.message);
  return (data ?? []).map(toStore);
}

export async function fetchStoreById(id: string): Promise<StoreUnit | null> {
  const { data, error } = await supabase
    .from("store_units")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toStore(data) : null;
}

export async function createStore(store: StoreUnit): Promise<StoreUnit> {
  const { data, error } = await supabase
    .from("store_units")
    .insert(toRow(store))
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toStore(data);
}

export async function updateStore(id: string, patch: Partial<StoreUnit>): Promise<StoreUnit> {
  const { data, error } = await supabase
    .from("store_units")
    .update(toRow({ id, ...patch }))
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toStore(data);
}

export async function deleteStore(id: string): Promise<void> {
  const { error } = await supabase
    .from("store_units")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
}

export async function countStores(): Promise<{ total: number; active: number; comingSoon: number }> {
  const { data, error } = await supabase
    .from("store_units")
    .select("coming_soon");

  if (error) throw new Error(error.message);
  const rows = data ?? [];
  return {
    total: rows.length,
    active: rows.filter((r) => !r.coming_soon).length,
    comingSoon: rows.filter((r) => r.coming_soon).length,
  };
}

export async function fetchStates(): Promise<string[]> {
  const { data, error } = await supabase
    .from("store_units")
    .select("state");

  if (error) throw new Error(error.message);
  return [...new Set((data ?? []).map((r) => r.state))].sort();
}
