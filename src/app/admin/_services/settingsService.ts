/**
 * Global Settings CRUD — Supabase
 */
import { supabase } from "@/lib/supabase";
import type { GlobalSetting } from "../_types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toSetting = (row: any): GlobalSetting => ({
  key: row.key,
  value: row.value || "",
  label: row.label || row.key,
  category: row.category || "geral",
});

export async function fetchAllSettings(): Promise<GlobalSetting[]> {
  const { data, error } = await supabase
    .from("global_settings")
    .select("*")
    .order("category, key");
  if (error) throw error;
  return (data || []).map(toSetting);
}

export async function updateSetting(key: string, value: string): Promise<void> {
  const { error } = await supabase
    .from("global_settings")
    .update({ value })
    .eq("key", key);
  if (error) throw error;
}

export async function upsertSetting(setting: GlobalSetting): Promise<void> {
  const { error } = await supabase.from("global_settings").upsert({
    key: setting.key,
    value: setting.value,
    label: setting.label,
    category: setting.category,
  });
  if (error) throw error;
}

export async function deleteSetting(key: string): Promise<void> {
  const { error } = await supabase.from("global_settings").delete().eq("key", key);
  if (error) throw error;
}
