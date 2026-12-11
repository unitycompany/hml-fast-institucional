/* ────────────────────────────────────────────────────────
   Site Data Service — fetches dynamic data from Supabase
   with graceful fallback to hardcoded defaults.
   ──────────────────────────────────────────────────────── */

import { supabase } from "@/lib/supabase";

// Sem Supabase configurado (caso atual), as buscas devolvem vazio: o conteúdo vem do CMS FAST e do código.
const semSupabase = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
import type { BlogPost, ContentBlock } from "@/app/(site)/blog/_data/posts";
import type { StoreUnit } from "@/app/(site)/lojas/_data/storesDb";

/* ── Types ─────────────────────────────────────────────── */

export interface SiteBanner {
  id: number;
  image: string;
  imageMobile: string;
  alt: string;
  redirectUrl: string;
}

export interface SiteClient {
  id: number;
  name: string;
  logoUrl: string;
  active: boolean;
}

export interface SitePartner {
  id: number;
  name: string;
  file: string;
  desc: string;
  active: boolean;
}

/* ── Banners ─────────────────────────────────────────────── */

export async function fetchSiteBanners(): Promise<SiteBanner[]> {
  if (semSupabase) return [];
  const { data, error } = await supabase
    .from("hero_banners")
    .select("*")
    .eq("active", true)
    .order("sort_order");

  if (error || !data?.length) return [];

  return data.map((row) => ({
    id: row.id,
    image: row.image_desktop || "",
    imageMobile: row.image_mobile || "",
    alt: row.alt || row.title || "",
    redirectUrl: row.redirect_url || "",
  }));
}

/* ── Clients ─────────────────────────────────────────────── */

export async function fetchSiteClients(): Promise<SiteClient[]> {
  if (semSupabase) return [];
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("active", true)
    .order("sort_order");

  if (error || !data?.length) return [];

  return data.map((row) => ({
    id: row.id,
    name: row.name || "",
    logoUrl: row.logo_url || "",
    active: row.active ?? true,
  }));
}

/* ── Partners ────────────────────────────────────────────── */

export async function fetchSitePartners(): Promise<SitePartner[]> {
  if (semSupabase) return [];
  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .eq("active", true)
    .order("sort_order");

  if (error || !data?.length) return [];

  return data.map((row) => ({
    id: row.id,
    name: row.name || "",
    file: row.logo_url || "",
    desc: row.description || "",
    active: row.active ?? true,
  }));
}

/* ── Blog Posts ──────────────────────────────────────────── */

export async function fetchSiteBlogPosts(): Promise<BlogPost[]> {
  if (semSupabase) return [];
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });

  if (error || !data?.length) return [];

  return data.map((row) => ({
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    category: row.category ?? "",
    categoryColor: row.category_color ?? "#D01218",
    coverImage: row.cover_image ?? "",
    coverAlt: row.cover_alt ?? "",
    publishedAt: row.published_at ?? "",
    readingTime: row.reading_time ?? "5 min",
    author: row.author ?? "Equipe Fast",
    tags: row.tags ?? [],
    content: (row.content ?? []) as ContentBlock[],
    featured: row.featured ?? false,
  }));
}

/* ── Store Units ─────────────────────────────────────────── */

export async function fetchSiteStores(): Promise<StoreUnit[]> {
  if (semSupabase) return [];
  const { data, error } = await supabase
    .from("store_units")
    .select("*")
    .order("name");

  if (error || !data?.length) return [];

  return data.map((row) => ({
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
  }));
}
