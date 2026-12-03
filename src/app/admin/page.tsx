"use client";

/* ────────────────────────────────────────────────────────
   Admin — Dashboard (home)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { sileo } from "sileo";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { fetchAllPosts } from "./_services/blogService";
import { fetchAllStores } from "./_services/storesService";
import { fetchAllProducts } from "./_services/productsService";
import { fetchAllProductPages } from "./_services/productPagesService";
import { fetchAllPartners } from "./_services/partnersService";
import { fetchAllClients } from "./_services/clientsService";
import { fetchAllBanners } from "./_services/bannersService";
import { fetchAllCategories } from "./_services/categoriesService";
import { fetchAllTags } from "./_services/tagsService";
import { fetchAllAuthors } from "./_services/authorsService";
import { seedAll } from "./_services/seedService";
import {
  fetchPageViewAnalytics, fetchFormAnalytics,
  type PeriodFilter,
  type AnalyticsSummary, type ViewsByDay, type TopPage,
  type DeviceBreakdown, type BrowserBreakdown, type ReferrerBreakdown,
  type ViewsByHour, type FormFunnelItem, type FormEventsByDay,
} from "./_services/analyticsService";
import type { BlogPost } from "@/app/(site)/blog/_data/posts";
import type { StoreUnit } from "@/app/(site)/lojas/_data/storesDb";
import type { Product, ProductPage, BlogCategory } from "./_types";

/* ── SVG Icons ──────────────────────────────────────────── */
const icons = {
  article: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h14M3 8h10M3 12h14M3 16h7" /></svg>,
  store: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10V17H17V10" /><path d="M1 6L3 2H17L19 6" /><path d="M8 17V13H12V17" /></svg>,
  product: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2L2 6v8l8 4 8-4V6l-8-4z" /><path d="M2 6l8 4M10 10v8M18 6l-8 4" /></svg>,
  pages: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="14" height="14" rx="2" /><path d="M7 3v14M3 7h14" /></svg>,
  partner: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l2 2 4-4" /><rect x="2" y="2" width="16" height="16" rx="3" /></svg>,
  client: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h14v14H3z" /><path d="M7 7h6M7 10h4" /></svg>,
  banner: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="16" height="12" rx="2" /><path d="M6 12l3-3 2 2 3-3" /></svg>,
  category: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z" /></svg>,
  tag: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 10V3a1 1 0 011-1h7l8 8-7 7-8-8z" /><circle cx="6" cy="6" r="1" /></svg>,
  author: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="7" r="3" /><path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" /></svg>,
  map: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="8" r="3" /><path d="M10 1C6.1 1 3 4.1 3 8c0 5.2 7 11 7 11s7-5.8 7-11c0-3.9-3.1-7-7-7z" /></svg>,
  settings: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="3" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" /></svg>,
  seed: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 1v6M5 4l3 3 3-3M2 10v2a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>,
  arrowRight: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3l4 4-4 4" /></svg>,
  check: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7l3 3 5-5" /></svg>,
  warning: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 5v3M7 10h.01" /><path d="M6.1 1.9L1.1 10.9a1 1 0 00.9 1.5h10a1 1 0 00.9-1.5L7.9 1.9a1 1 0 00-1.8 0z" /></svg>,
  refresh: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8a6 6 0 0110.5-4M14 2v4h-4" /><path d="M14 8a6 6 0 01-10.5 4M2 14v-4h4" /></svg>,
  eye: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 10s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" /><circle cx="10" cy="10" r="3" /></svg>,
  clock: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="8" /><path d="M10 6v4l3 2" /></svg>,
  users: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18c0-2.8-2.2-5-5-5s-5 2.2-5 5" /><circle cx="9" cy="8" r="3" /><path d="M17 18c0-2-1.5-3.7-3.5-4.4" /><circle cx="14" cy="7" r="2.5" /></svg>,
  trending: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l4-4 3 3 7-7" /><path d="M13 9h4v4" /></svg>,
  formIcon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="2" width="14" height="16" rx="2" /><path d="M7 6h6M7 10h4M7 14h2" /></svg>,
  edit: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l5 5-9 9H3v-5l9-9z" /></svg>,
  download: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v8M5 7l3 3 3-3M2 12v2h12v-2" /></svg>,
};

function formatDateBR(dateStr: string) {
  if (!dateStr) return "—";
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

function formatDuration(ms: number): string {
  if (ms < 1000) return "< 1s";
  const s = Math.floor(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const remainder = s % 60;
  return `${m}m ${remainder}s`;
}

function formatDateShort(dateStr: string): string {
  const [, m, d] = dateStr.split("-");
  return `${d}/${m}`;
}

/* ── Chart colors ────────────────────────────────────────── */
const CHART_COLORS = {
  brand: "#D01218",
  blue: "#2563EB",
  green: "#0F7B3C",
  amber: "#B45309",
  purple: "#7C3AED",
  cyan: "#0891B2",
  pink: "#DB2777",
  gray: "#6B7280",
};

const PIE_COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4", "#EC4899", "#6B7280"];

/* eslint-disable @typescript-eslint/no-explicit-any */
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="dash-chart-tooltip">
      <div className="dash-chart-tooltip__label">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="dash-chart-tooltip__row">
          <span className="dash-chart-tooltip__dot" style={{ background: p.color }} />
          <span>{p.name}: <strong>{p.value}</strong></span>
        </div>
      ))}
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/* ── Mini stat card ─────────────────────────────────────── */
function DashStat({ icon, value, label, color = "brand", href }: {
  icon: React.ReactNode; value: string | number; label: string;
  color?: "brand" | "blue" | "green" | "amber"; href?: string;
}) {
  const card = (
    <div className={`dash-stat dash-stat--${color}${href ? " dash-stat--link" : ""}`}>
      <div className="dash-stat__icon">{icon}</div>
      <div className="dash-stat__body">
        <span className="dash-stat__value">{value}</span>
        <span className="dash-stat__label">{label}</span>
      </div>
    </div>
  );
  return href ? <Link href={href} style={{ textDecoration: "none" }}>{card}</Link> : card;
}

