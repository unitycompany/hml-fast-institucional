/* ────────────────────────────────────────────────────────
   Admin — Seed Supabase from static data
   Popula o banco com os dados estáticos existentes
   ──────────────────────────────────────────────────────── */

import { supabase } from "@/lib/supabase";
import { getAllPosts, type BlogPost } from "@/app/(site)/blog/_data/posts";
import STORE_UNITS, { type StoreUnit } from "@/app/(site)/lojas/_data/storesDb";

/* ── Blog seed ───────────────────────────────────────────── */

function postToRow(p: BlogPost) {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    category_color: p.categoryColor,
    cover_image: p.coverImage,
    cover_alt: p.coverAlt,
    published_at: p.publishedAt,
    reading_time: p.readingTime,
    author: p.author,
    tags: p.tags,
    content: p.content,
    featured: p.featured ?? false,
  };
}

export async function seedBlogPosts(): Promise<number> {
  const posts = getAllPosts();
  const rows = posts.map(postToRow);

  const { error } = await supabase
    .from("blog_posts")
    .upsert(rows, { onConflict: "slug" });

  if (error) throw new Error(error.message);
  return rows.length;
}

/* ── Store seed ──────────────────────────────────────────── */

function storeToRow(s: StoreUnit) {
  return {
    id: s.id,
    name: s.name,
    city: s.city,
    state: s.state,
    address_line1: s.addressLine1 ?? "",
    address_line2: s.addressLine2 ?? "",
    neighborhood: s.neighborhood ?? "",
    zip_code: s.zipCode ?? "",
    phone: String(s.phone),
    whatsapp: String(s.whatsapp ?? ""),
    email: s.email,
    map_url: s.mapUrl ?? "",
    hours: s.hours ?? "",
    hours_weekend: s.hoursWeekend ?? "",
    image_url: s.imageUrl ?? "",
    lat: s.lat ?? null,
    lon: s.lon ?? null,
    coming_soon: s.comingSoon ?? false,
  };
}

export async function seedStoreUnits(): Promise<number> {
  const rows = STORE_UNITS.map(storeToRow);

  const { error } = await supabase
    .from("store_units")
    .upsert(rows, { onConflict: "id" });

  if (error) throw new Error(error.message);
  return rows.length;
}

/* ── Seed all ────────────────────────────────────────────── */

export async function seedAll(): Promise<{ posts: number; stores: number }> {
  const posts = await seedBlogPosts();
  const stores = await seedStoreUnits();
  return { posts, stores };
}
