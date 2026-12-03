/* ────────────────────────────────────────────────────────
   Admin — Shared types
   ──────────────────────────────────────────────────────── */

export interface AdminNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  section?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

/* ── Blog Taxonomy ───────────────────────────────────────── */
export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  color: string;
  description: string;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
}

export interface BlogAuthor {
  id: number;
  name: string;
  slug: string;
  email: string;
  avatarUrl: string;
  bio: string;
}

/* ── Partners ────────────────────────────────────────────── */
export interface Partner {
  id: number;
  name: string;
  slug: string;
  logoUrl: string;
  description: string;
  websiteUrl: string;
  sortOrder: number;
  active: boolean;
}

/* ── Clients ─────────────────────────────────────────────── */
export interface Client {
  id: number;
  name: string;
  slug: string;
  logoUrl: string;
  description: string;
  websiteUrl: string;
  sortOrder: number;
  active: boolean;
}

/* ── Hero Banners ────────────────────────────────────────── */
export interface HeroBanner {
  id: number;
  title: string;
  imageDesktop: string;
  imageMobile: string;
  alt: string;
  redirectUrl: string;
  sortOrder: number;
  active: boolean;
}

/* ── Products ────────────────────────────────────────────── */
export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  badgeText: string;
  ecommerceUrl: string;
  categorySlug: string;
  brand: string;
  active: boolean;
}

/* ── Product Pages ───────────────────────────────────────── */
export interface ProductPage {
  id: number;
  slug: string;
  parentCategory: string;
  title: string;
  heroTitleBefore: string;
  heroTitleImage: string;
  heroTitleAfter: string;
  heroDescription: string;
  heroProductImage: string;
  heroStatLabel: string;
  heroStatDescription: string;
  heroStatPercentage: number;
  companyImage: string;
  companyTitle: string;
  companyDescription: string;
  companyColor: string;
  companyContrastColor: string;
  featuredProductId: number | null;
  featuredProductBadge: string;
  benefits: ProductBenefit[];
  gallery: ProductGalleryItem[];
  advantages: ProductAdvantage[];
  active: boolean;
  products?: Product[];
}

export interface ProductBenefit {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface ProductGalleryItem {
  id: number;
  image: string;
  alt?: string;
  type?: string;
}

export interface ProductAdvantage {
  number: number;
  title: string;
  description: string;
}

/* ── Global Settings ─────────────────────────────────────── */
export interface GlobalSetting {
  key: string;
  value: string;
  label: string;
  category: string;
}

/* ── Blog Post (re-export for convenience) ───────────────── */
export type { BlogPost } from "@/app/(site)/blog/_data/posts";