/* ── Quick action card ──────────────────────────────────── */
function QuickAction({ icon, label, href, count }: {
  icon: React.ReactNode; label: string; href: string; count?: number;
}) {
  return (
    <Link href={href} className="dash-quick-action">
      <span className="dash-quick-action__icon">{icon}</span>
      <span className="dash-quick-action__label">{label}</span>
      {count !== undefined && <span className="dash-quick-action__count">{count}</span>}
      <span className="dash-quick-action__arrow">{icons.arrowRight}</span>
    </Link>
  );
}

/* ── Category distribution bar ──────────────────────────── */
function DistributionBar({ items, total }: { items: { label: string; count: number; color: string }[]; total: number }) {
  if (total === 0) return <div style={{ color: "var(--color-muted)", fontSize: 13, padding: "12px 0" }}>Sem dados</div>;
  return (
    <div className="dash-distribution">
      <div className="dash-distribution__bar">
        {items.map((item) => (
          <div
            key={item.label}
            className="dash-distribution__segment"
            style={{ width: `${Math.max((item.count / total) * 100, 2)}%`, background: item.color }}
            title={`${item.label}: ${item.count}`}
          />
        ))}
      </div>
      <div className="dash-distribution__legend">
        {items.map((item) => (
          <div key={item.label} className="dash-distribution__legend-item">
            <span className="dash-distribution__dot" style={{ background: item.color }} />
            <span className="dash-distribution__legend-label">{item.label}</span>
            <span className="dash-distribution__legend-value">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Health indicator ────────────────────────────────────── */
function HealthItem({ label, ok, detail }: { label: string; ok: boolean; detail: string }) {
  return (
    <div className="dash-health-item">
      <span className={`dash-health-item__icon ${ok ? "dash-health-item__icon--ok" : "dash-health-item__icon--warn"}`}>
        {ok ? icons.check : icons.warning}
      </span>
      <span className="dash-health-item__label">{label}</span>
      <span className="dash-health-item__detail">{detail}</span>
    </div>
  );
}

/* ════════════════════════════════════════════════════════ */

export default function AdminDashboard() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [stores, setStores] = useState<StoreUnit[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productPages, setProductPages] = useState<ProductPage[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [tagCount, setTagCount] = useState(0);
  const [authorCount, setAuthorCount] = useState(0);
  const [partnerCount, setPartnerCount] = useState(0);
  const [clientCount, setClientCount] = useState(0);
  const [bannerCount, setBannerCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [analyticsPeriod, setAnalyticsPeriod] = useState<string>("30");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");

  /* Analytics state */
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [viewsByDay, setViewsByDay] = useState<ViewsByDay[]>([]);
  const [topPages, setTopPages] = useState<TopPage[]>([]);
  const [devices, setDevices] = useState<DeviceBreakdown[]>([]);
  const [browsers, setBrowsers] = useState<BrowserBreakdown[]>([]);
  const [referrers, setReferrers] = useState<ReferrerBreakdown[]>([]);
  const [hourly, setHourly] = useState<ViewsByHour[]>([]);
  const [formFunnel, setFormFunnel] = useState<FormFunnelItem[]>([]);
  const [formByDay, setFormByDay] = useState<FormEventsByDay[]>([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [p, s, prods, pages, partners, clients, banners, cats, tags, authors] = await Promise.all([
        fetchAllPosts(), fetchAllStores(), fetchAllProducts(), fetchAllProductPages(),
        fetchAllPartners(), fetchAllClients(), fetchAllBanners(),
        fetchAllCategories(), fetchAllTags(), fetchAllAuthors(),
      ]);
      setPosts(p);
      setStores(s);
      setProducts(prods);
      setProductPages(pages);
      setCategories(cats);
      setTagCount(tags.length);
      setAuthorCount(authors.length);
      setPartnerCount(partners.length);
      setClientCount(clients.length);
      setBannerCount(banners.length);
    } catch {
      sileo.error({ title: "Erro ao carregar dados", description: "Não foi possível buscar os dados do dashboard." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* Analytics loading */
  const buildPeriodFilter = useCallback((): PeriodFilter => {
    if (analyticsPeriod === "today") return { today: true };
    if (analyticsPeriod === "custom") {
      return { from: customFrom || undefined, to: customTo || undefined };
    }
    return { days: Number(analyticsPeriod) };
  }, [analyticsPeriod, customFrom, customTo]);

  const loadAnalytics = useCallback(async (period: PeriodFilter) => {
    setAnalyticsLoading(true);
    try {
      const [pv, form] = await Promise.all([
        fetchPageViewAnalytics(period),
        fetchFormAnalytics(period),
      ]);
      setSummary(pv.summary);
      setViewsByDay(pv.viewsByDay);
      setTopPages(pv.topPages);
      setDevices(pv.devices);
      setBrowsers(pv.browsers);
      setReferrers(pv.referrers);
      setHourly(pv.hourly);
      setFormFunnel(form.funnel);
      setFormByDay(form.byDay);
    } catch {
      // analytics may fail if table doesn't exist yet — silently ignore
    } finally {
      setAnalyticsLoading(false);
    }
  }, []);

  useEffect(() => { loadAnalytics(buildPeriodFilter()); }, [loadAnalytics, buildPeriodFilter]);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const result = await seedAll();
      sileo.success({
        title: "Banco populado!",
        description: `${result.posts} artigos e ${result.stores} unidades sincronizados.`,
      });
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao popular banco", description: String(err) });
    } finally {
      setSeeding(false);
    }
  };

  /* ── Export full report as CSV ─────────────────────────── */
  const handleExportReport = () => {
    const today = new Date().toISOString().split("T")[0];
    const publishedPosts = posts.filter((p) => p.publishedAt);
    const draftPosts = posts.filter((p) => !p.publishedAt);
    const stByState = stores.reduce<Record<string, number>>((acc, s) => {
      acc[s.state] = (acc[s.state] || 0) + 1; return acc;
    }, {});
    const postsByCat = posts.reduce<Record<string, number>>((acc, p) => {
      const c = p.category || "Sem categoria"; acc[c] = (acc[c] || 0) + 1; return acc;
    }, {});
    const postsByMonth = posts.reduce<Record<string, number>>((acc, p) => {
      if (!p.publishedAt) return acc;
      const d = new Date(p.publishedAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      acc[key] = (acc[key] || 0) + 1; return acc;
    }, {});

    const lines: string[][] = [
      ["Seção", "Métrica", "Valor"],
      // Content
      ["Blog", "Total de artigos", String(posts.length)],
      ["Blog", "Publicados", String(publishedPosts.length)],
      ["Blog", "Rascunhos", String(draftPosts.length)],
      ["Blog", "Categorias", String(categories.length)],
      ["Blog", "Tags", String(tagCount)],
      ["Blog", "Autores", String(authorCount)],
      ...Object.entries(postsByCat).sort(([,a],[,b]) => b - a).map(([cat, n]) => ["Blog", `Artigos em "${cat}"`, String(n)]),
      ...Object.entries(postsByMonth).sort(([a],[b]) => b.localeCompare(a)).map(([month, n]) => ["Blog", `Artigos em ${month}`, String(n)]),
      // Stores
      ["Lojas", "Total de unidades", String(stores.length)],
      ["Lojas", "Ativas", String(activeStores.length)],
      ["Lojas", "Em breve", String(comingSoonStores.length)],
      ["Lojas", "Estados cobertos", String(states.length)],
      ...Object.entries(stByState).sort(([,a],[,b]) => b - a).map(([st, n]) => ["Lojas", `Unidades em ${st}`, String(n)]),
      // Products
      ["Produtos", "Total", String(products.length)],
      ["Produtos", "Ativos", String(activeProducts.length)],
      ["Produtos", "Inativos", String(inactiveProducts.length)],
      ["Produtos", "Com link e-commerce", String(productsWithLink)],
      ["Produtos", "Páginas de produto", String(productPages.length)],
      ...brandList.map(([brand, n]) => ["Produtos", `Marca: ${brand}`, String(n)]),
      // Site assets
      ["Site", "Banners hero", String(bannerCount)],
      ["Site", "Parceiros", String(partnerCount)],
      ["Site", "Clientes", String(clientCount)],
    ];

    // Analytics
    if (summary) {
      lines.push(
        ["Analytics", "Total de views", String(summary.totalViews)],
        ["Analytics", "Sessões únicas", String(summary.uniqueSessions)],
        ["Analytics", "Tempo médio (ms)", String(summary.avgDurationMs)],
        ["Analytics", "Views hoje", String(summary.todayViews)],
        ["Analytics", "Views ontem", String(summary.yesterdayViews)],
      );
    }
    topPages.forEach((p) => lines.push(["Analytics", `Top página: ${p.path}`, String(p.views)]));
    devices.forEach((d) => lines.push(["Analytics", `Dispositivo: ${d.device}`, String(d.count)]));
    browsers.forEach((b) => lines.push(["Analytics", `Navegador: ${b.browser}`, String(b.count)]));
    referrers.forEach((r) => lines.push(["Analytics", `Referrer: ${r.referrer}`, String(r.count)]));

    // Form funnel
    formFunnel.forEach((f) => {
      lines.push(
        ["Formulários", `${f.form_name} — Abriram`, String(f.views)],
        ["Formulários", `${f.form_name} — Preencheram`, String(f.starts)],
        ["Formulários", `${f.form_name} — Enviaram`, String(f.submits)],
        ["Formulários", `${f.form_name} — Taxa conversão`, f.views > 0 ? `${Math.round((f.submits / f.views) * 100)}%` : "0%"],
      );
    });

    const csv = lines.map((l) => l.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `relatorio-fast-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    sileo.success({ title: "Relatório exportado!", description: "O CSV completo foi baixado." });
  };

  /* ── Derived metrics ──────────────────────────────────── */
  const activeStores = useMemo(() => stores.filter((s) => !s.comingSoon), [stores]);
  const comingSoonStores = useMemo(() => stores.filter((s) => s.comingSoon), [stores]);
  const states = useMemo(() => [...new Set(stores.map((s) => s.state))], [stores]);
  const activeProducts = useMemo(() => products.filter((p) => p.active), [products]);
  const inactiveProducts = useMemo(() => products.filter((p) => !p.active), [products]);
  const activePages = useMemo(() => productPages.filter((p) => p.active), [productPages]);
  const recentPosts = useMemo(() => posts.slice(0, 5), [posts]);
  const featuredPosts = useMemo(() => posts.filter((p) => p.featured), [posts]);
  const recentStores = useMemo(() => stores.slice(0, 5), [stores]);

  /* Product category distribution */
  const productCategoryColors: Record<string, string> = {
    "steel-frame": "#3B82F6", drywall: "#10B981", forros: "#8B5CF6",
    acustica: "#F59E0B", pisos: "#EF4444", esquadrias: "#06B6D4",
    quartzolit: "#EC4899", outros: "#6B7280",
  };
  const productCategoryLabels: Record<string, string> = {
    "steel-frame": "Steel Frame", drywall: "Drywall", forros: "Forros",
    acustica: "Acústica", pisos: "Pisos", esquadrias: "Esquadrias",
    quartzolit: "Quartzolit", outros: "Outros",
  };
  const productsByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => { const c = p.categorySlug || "outros"; map[c] = (map[c] || 0) + 1; });
    return Object.entries(map)
      .map(([key, count]) => ({
        label: productCategoryLabels[key] || key,
        count,
        color: productCategoryColors[key] || "#6B7280",
      }))
      .sort((a, b) => b.count - a.count);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  /* Product pages by parent category */
  const pagesByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    productPages.forEach((p) => { const c = p.parentCategory || "outros"; map[c] = (map[c] || 0) + 1; });
    return Object.entries(map)
      .map(([key, count]) => ({
        label: productCategoryLabels[key] || key,
        count,
        color: productCategoryColors[key] || "#6B7280",
      }))
      .sort((a, b) => b.count - a.count);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productPages]);

  /* Brands */
  const brandList = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => { if (p.brand) map[p.brand] = (map[p.brand] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [products]);

  /* Store states */
  const storesByState = useMemo(() => {
    const map: Record<string, number> = {};
    stores.forEach((s) => { map[s.state] = (map[s.state] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [stores]);

  /* Posts by category */
  const postsByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    posts.forEach((p) => { const c = p.category || "Sem categoria"; map[c] = (map[c] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [posts]);

  /* E-commerce products with link */
  const productsWithLink = useMemo(() => products.filter((p) => p.ecommerceUrl).length, [products]);

  /* Health checks */
  const healthChecks = useMemo(() => [
    { label: "Artigos no blog",    ok: posts.length > 0,          detail: posts.length > 0 ? `${posts.length} publicados` : "Nenhum artigo" },
    { label: "Unidades ativas",    ok: activeStores.length > 0,   detail: activeStores.length > 0 ? `${activeStores.length} unidades` : "Nenhuma loja ativa" },
    { label: "Produtos cadastrados", ok: products.length > 0,     detail: products.length > 0 ? `${products.length} produtos` : "Catálogo vazio" },
    { label: "Páginas de produto", ok: productPages.length > 0,   detail: productPages.length > 0 ? `${productPages.length} páginas` : "Nenhuma página" },
    { label: "Banners hero",       ok: bannerCount > 0,           detail: bannerCount > 0 ? `${bannerCount} banners` : "Nenhum banner" },
    { label: "Parceiros",          ok: partnerCount > 0,          detail: partnerCount > 0 ? `${partnerCount} parceiros` : "Nenhum parceiro" },
  ], [posts.length, activeStores.length, products.length, productPages.length, bannerCount, partnerCount]);

  if (loading) {
    return <div className="admin-loading">Carregando dashboard…</div>;
  }

  return (
    <div className="dash">
      {/* ── Header ──────────────────────────────────────── */}
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Dashboard</h1>
          <p className="admin-page-header__subtitle">
            Visão geral do conteúdo do site Fast Sistemas Construtivos
          </p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--outline" onClick={handleExportReport} title="Exportar relatório completo em CSV">
            {icons.download} Exportar relatório
          </button>
          <button className="admin-btn admin-btn--outline" onClick={() => load()} title="Atualizar dados">
            {icons.refresh} Atualizar
          </button>
          <button className="admin-btn admin-btn--outline" onClick={handleSeed} disabled={seeding}>
            {icons.seed} {seeding ? "Populando…" : "Popular banco"}
          </button>
        </div>
      </div>

      {/* ── Row 1: Primary KPIs ─────────────────────────── */}
      <div className="dash-grid dash-grid--4">
        <DashStat icon={icons.article} value={posts.length} label="Artigos" color="brand" href="/admin/blog" />
        <DashStat icon={icons.store} value={activeStores.length} label="Lojas ativas" color="blue" href="/admin/unidades" />
        <DashStat icon={icons.product} value={activeProducts.length} label="Produtos ativos" color="green" href="/admin/produtos" />
        <DashStat icon={icons.pages} value={activePages.length} label="Páginas produto" color="amber" href="/admin/paginas-produto" />
      </div>

      {/* ── Row 2: Secondary KPIs ───────────────────────── */}
      <div className="dash-grid dash-grid--4" style={{ marginTop: 0 }}>
        <DashStat icon={icons.banner} value={bannerCount} label="Banners hero" color="amber" href="/admin/banners" />
        <DashStat icon={icons.partner} value={partnerCount} label="Parceiros" color="blue" href="/admin/parceiros" />
        <DashStat icon={icons.client} value={clientCount} label="Clientes" color="green" href="/admin/clientes" />
        <DashStat icon={icons.map} value={states.length} label="Estados cobertos" color="brand" href="/admin/unidades" />
      </div>

      {/* ── Analytics Section ───────────────────────────── */}
      <div className="dash-section-header">
        <div className="dash-section-header__left">
          <h2 className="dash-section-header__title">{icons.trending} Analytics do site</h2>
          <p className="dash-section-header__sub">Dados reais de acessos e comportamento dos visitantes</p>
        </div>
        <div className="dash-section-header__right">
          <select
            className="dash-period-select"
            value={analyticsPeriod}
            onChange={(e) => setAnalyticsPeriod(e.target.value)}
          >
            <option value="today">Hoje</option>
            <option value="7">Últimos 7 dias</option>
            <option value="14">Últimos 14 dias</option>
            <option value="30">Últimos 30 dias</option>
            <option value="90">Últimos 90 dias</option>
            <option value="0">Todo o período</option>
            <option value="custom">Personalizado</option>
          </select>
          {analyticsPeriod === "custom" && (
            <div className="dash-period-custom">
              <input
                type="date"
                className="dash-period-date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                max={customTo || undefined}
              />
              <span className="dash-period-sep">até</span>
              <input
                type="date"
                className="dash-period-date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                min={customFrom || undefined}
              />
            </div>
          )}
        </div>
      </div>

      {/* Analytics KPI row */}
      {summary && (
        <div className="dash-grid dash-grid--4" style={{ marginTop: 0 }}>
          <DashStat icon={icons.eye} value={summary.totalViews.toLocaleString("pt-BR")} label={analyticsPeriod === "today" ? "Views (hoje)" : analyticsPeriod !== "0" && analyticsPeriod !== "custom" ? `Views (${analyticsPeriod}d)` : "Views"} color="brand" />
          <DashStat icon={icons.users} value={summary.uniqueSessions.toLocaleString("pt-BR")} label="Sessões únicas" color="blue" />
          <DashStat icon={icons.clock} value={formatDuration(summary.avgDurationMs)} label="Tempo médio na página" color="green" />
          <DashStat icon={icons.trending} value={summary.todayViews.toLocaleString("pt-BR")} label={`Hoje${summary.yesterdayViews > 0 ? ` (ontem: ${summary.yesterdayViews})` : ""}`} color="amber" />
        </div>
      )}

      {analyticsLoading ? (
        <div className="admin-loading" style={{ minHeight: 200 }}>Carregando analytics…</div>
      ) : (viewsByDay.length > 0 || topPages.length > 0) ? (
        <>
          {/* Views over time chart */}
          <div className="dash-grid dash-grid--2">
            <div className="dash-card">
              <div className="dash-card__header">
                <h3 className="dash-card__title">Visualizações por dia</h3>
                <span className="dash-card__badge">{summary ? summary.totalViews.toLocaleString("pt-BR") : viewsByDay.reduce((s, d) => s + d.views, 0)} total</span>
              </div>
              <div className="dash-chart-wrap">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={viewsByDay} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                    <defs>
                      <linearGradient id="gradViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={CHART_COLORS.brand} stopOpacity={0.25} />
                        <stop offset="95%" stopColor={CHART_COLORS.brand} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gradSessions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={CHART_COLORS.blue} stopOpacity={0.15} />
                        <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="date" tickFormatter={formatDateShort} tick={{ fontSize: 11 }} stroke="var(--color-muted)" />
                    <YAxis tick={{ fontSize: 11 }} stroke="var(--color-muted)" allowDecimals={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="views" name="Views" stroke={CHART_COLORS.brand} fill="url(#gradViews)" strokeWidth={2} />
                    <Area type="monotone" dataKey="uniqueSessions" name="Sessões" stroke={CHART_COLORS.blue} fill="url(#gradSessions)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Hourly pattern */}
            <div className="dash-card">
              <div className="dash-card__header">
                <h3 className="dash-card__title">Acessos por hora do dia</h3>
                <span className="dash-card__badge">Padrão de uso</span>
              </div>
              <div className="dash-chart-wrap">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={hourly} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="hour" tickFormatter={(h) => `${h}h`} tick={{ fontSize: 11 }} stroke="var(--color-muted)" />
                    <YAxis tick={{ fontSize: 11 }} stroke="var(--color-muted)" allowDecimals={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="views" name="Views" fill={CHART_COLORS.brand} radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* ── Form Funnel Section ──────────────────────────── */}
          {(formFunnel.length > 0 || formByDay.length > 0) && (
            <>
              <div className="dash-section-header" style={{ marginTop: 8 }}>
                <div className="dash-section-header__left">
                  <h2 className="dash-section-header__title">{icons.formIcon} Funil de formulários</h2>
                  <p className="dash-section-header__sub">Aberturas, inícios de preenchimento e envios</p>
                </div>
              </div>

              {/* Form funnel KPIs */}
              {(() => {
                const totalViews = formFunnel.reduce((s, f) => s + f.views, 0);
                const totalStarts = formFunnel.reduce((s, f) => s + f.starts, 0);
                const totalSubmits = formFunnel.reduce((s, f) => s + f.submits, 0);
                const startRate = totalViews > 0 ? Math.round((totalStarts / totalViews) * 100) : 0;
                const submitRate = totalViews > 0 ? Math.round((totalSubmits / totalViews) * 100) : 0;
                const dropoffs = totalStarts - totalSubmits;
                return (
                  <div className="dash-grid dash-grid--4" style={{ marginTop: 0 }}>
                    <DashStat icon={icons.eye} value={totalViews.toLocaleString("pt-BR")} label="Abriram o formulário" color="brand" />
                    <DashStat icon={icons.edit} value={`${totalStarts.toLocaleString("pt-BR")} (${startRate}%)`} label="Começaram a preencher" color="blue" />
                    <DashStat icon={icons.check} value={`${totalSubmits.toLocaleString("pt-BR")} (${submitRate}%)`} label="Enviaram" color="green" />
                    <DashStat icon={icons.warning} value={dropoffs.toLocaleString("pt-BR")} label="Abandonaram" color="amber" />
                  </div>
                );
              })()}

              <div className="dash-grid dash-grid--2">
                {/* Funnel bar per form */}
                <div className="dash-card">
                  <div className="dash-card__header">
                    <h3 className="dash-card__title">Funil por formulário</h3>
                  </div>
                  <div className="dash-chart-wrap">
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={formFunnel} margin={{ top: 4, right: 4, bottom: 0, left: -10 }} layout="vertical" barCategoryGap="20%">
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                        <XAxis type="number" tick={{ fontSize: 11 }} stroke="var(--color-muted)" allowDecimals={false} />
                        <YAxis type="category" dataKey="form_name" tick={{ fontSize: 11 }} stroke="var(--color-muted)" width={120} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar dataKey="views" name="Abriram" fill={CHART_COLORS.brand} radius={[0, 3, 3, 0]} />
                        <Bar dataKey="starts" name="Preencheram" fill={CHART_COLORS.blue} radius={[0, 3, 3, 0]} />
                        <Bar dataKey="submits" name="Enviaram" fill={CHART_COLORS.green} radius={[0, 3, 3, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Form events over time */}
                <div className="dash-card">
                  <div className="dash-card__header">
                    <h3 className="dash-card__title">Eventos de form por dia</h3>
                    <span className="dash-card__badge">{formByDay.reduce((s, d) => s + d.submits, 0)} envios</span>
                  </div>
                  <div className="dash-chart-wrap">
                    <ResponsiveContainer width="100%" height={260}>
                      <AreaChart data={formByDay} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                        <defs>
                          <linearGradient id="gradFormViews" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={CHART_COLORS.brand} stopOpacity={0.2} />
                            <stop offset="95%" stopColor={CHART_COLORS.brand} stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="gradFormStarts" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={CHART_COLORS.blue} stopOpacity={0.15} />
                            <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="gradFormSubmits" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={CHART_COLORS.green} stopOpacity={0.2} />
                            <stop offset="95%" stopColor={CHART_COLORS.green} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="date" tickFormatter={formatDateShort} tick={{ fontSize: 11 }} stroke="var(--color-muted)" />
                        <YAxis tick={{ fontSize: 11 }} stroke="var(--color-muted)" allowDecimals={false} />
                        <Tooltip content={<ChartTooltip />} />
                        <Area type="monotone" dataKey="views" name="Abriram" stroke={CHART_COLORS.brand} fill="url(#gradFormViews)" strokeWidth={2} />
                        <Area type="monotone" dataKey="starts" name="Preencheram" stroke={CHART_COLORS.blue} fill="url(#gradFormStarts)" strokeWidth={2} />
                        <Area type="monotone" dataKey="submits" name="Enviaram" stroke={CHART_COLORS.green} fill="url(#gradFormSubmits)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Per-form conversion table */}
              <div className="dash-card" style={{ marginTop: 0 }}>
                <div className="dash-card__header">
                  <h3 className="dash-card__title">Taxa de conversão por formulário</h3>
                </div>
                <div className="dash-metrics">
                  <div className="dash-metric-row dash-metric-row--sub-header">
                    <span className="dash-metric-row__label" style={{ flex: 2 }}>Formulário</span>
                    <span className="dash-metric-row__value">Abriram</span>
                    <span className="dash-metric-row__value">Preencheram</span>
                    <span className="dash-metric-row__value">Enviaram</span>
                    <span className="dash-metric-row__value">Conversão</span>
                  </div>
                  {formFunnel.map((f) => (
                    <div key={f.form_name} className="dash-metric-row">
                      <span className="dash-metric-row__label" style={{ flex: 2 }}>{f.form_name}</span>
                      <span className="dash-metric-row__value">{f.views}</span>
                      <span className="dash-metric-row__value">{f.starts}</span>
                      <span className="dash-metric-row__value dash-metric-row__value--green">{f.submits}</span>
                      <span className="dash-metric-row__value" style={{ fontWeight: 600 }}>
                        {f.views > 0 ? `${Math.round((f.submits / f.views) * 100)}%` : "—"}
                      </span>
                    </div>
                  ))}
                  {formFunnel.length === 0 && (
                    <div style={{ color: "var(--color-muted)", fontSize: 13, padding: "12px 0" }}>Sem dados de formulário ainda</div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Top pages + Devices + Browsers + Referrers */}
          <div className="dash-grid dash-grid--3">
            {/* Top pages */}
            <div className="dash-card">
              <div className="dash-card__header">
                <h3 className="dash-card__title">Páginas mais acessadas</h3>
              </div>
              <div className="dash-metrics">
                {topPages.map((page) => (
                  <div key={page.path} className="dash-metric-row">
                    <span className="dash-metric-row__label" style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={page.path}>
                      {page.path}
                    </span>
                    <span className="dash-metric-row__value" style={{ whiteSpace: "nowrap", marginLeft: 8 }}>
                      {page.views} <span style={{ fontSize: 10, color: "var(--color-muted)", fontWeight: 400 }}>({formatDuration(page.avgDuration)})</span>
                    </span>
                  </div>
                ))}
                {topPages.length === 0 && (
                  <div style={{ color: "var(--color-muted)", fontSize: 13, padding: "12px 0" }}>Sem dados</div>
                )}
              </div>
            </div>

            {/* Devices + Browsers pie */}
            <div className="dash-card">
              <div className="dash-card__header">
                <h3 className="dash-card__title">Dispositivos</h3>
              </div>
              {devices.length > 0 ? (
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <ResponsiveContainer width={120} height={120}>
                    <PieChart>
                      <Pie data={devices} dataKey="count" nameKey="device" cx="50%" cy="50%" outerRadius={50} innerRadius={30} strokeWidth={0}>
                        {devices.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="dash-distribution__legend" style={{ flexDirection: "column" }}>
                    {devices.map((d, i) => (
                      <div key={d.device} className="dash-distribution__legend-item">
                        <span className="dash-distribution__dot" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                        <span className="dash-distribution__legend-label" style={{ textTransform: "capitalize" }}>{d.device}</span>
                        <span className="dash-distribution__legend-value">{d.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ color: "var(--color-muted)", fontSize: 13, padding: "12px 0" }}>Sem dados</div>
              )}

              {/* Browsers inline */}
              {browsers.length > 0 && (
                <>
                  <div className="dash-metric-divider" style={{ marginTop: 16 }} />
                  <div className="dash-card__header" style={{ marginTop: 8 }}>
                    <h3 className="dash-card__title" style={{ fontSize: 13 }}>Navegadores</h3>
                  </div>
                  <div className="dash-metrics">
                    {browsers.map((b) => (
                      <div key={b.browser} className="dash-metric-row dash-metric-row--sub">
                        <span className="dash-metric-row__label">{b.browser}</span>
                        <span className="dash-metric-row__value">{b.count}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Referrers */}
            <div className="dash-card">
              <div className="dash-card__header">
                <h3 className="dash-card__title">Origem do tráfego</h3>
              </div>
              <div className="dash-metrics">
                {referrers.map((r) => (
                  <div key={r.referrer} className="dash-metric-row">
                    <span className="dash-metric-row__label" style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {r.referrer}
                    </span>
                    <span className="dash-metric-row__value">{r.count}</span>
                  </div>
                ))}
                {referrers.length === 0 && (
                  <div style={{ color: "var(--color-muted)", fontSize: 13, padding: "12px 0" }}>Sem dados</div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="dash-card" style={{ textAlign: "center", padding: 32, color: "var(--color-muted)", fontSize: 13 }}>
          <p style={{ marginBottom: 8 }}>Nenhum dado de analytics ainda.</p>
          <p>Os dados aparecerão automaticamente quando visitantes acessarem o site.</p>
        </div>
      )}

      {/* ── Row 3: Distribution + Quick Actions ─────────── */}
      <div className="dash-grid dash-grid--3">
        {/* Products by category */}
        <div className="dash-card">
          <div className="dash-card__header">
            <h3 className="dash-card__title">Produtos por categoria</h3>
            <span className="dash-card__badge">{products.length} total</span>
          </div>
          <DistributionBar items={productsByCategory} total={products.length} />
        </div>

        {/* Pages by category */}
        <div className="dash-card">
          <div className="dash-card__header">
            <h3 className="dash-card__title">Páginas por categoria</h3>
            <span className="dash-card__badge">{productPages.length} total</span>
          </div>
          <DistributionBar items={pagesByCategory} total={productPages.length} />
        </div>

        {/* Quick actions */}
        <div className="dash-card">
          <div className="dash-card__header">
            <h3 className="dash-card__title">Acesso rápido</h3>
          </div>
          <div className="dash-quick-actions">
            <QuickAction icon={icons.article} label="Novo artigo" href="/admin/blog" />
            <QuickAction icon={icons.product} label="Novo produto" href="/admin/produtos" />
            <QuickAction icon={icons.pages} label="Nova página" href="/admin/paginas-produto" />
            <QuickAction icon={icons.banner} label="Novo banner" href="/admin/banners" />
            <QuickAction icon={icons.settings} label="Configurações" href="/admin/configuracoes" />
          </div>
        </div>
      </div>

      {/* ── Row 4: Blog metrics + Brands + Health ───────── */}
      <div className="dash-grid dash-grid--3">
        {/* Blog metrics */}
        <div className="dash-card">
          <div className="dash-card__header">
            <h3 className="dash-card__title">Blog</h3>
            <Link href="/admin/blog" className="dash-card__link">Ver tudo {icons.arrowRight}</Link>
          </div>
          <div className="dash-metrics">
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Artigos publicados</span>
              <span className="dash-metric-row__value">{posts.length}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Artigos em destaque</span>
              <span className="dash-metric-row__value">{featuredPosts.length}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Categorias</span>
              <span className="dash-metric-row__value">{categories.length}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Tags</span>
              <span className="dash-metric-row__value">{tagCount}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Autores</span>
              <span className="dash-metric-row__value">{authorCount}</span>
            </div>
            {postsByCategory.length > 0 && (
              <>
                <div className="dash-metric-divider" />
                <div className="dash-metric-row dash-metric-row--sub-header">
                  <span className="dash-metric-row__label">Por categoria</span>
                </div>
                {postsByCategory.map(([cat, count]) => (
                  <div key={cat} className="dash-metric-row dash-metric-row--sub">
                    <span className="dash-metric-row__label">{cat}</span>
                    <span className="dash-metric-row__value">{count}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Brands + E-commerce */}
        <div className="dash-card">
          <div className="dash-card__header">
            <h3 className="dash-card__title">Catálogo</h3>
            <Link href="/admin/produtos" className="dash-card__link">Ver tudo {icons.arrowRight}</Link>
          </div>
          <div className="dash-metrics">
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Total de produtos</span>
              <span className="dash-metric-row__value">{products.length}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Ativos</span>
              <span className="dash-metric-row__value dash-metric-row__value--green">{activeProducts.length}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Inativos</span>
              <span className="dash-metric-row__value dash-metric-row__value--amber">{inactiveProducts.length}</span>
            </div>
            <div className="dash-metric-row">
              <span className="dash-metric-row__label">Com link e‑commerce</span>
              <span className="dash-metric-row__value">{productsWithLink}</span>
            </div>
            {brandList.length > 0 && (
              <>
                <div className="dash-metric-divider" />
                <div className="dash-metric-row dash-metric-row--sub-header">
                  <span className="dash-metric-row__label">Marcas principais</span>
                </div>
                {brandList.map(([brand, count]) => (
                  <div key={brand} className="dash-metric-row dash-metric-row--sub">
                    <span className="dash-metric-row__label">{brand}</span>
                    <span className="dash-metric-row__value">{count}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Health check */}
        <div className="dash-card">
          <div className="dash-card__header">
            <h3 className="dash-card__title">Saúde do conteúdo</h3>
          </div>
          <div className="dash-health">
            {healthChecks.map((h) => (
              <HealthItem key={h.label} {...h} />
            ))}
          </div>
          {/* Store coverage */}
          {storesByState.length > 0 && (
            <>
              <div className="dash-metric-divider" style={{ marginTop: 16 }} />
              <div className="dash-card__header" style={{ marginTop: 12 }}>
                <h3 className="dash-card__title" style={{ fontSize: 13 }}>Lojas por estado</h3>
                <span className="dash-card__badge">{stores.length} total</span>
              </div>
              <div className="dash-metrics">
                {storesByState.map(([state, count]) => (
                  <div key={state} className="dash-metric-row dash-metric-row--sub">
                    <span className="dash-metric-row__label">{state}</span>
                    <span className="dash-metric-row__value">{count}</span>
                  </div>
                ))}
                {comingSoonStores.length > 0 && (
                  <div className="dash-metric-row dash-metric-row--sub">
                    <span className="dash-metric-row__label" style={{ fontStyle: "italic" }}>Em breve</span>
                    <span className="dash-metric-row__value dash-metric-row__value--amber">{comingSoonStores.length}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Row 5: Recent tables ────────────────────────── */}
      <div className="dash-grid dash-grid--2">
        {/* Recent articles */}
        <div className="admin-table-wrapper">
          <div className="admin-table-toolbar">
            <div className="admin-table-toolbar__left">
              <strong style={{ fontSize: 14, color: "var(--color-dark)" }}>Artigos recentes</strong>
            </div>
            <div className="admin-table-toolbar__right">
              <Link href="/admin/blog" className="admin-btn admin-btn--ghost admin-btn--sm">Ver todos →</Link>
            </div>
          </div>
          <table className="admin-table">
            <thead><tr><th>Título</th><th>Categoria</th><th>Data</th></tr></thead>
            <tbody>
              {recentPosts.map((post) => (
                <tr key={post.slug}>
                  <td>
                    <div className="admin-table__cell-main">
                      <Link href={`/admin/blog/${post.slug}`} style={{ color: "inherit" }}>{post.title}</Link>
                    </div>
                  </td>
                  <td><span className="admin-badge admin-badge--gray">{post.category}</span></td>
                  <td style={{ whiteSpace: "nowrap", color: "var(--color-muted)", fontSize: 13 }}>{formatDateBR(post.publishedAt)}</td>
                </tr>
              ))}
              {recentPosts.length === 0 && (
                <tr><td colSpan={3} style={{ textAlign: "center", color: "var(--color-muted)", padding: 24 }}>Nenhum artigo ainda.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Recent stores */}
        <div className="admin-table-wrapper">
          <div className="admin-table-toolbar">
            <div className="admin-table-toolbar__left">
              <strong style={{ fontSize: 14, color: "var(--color-dark)" }}>Unidades recentes</strong>
            </div>
            <div className="admin-table-toolbar__right">
              <Link href="/admin/unidades" className="admin-btn admin-btn--ghost admin-btn--sm">Ver todas →</Link>
            </div>
          </div>
          <table className="admin-table">
            <thead><tr><th>Loja</th><th>Estado</th><th>Status</th></tr></thead>
            <tbody>
              {recentStores.map((store) => (
                <tr key={store.id}>
                  <td>
                    <div className="admin-table__cell-main">
                      <Link href={`/admin/unidades/${store.id}`} style={{ color: "inherit" }}>{store.name}</Link>
                    </div>
                    <div className="admin-table__cell-sub">{store.city}</div>
                  </td>
                  <td><span className="admin-badge admin-badge--gray">{store.state}</span></td>
                  <td>
                    {store.comingSoon ? (
                      <span className="admin-badge admin-badge--amber"><span className="admin-badge__dot" /> Em breve</span>
                    ) : (
                      <span className="admin-badge admin-badge--green"><span className="admin-badge__dot" /> Ativa</span>
                    )}
                  </td>
                </tr>
              ))}
              {recentStores.length === 0 && (
                <tr><td colSpan={3} style={{ textAlign: "center", color: "var(--color-muted)", padding: 24 }}>Nenhuma unidade ainda.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
