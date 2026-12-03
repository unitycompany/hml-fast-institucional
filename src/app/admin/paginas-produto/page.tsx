"use client";

/* ────────────────────────────────────────────────────────
   Admin — Product Pages management (FULL FIELDS)
   Hero / Stats / Company / Featured / Benefits / Gallery /
   Advantages / Carousel products (even count: 2-4-6-8-10)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import ImageUpload from "../_components/ImageUpload";
import {
  fetchAllProductPages,
  createProductPage,
  updateProductPage,
  deleteProductPage,
  fetchPageProducts,
  setPageProducts,
} from "../_services/productPagesService";
import { fetchAllProducts } from "../_services/productsService";
import { slugify } from "../_utils/slugify";
import type { ProductPage, Product, ProductBenefit, ProductGalleryItem, ProductAdvantage } from "../_types";

/* ── Icons ───────────────────────────────────────────────── */
const ClipboardIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" /><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" /><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" /></svg>);
const HomeIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l9-9 9 9" /><path d="M5 10v10a1 1 0 001 1h3v-6h6v6h3a1 1 0 001-1V10" /></svg>);
const ChartIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="12" width="4" height="8" rx="1" /><rect x="10" y="8" width="4" height="12" rx="1" /><rect x="17" y="4" width="4" height="16" rx="1" /></svg>);
const BuildingIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22V12h6v10M9 6h.01M15 6h.01M9 10h.01M15 10h.01" /></svg>);
const StarIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>);
const CheckCircleIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9 12l2 2 4-4" /></svg>);
const ImageIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>);
const TrophyIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4a2 2 0 01-2-2V5h4M18 9h2a2 2 0 002-2V5h-4M4 5h16v4a6 6 0 01-6 6h-4a6 6 0 01-6-6V5z" /><path d="M12 15v3M8 21h8M10 18h4" /></svg>);
const GridIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>);
const TrashIcon = (<svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 4h9M5 4V2.5h4V4M3.5 4v8a1 1 0 001 1h5a1 1 0 001-1V4" /></svg>);
const EditIcon = (<svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 2.5l3 3L4.5 12.5H1.5v-3l7-7z" /></svg>);
const WarningIcon = (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><path d="M12 9v4M12 17h.01" /></svg>);
const PackageIcon = (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></svg>);
const EmptyPageIcon = (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></svg>);

const PARENT_CATEGORIES = [
  { value: "drywall", label: "Drywall" },
  { value: "steel-frame", label: "Steel Frame" },
  { value: "forros-acusticos", label: "Forros Acústicos" },
  { value: "forros-removiveis", label: "Forros Removíveis" },
  { value: "pisos-vinilicos", label: "Pisos Vinílicos" },
  { value: "esquadrias-de-pvc", label: "Esquadrias de PVC" },
  { value: "acustica", label: "Acústica" },
  { value: "quartzolit", label: "Quartzolit" },
];

/* ── Known companies / brands ────────────────────────────── */
const COMPANIES = [
  { name: "Fast Sistemas Construtivos", color: "#D01218", contrastColor: "#FFFFFF", image: "/icon-fast-sistemas-construtivos.svg" },
  { name: "Placo Saint-Gobain", color: "#005EB8", contrastColor: "#FFFFFF", image: "/brands/placo-icon.svg" },
  { name: "Nova Metálica", color: "#179cd7", contrastColor: "#FFFFFF", image: "/brands/nova-metalica-icon.webp" },
  { name: "Isover Saint-Gobain", color: "#ffce16", contrastColor: "#000000", image: "/brands/isover.svg" },
  { name: "Ecophon", color: "#0369a1", contrastColor: "#FFFFFF", image: "/brands/ecophon.svg" },
  { name: "Armstrong Ceilings", color: "#7d5b3f", contrastColor: "#FFFFFF", image: "/brands/armstrong.svg" },
  { name: "Plasbil", color: "#DF030B", contrastColor: "#FFFFFF", image: "/brands/plasbil-icon.svg" },
  { name: "EcoFiber", color: "#76B82A", contrastColor: "#FFFFFF", image: "/brands/ecofiber-icon.webp" },
  { name: "Brasilit", color: "#003DA5", contrastColor: "#FFFFFF", image: "" },
  { name: "Quartzolit", color: "#E30613", contrastColor: "#FFFFFF", image: "" },
];

/* ── Known benefit icon names (Phosphor) ─────────────────── */
const BENEFIT_ICONS = [
  "PackageIcon", "CompassToolIcon", "WrenchIcon", "PuzzlePieceIcon",
  "StackIcon", "LightningIcon", "GearIcon", "ArrowsOutIcon",
  "PaintBrushIcon", "SunIcon", "DropSlashIcon", "SpeedometerIcon",
  "ClockIcon", "SpeakerSimpleSlashIcon", "FireIcon", "WallIcon",
  "ShieldCheckIcon", "ThermometerIcon", "LeafIcon", "RecycleIcon",
  "BroomIcon", "CurrencyDollarIcon", "FeatherIcon", "WaveformIcon",
  "ChatsCircleIcon", "ChartLineUpIcon", "LampIcon", "CertificateIcon",
  "BuildingsIcon", "UsersFourIcon", "PercentIcon", "TruckIcon",
  "CubeIcon", "UsersIcon", "PaletteIcon",
];

/* ── tiny helpers ────────────────────────────────────────── */
let _benefitId = Date.now();
const nextBenefitId = () => ++_benefitId;
let _galleryId = Date.now() + 5000;
const nextGalleryId = () => ++_galleryId;

export default function AdminPaginasProdutoPage() {
  const [pages, setPages] = useState<ProductPage[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  /* form state */
  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [form, setForm] = useState<Partial<ProductPage>>({});
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProductPage | null>(null);

  /* ── page-level product counts (preloaded for list) ────── */
  const [pageProductCounts, setPageProductCounts] = useState<Record<number, number>>({});

  const load = useCallback(async () => {
    try {
      const [pgs, prods] = await Promise.all([fetchAllProductPages(), fetchAllProducts()]);
      setPages(pgs);
      setProducts(prods);
      const counts: Record<number, number> = {};
      await Promise.all(
        pgs.map(async (pg) => {
          try {
            const items = await fetchPageProducts(pg.id);
            counts[pg.id] = items.length;
          } catch { counts[pg.id] = 0; }
        }),
      );
      setPageProductCounts(counts);
    } catch {
      sileo.error({ title: "Erro ao carregar", description: "Não foi possível buscar as páginas de produto." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── form helpers ──────────────────────────────────────── */
  const resetForm = () => { setEditingId(null); setForm({}); setSelectedProducts([]); };

  const startNew = () => {
    resetForm();
    setEditingId("__new__");
    setForm({
      title: "", slug: "", parentCategory: "", active: true,
      heroTitleBefore: "", heroTitleImage: "", heroTitleAfter: "",
      heroDescription: "", heroProductImage: "",
      heroStatLabel: "", heroStatDescription: "", heroStatPercentage: 0,
      companyTitle: "", companyImage: "", companyDescription: "",
      companyColor: "#D01218", companyContrastColor: "#FFFFFF",
      featuredProductId: null, featuredProductBadge: "",
      benefits: [], gallery: [], advantages: [],
    });
  };

  const startEdit = async (pg: ProductPage) => {
    setEditingId(pg.id);
    setForm({ ...pg });
    try {
      const prods = await fetchPageProducts(pg.id);
      setSelectedProducts(prods.map((p) => p.id));
    } catch {
      setSelectedProducts([]);
    }
  };

  const setField = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  /* ── Company auto-fill ─────────────────────────────────── */
  const handleCompanySelect = (name: string) => {
    const match = COMPANIES.find((c) => c.name === name);
    if (match) {
      setForm((p) => ({
        ...p,
        companyTitle: match.name,
        companyColor: match.color,
        companyContrastColor: match.contrastColor,
        companyImage: match.image,
      }));
    } else {
      setField("companyTitle", name);
    }
  };

  /* ── Benefits CRUD ─────────────────────────────────────── */
  const addBenefit = () => {
    const b: ProductBenefit = { id: nextBenefitId(), icon: "", title: "", description: "" };
    setForm((p) => ({ ...p, benefits: [...(p.benefits || []), b] }));
  };
  const updateBenefit = (idx: number, field: keyof ProductBenefit, value: string) => {
    setForm((p) => {
      const list = [...(p.benefits || [])];
      list[idx] = { ...list[idx], [field]: value };
      return { ...p, benefits: list };
    });
  };
  const removeBenefit = (idx: number) => {
    setForm((p) => ({ ...p, benefits: (p.benefits || []).filter((_, i) => i !== idx) }));
  };

  /* ── Gallery CRUD ──────────────────────────────────────── */
  const addGalleryItem = () => {
    const g: ProductGalleryItem = { id: nextGalleryId(), image: "", alt: "", type: "image" };
    setForm((p) => ({ ...p, gallery: [...(p.gallery || []), g] }));
  };
  const updateGalleryItem = (idx: number, field: keyof ProductGalleryItem, value: string) => {
    setForm((p) => {
      const list = [...(p.gallery || [])];
      list[idx] = { ...list[idx], [field]: value };
      return { ...p, gallery: list };
    });
  };
  const removeGalleryItem = (idx: number) => {
    setForm((p) => ({ ...p, gallery: (p.gallery || []).filter((_, i) => i !== idx) }));
  };

  /* ── Advantages CRUD ───────────────────────────────────── */
  const addAdvantage = () => {
    const num = (form.advantages?.length ?? 0) + 1;
    const a: ProductAdvantage = { number: num, title: "", description: "" };
    setForm((p) => ({ ...p, advantages: [...(p.advantages || []), a] }));
  };
  const updateAdvantage = (idx: number, field: keyof ProductAdvantage, value: string | number) => {
    setForm((p) => {
      const list = [...(p.advantages || [])];
      list[idx] = { ...list[idx], [field]: value };
      return { ...p, advantages: list };
    });
  };
  const removeAdvantage = (idx: number) => {
    setForm((p) => ({ ...p, advantages: (p.advantages || []).filter((_, i) => i !== idx) }));
  };

  /* ── Product carousel selection ────────────────────────── */
  const toggleProduct = (productId: number) => {
    setSelectedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  /* ── Save ──────────────────────────────────────────────── */
  const handleSave = async () => {
    if (!form.title?.trim()) { sileo.warning({ title: "Título obrigatório" }); return; }

    if (selectedProducts.length > 0 && selectedProducts.length % 2 !== 0) {
      sileo.warning({
        title: "Quantidade de produtos deve ser par",
        description: `Você selecionou ${selectedProducts.length} produto(s) para o carrossel. Selecione uma quantidade par (2, 4, 6, 8 ou 10).`,
      });
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form, slug: form.slug || slugify(form.title!) } as ProductPage;
      let pageId: number;

      if (editingId === "__new__") {
        pageId = await createProductPage(payload);
        sileo.success({ title: "Página criada!", description: `"${payload.title}" foi cadastrada.` });
      } else {
        await updateProductPage(editingId!, payload);
        pageId = editingId!;
        sileo.success({ title: "Página atualizada!", description: `As alterações em "${payload.title}" foram salvas.` });
      }

      await setPageProducts(pageId, selectedProducts);
      resetForm();
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao salvar", description: String(err) });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProductPage(deleteTarget.id);
      sileo.success({ title: "Página removida!", description: `"${deleteTarget.title}" foi excluída.` });
      setDeleteTarget(null);
      await load();
    } catch (err) { sileo.error({ title: "Erro ao excluir", description: String(err) }); }
  };

  /* ════════════════════════════════════════════════════════
     RENDER
     ════════════════════════════════════════════════════════ */
  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Páginas de Produto</h1>
          <p className="admin-page-header__subtitle">Gerencie as páginas de detalhe de produto — {pages.length} cadastradas.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Nova Página</button>
        </div>
      </div>

      {/* ═══════════════════════ FORM ═══════════════════════ */}
      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Nova página de produto" : "Editando página"}
          </h3>

          {/* ── 1. Informações Gerais ─────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">{ClipboardIcon} Informações Gerais</h2>
            <div className="admin-form-grid">
              <div className="admin-field">
                <label className="admin-field__label">Título da página <span>*</span></label>
                <input className="admin-input" value={form.title || ""} onChange={(e) => { setField("title", e.target.value); if (editingId === "__new__") setField("slug", slugify(e.target.value)); }} placeholder="Ex: Drywall" autoFocus />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Slug</label>
                <div className="admin-field__auto">
                  <span className="admin-field__auto-badge">AUTO</span>
                  {form.slug || "slug-da-pagina"}
                </div>
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Categoria pai</label>
                <select className="admin-input" value={form.parentCategory || ""} onChange={(e) => setField("parentCategory", e.target.value)}>
                  <option value="">Selecione…</option>
                  {PARENT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div className="admin-field" style={{ alignSelf: "end" }}>
                <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer" }}>
                  <input type="checkbox" checked={form.active !== false} onChange={(e) => setField("active", e.target.checked)} /> Ativa no site
                </label>
              </div>
            </div>
          </div>

          {/* ── 2. Hero Section ──────────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">{HomeIcon} Hero Section</h2>
            <div className="admin-form-grid">
              <div className="admin-field">
                <label className="admin-field__label">Título (antes da imagem)</label>
                <input className="admin-input" value={form.heroTitleBefore || ""} onChange={(e) => setField("heroTitleBefore", e.target.value)} placeholder="Texto antes da imagem no título" />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Título (depois da imagem)</label>
                <input className="admin-input" value={form.heroTitleAfter || ""} onChange={(e) => setField("heroTitleAfter", e.target.value)} placeholder="Texto depois da imagem no título" />
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-field__label">Imagem no título</label>
                <ImageUpload value={form.heroTitleImage || ""} onChange={(url) => setField("heroTitleImage", url)} folder="produtos" compact />
                <span className="admin-field__hint">Imagem exibida inline no título (entre o texto antes/depois)</span>
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-field__label">Descrição da hero</label>
                <textarea className="admin-input" rows={3} value={form.heroDescription || ""} onChange={(e) => setField("heroDescription", e.target.value)} placeholder="Texto descritivo exibido na hero section" />
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-field__label">Imagem do produto (hero)</label>
                <ImageUpload value={form.heroProductImage || ""} onChange={(url) => setField("heroProductImage", url)} folder="produtos" />
                <span className="admin-field__hint">Imagem principal do produto exibida na hero</span>
              </div>
            </div>
          </div>

          {/* ── 3. Estatísticas da Hero ──────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">{ChartIcon} Estatísticas da Hero</h2>
            <div className="admin-form-grid">
              <div className="admin-field">
                <label className="admin-field__label">Label da estatística</label>
                <input className="admin-input" value={form.heroStatLabel || ""} onChange={(e) => setField("heroStatLabel", e.target.value)} placeholder="Ex: Satisfação" />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Descrição da estatística</label>
                <input className="admin-input" value={form.heroStatDescription || ""} onChange={(e) => setField("heroStatDescription", e.target.value)} placeholder="Ex: dos clientes aprovam" />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Porcentagem (%)</label>
                <input className="admin-input" type="number" min={0} max={100} value={form.heroStatPercentage ?? 0} onChange={(e) => setField("heroStatPercentage", parseInt(e.target.value) || 0)} />
              </div>
              {/* ── Mini preview ── */}
              <div className="admin-field">
                <label className="admin-field__label">Preview</label>
                <div className="admin-stat-preview">
                  <div className="admin-stat-preview__bar">
                    <div className="admin-stat-preview__fill" style={{ width: `${Math.min(100, form.heroStatPercentage ?? 0)}%` }} />
                  </div>
                  <div className="admin-stat-preview__text">
                    <span className="admin-stat-preview__value">{form.heroStatPercentage ?? 0}%</span>
                    <span className="admin-stat-preview__label">{form.heroStatLabel || "—"}</span>
                  </div>
                  {form.heroStatDescription && (
                    <span className="admin-stat-preview__desc">{form.heroStatDescription}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── 4. Empresa / Marca ───────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">{BuildingIcon} Empresa / Marca</h2>
            <div className="admin-form-grid">
              <div className="admin-field admin-field--full">
                <label className="admin-field__label">Selecionar empresa</label>
                <select className="admin-input" value={form.companyTitle || ""} onChange={(e) => handleCompanySelect(e.target.value)}>
                  <option value="">Selecione uma empresa…</option>
                  {COMPANIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <span className="admin-field__hint">Cor, contraste e logo serão preenchidos automaticamente</span>
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Cor da marca</label>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="color" value={form.companyColor || "#D01218"} onChange={(e) => setField("companyColor", e.target.value)} style={{ width: 40, height: 32, border: "none", borderRadius: 4, cursor: "pointer", background: "none" }} />
                  <div className="admin-field__auto" style={{ flex: 1, margin: 0 }}>
                    <span className="admin-field__auto-badge">AUTO</span>
                    {form.companyColor || "#D01218"}
                  </div>
                </div>
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Cor de contraste</label>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="color" value={form.companyContrastColor || "#FFFFFF"} onChange={(e) => setField("companyContrastColor", e.target.value)} style={{ width: 40, height: 32, border: "none", borderRadius: 4, cursor: "pointer", background: "none" }} />
                  <div className="admin-field__auto" style={{ flex: 1, margin: 0 }}>
                    <span className="admin-field__auto-badge">AUTO</span>
                    {form.companyContrastColor || "#FFFFFF"}
                  </div>
                </div>
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-field__label">Logo da empresa</label>
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  <ImageUpload value={form.companyImage || ""} onChange={(url) => setField("companyImage", url)} folder="brands" compact />
                  {form.companyImage && (
                    <div className="admin-company-logo-preview" style={{ background: form.companyColor || "#D01218" }}>
                      <img src={form.companyImage} alt={form.companyTitle || "Logo"} />
                    </div>
                  )}
                </div>
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-field__label">Descrição da empresa</label>
                <textarea className="admin-input" rows={2} value={form.companyDescription || ""} onChange={(e) => setField("companyDescription", e.target.value)} placeholder="Descrição sobre a empresa/marca parceira" />
              </div>
            </div>
          </div>

          {/* ── 5. Produto em Destaque ────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">{StarIcon} Produto em Destaque</h2>
            <div className="admin-form-grid">
              <div className="admin-field">
                <label className="admin-field__label">Produto principal</label>
                <select className="admin-input" value={form.featuredProductId ?? ""} onChange={(e) => setField("featuredProductId", e.target.value ? parseInt(e.target.value) : null)}>
                  <option value="">Nenhum</option>
                  {products.filter((p) => p.active).map((p) => (
                    <option key={p.id} value={p.id}>{p.name}{p.brand ? ` (${p.brand})` : ""}</option>
                  ))}
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Badge do destaque</label>
                <input className="admin-input" value={form.featuredProductBadge || ""} onChange={(e) => setField("featuredProductBadge", e.target.value)} placeholder="Ex: Mais vendido, Lançamento" />
              </div>
            </div>
          </div>

          {/* ── 6. Benefícios ────────────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">
              {CheckCircleIcon} Benefícios
              <span className="admin-form-section__count">{(form.benefits || []).length}</span>
            </h2>
            <div className="admin-array-list">
              {(form.benefits || []).map((b, i) => (
                <div key={b.id || i} className="admin-array-item">
                  <div className="admin-array-item__header">
                    <span className="admin-array-item__number">#{i + 1}</span>
                    <button type="button" className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" onClick={() => removeBenefit(i)} title="Remover">{TrashIcon}</button>
                  </div>
                  <div className="admin-form-grid admin-form-grid--3" style={{ margin: 0 }}>
                    <div className="admin-field">
                      <label className="admin-field__label">Ícone</label>
                      <select className="admin-input" value={b.icon || ""} onChange={(e) => updateBenefit(i, "icon", e.target.value)}>
                        <option value="">Selecione o ícone…</option>
                        {BENEFIT_ICONS.map((ic) => <option key={ic} value={ic}>{ic.replace("Icon", "")}</option>)}
                      </select>
                    </div>
                    <div className="admin-field">
                      <label className="admin-field__label">Título</label>
                      <input className="admin-input" value={b.title || ""} onChange={(e) => updateBenefit(i, "title", e.target.value)} placeholder="Título do benefício" />
                    </div>
                    <div className="admin-field">
                      <label className="admin-field__label">Descrição</label>
                      <input className="admin-input" value={b.description || ""} onChange={(e) => updateBenefit(i, "description", e.target.value)} placeholder="Descrição do benefício" />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" className="admin-btn admin-btn--ghost" onClick={addBenefit} style={{ marginTop: 4 }}>+ Adicionar benefício</button>
            </div>
          </div>

          {/* ── 7. Galeria de Imagens ────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">
              {ImageIcon} Galeria de Imagens
              <span className="admin-form-section__count">{(form.gallery || []).length}</span>
            </h2>
            <div className="admin-array-list">
              {(form.gallery || []).map((g, i) => (
                <div key={g.id || i} className="admin-array-item">
                  <div className="admin-array-item__header">
                    <span className="admin-array-item__number">#{i + 1}</span>
                    <button type="button" className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" onClick={() => removeGalleryItem(i)} title="Remover">{TrashIcon}</button>
                  </div>
                  <div className="admin-form-grid" style={{ margin: 0 }}>
                    <div className="admin-field admin-field--full">
                      <label className="admin-field__label">Imagem</label>
                      <ImageUpload value={g.image || ""} onChange={(url) => updateGalleryItem(i, "image", url)} folder="produtos" compact />
                    </div>
                    <div className="admin-field">
                      <label className="admin-field__label">Alt text</label>
                      <input className="admin-input" value={g.alt || ""} onChange={(e) => updateGalleryItem(i, "alt", e.target.value)} placeholder="Descrição da imagem" />
                    </div>
                    <div className="admin-field">
                      <label className="admin-field__label">Tipo</label>
                      <select className="admin-input" value={g.type || "image"} onChange={(e) => updateGalleryItem(i, "type", e.target.value)}>
                        <option value="image">Imagem</option>
                        <option value="video">Vídeo</option>
                        <option value="before-after">Antes/Depois</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" className="admin-btn admin-btn--ghost" onClick={addGalleryItem} style={{ marginTop: 4 }}>+ Adicionar imagem</button>
            </div>
          </div>

          {/* ── 8. Vantagens ─────────────────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">
              {TrophyIcon} Vantagens
              <span className="admin-form-section__count">{(form.advantages || []).length}</span>
            </h2>
            <div className="admin-array-list">
              {(form.advantages || []).map((a, i) => (
                <div key={i} className="admin-array-item">
                  <div className="admin-array-item__header">
                    <span className="admin-array-item__number">#{a.number || i + 1}</span>
                    <button type="button" className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" onClick={() => removeAdvantage(i)} title="Remover">{TrashIcon}</button>
                  </div>
                  <div className="admin-form-grid admin-form-grid--3" style={{ margin: 0 }}>
                    <div className="admin-field" style={{ maxWidth: 100 }}>
                      <label className="admin-field__label">N.</label>
                      <input className="admin-input" type="number" min={1} value={a.number || i + 1} onChange={(e) => updateAdvantage(i, "number", parseInt(e.target.value) || i + 1)} />
                    </div>
                    <div className="admin-field" style={{ flex: 1 }}>
                      <label className="admin-field__label">Título</label>
                      <input className="admin-input" value={a.title || ""} onChange={(e) => updateAdvantage(i, "title", e.target.value)} placeholder="Título da vantagem" />
                    </div>
                    <div className="admin-field" style={{ flex: 2 }}>
                      <label className="admin-field__label">Descrição</label>
                      <textarea className="admin-input" rows={2} value={a.description || ""} onChange={(e) => updateAdvantage(i, "description", e.target.value)} placeholder="Descrição da vantagem" />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" className="admin-btn admin-btn--ghost" onClick={addAdvantage} style={{ marginTop: 4 }}>+ Adicionar vantagem</button>
            </div>
          </div>

          {/* ── 9. Produtos do Carrossel ──────────────── */}
          <div className="admin-form-section">
            <h2 className="admin-form-section__title">
              {GridIcon} Produtos do Carrossel
              <span className="admin-form-section__count">{selectedProducts.length}</span>
              <span style={{ fontWeight: 400, fontSize: 12, marginLeft: 4, opacity: 0.5 }}>
                (deve ser par: 2, 4, 6, 8 ou 10)
              </span>
            </h2>
            {selectedProducts.length > 0 && selectedProducts.length % 2 !== 0 && (
              <div className="admin-alert admin-alert--warning">
                {WarningIcon}
                <span>Selecione uma quantidade par para o layout do carrossel funcionar corretamente.</span>
              </div>
            )}
            {products.filter((p) => p.active).length === 0 ? (
              <p style={{ fontSize: 13, opacity: 0.5 }}>Nenhum produto ativo no catálogo. Cadastre produtos primeiro.</p>
            ) : (
              <div className="admin-product-selector">
                {products.filter((p) => p.active).map((p) => (
                  <label key={p.id} className={`admin-product-selector__item${selectedProducts.includes(p.id) ? " admin-product-selector__item--selected" : ""}`}>
                    <input type="checkbox" checked={selectedProducts.includes(p.id)} onChange={() => toggleProduct(p.id)} style={{ display: "none" }} />
                    <div className="admin-product-selector__thumb">
                      {p.imageUrl ? <img src={p.imageUrl} alt={p.name} /> : PackageIcon}
                    </div>
                    <span className="admin-product-selector__name">{p.name}</span>
                    {p.brand && <span style={{ fontSize: 10, opacity: 0.4 }}>{p.brand}</span>}
                    {selectedProducts.includes(p.id) && <span className="admin-product-selector__check"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg></span>}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* ── Actions ──────────────────────────────── */}
          <div style={{ display: "flex", gap: 8, marginTop: 24, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <button className="admin-btn admin-btn--primary" onClick={handleSave} disabled={saving}>{saving ? "Salvando…" : "Salvar Página"}</button>
            <button className="admin-btn admin-btn--ghost" onClick={resetForm}>Cancelar</button>
          </div>
        </div>
      )}

      {/* ═══════════════════════ LIST ═══════════════════════ */}
      {loading ? (
        <div className="admin-loading">Carregando páginas…</div>
      ) : pages.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{EmptyPageIcon}</div>
          <div className="admin-empty__title">Nenhuma página de produto</div>
          <div className="admin-empty__text">Crie páginas de produto para gerenciar o conteúdo de cada linha.</div>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoria</th>
                <th>Empresa</th>
                <th>Produtos</th>
                <th>Benefícios</th>
                <th>Status</th>
                <th style={{ width: 120 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((pg) => (
                <tr key={pg.id} style={{ opacity: pg.active ? 1 : 0.5 }}>
                  <td style={{ fontWeight: 500 }}>{pg.title}</td>
                  <td style={{ fontSize: 13 }}>{PARENT_CATEGORIES.find((c) => c.value === pg.parentCategory)?.label || pg.parentCategory || "—"}</td>
                  <td style={{ fontSize: 13 }}>
                    {pg.companyTitle ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        {pg.companyImage && <img src={pg.companyImage} alt="" style={{ width: 16, height: 16, objectFit: "contain" }} />}
                        {pg.companyTitle}
                      </span>
                    ) : "—"}
                  </td>
                  <td style={{ fontSize: 13 }}>
                    <span className="admin-badge">{pageProductCounts[pg.id] ?? 0} prod.</span>
                  </td>
                  <td style={{ fontSize: 13 }}>{pg.benefits?.length || 0}</td>
                  <td>{pg.active ? <span className="admin-badge admin-badge--green">Ativa</span> : <span className="admin-badge admin-badge--gray">Inativa</span>}</td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(pg)}>{EditIcon}</button>
                      <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(pg)}>{TrashIcon}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Excluir página de produto"
        message={`Tem certeza que deseja excluir a página "${deleteTarget?.title}"? Esta ação é irreversível.`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}