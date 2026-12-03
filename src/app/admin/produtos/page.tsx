"use client";

/* ────────────────────────────────────────────────────────
   Admin — Products catalog (full CRUD)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import ImageUpload from "../_components/ImageUpload";

/* ── Icons ── */
const PackageIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></svg>;
const EyeIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>;
const EyeOffIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>;
const CopyIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>;
const EditIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" /></svg>;
const TrashIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z" /></svg>;
const EmptyBoxIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></svg>;
import {
  fetchAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../_services/productsService";
import { slugify } from "../_utils/slugify";
import type { Product } from "../_types";

const CATEGORIES = [
  { value: "drywall", label: "Drywall" },
  { value: "steel-frame", label: "Steel Frame" },
  { value: "forros", label: "Forros" },
  { value: "pisos", label: "Pisos Vinílicos" },
  { value: "esquadrias", label: "Esquadrias PVC" },
  { value: "acustica", label: "Acústica" },
  { value: "quartzolit", label: "Quartzolit" },
  { value: "outros", label: "Outros" },
];

const EMPTY: Partial<Product> = {
  name: "", slug: "", description: "", imageUrl: "", badgeText: "", ecommerceUrl: "", categorySlug: "", brand: "", active: true,
};

export default function AdminProdutosPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");

  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [form, setForm] = useState<Partial<Product>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const load = useCallback(async () => {
    try { setItems(await fetchAllProducts()); } catch {
      sileo.error({ title: "Erro ao carregar produtos", description: "Tente recarregar a página." });
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => { setEditingId(null); setForm(EMPTY); };
  const startNew = () => { resetForm(); setEditingId("__new__"); };
  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name, slug: p.slug, description: p.description || "", imageUrl: p.imageUrl || "",
      badgeText: p.badgeText || "", ecommerceUrl: p.ecommerceUrl || "",
      categorySlug: p.categorySlug || "", brand: p.brand || "", active: p.active,
    });
  };

  const setField = (k: keyof Product, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  const handleDuplicate = async (p: Product) => {
    try {
      const dup = { ...p, name: `${p.name} (Cópia)`, slug: `${p.slug}-copia` };
      await createProduct(dup);
      sileo.success({ title: "Produto duplicado!", description: `Uma cópia de "${p.name}" foi criada. Edite conforme necessário.` });
      await load();
    } catch (err) { sileo.error({ title: "Erro ao duplicar", description: String(err) }); }
  };

  const handleSave = async () => {
    if (!form.name?.trim()) { sileo.warning({ title: "Nome obrigatório" }); return; }
    setSaving(true);
    try {
      const payload = { ...form, slug: form.slug || slugify(form.name!) } as Product;
      if (editingId === "__new__") {
        await createProduct(payload);
        sileo.success({ title: "Produto criado!", description: `"${payload.name}" foi adicionado ao catálogo.` });
      } else {
        await updateProduct(editingId!, payload);
        sileo.success({ title: "Produto atualizado!", description: `As alterações em "${payload.name}" foram salvas.` });
      }
      resetForm();
      await load();
    } catch (err) { sileo.error({ title: "Erro ao salvar produto", description: String(err) }); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct(deleteTarget.id);
      sileo.success({ title: "Produto removido!", description: `"${deleteTarget.name}" foi excluído do catálogo.` });
      setDeleteTarget(null);
      await load();
    } catch (err) { sileo.error({ title: "Erro ao excluir", description: String(err) }); }
  };

  const toggleActive = async (p: Product) => {
    try {
      await updateProduct(p.id, { ...p, active: !p.active });
      sileo.info({ title: p.active ? "Produto desativado" : "Produto ativado", description: `"${p.name}" ${p.active ? "saiu" : "voltou ao"} catálogo ativo.` });
      await load();
    } catch (err) { sileo.error({ title: "Erro", description: String(err) }); }
  };

  /* ── Filtering ───────────────────────────────── */
  const filtered = items.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCat && p.categorySlug !== filterCat) return false;
    return true;
  });

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Catálogo de Produtos</h1>
          <p className="admin-page-header__subtitle">{items.length} produtos cadastrados.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Novo Produto</button>
        </div>
      </div>

      {/* ── Filters ──────────────────────────────── */}
      <div className="admin-card" style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
        <input className="admin-input" style={{ maxWidth: 260 }} placeholder="Buscar por nome…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="admin-input" style={{ maxWidth: 200 }} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="">Todas as categorias</option>
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <span style={{ fontSize: 13, opacity: 0.5 }}>{filtered.length} resultado(s)</span>
      </div>

      {/* ── Form ─────────────────────────────────── */}
      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Novo produto" : "Editando produto"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Nome <span>*</span></label>
              <input className="admin-input" value={form.name || ""} onChange={(e) => { setField("name", e.target.value); if (editingId === "__new__") setField("slug", slugify(e.target.value)); }} placeholder="Ex: Placa Cimentícia 8mm" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Slug</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {form.slug || "nome-do-produto"}
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Categoria</label>
              <select className="admin-input" value={form.categorySlug || ""} onChange={(e) => setField("categorySlug", e.target.value)}>
                <option value="">Selecione…</option>
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Marca</label>
              <input className="admin-input" value={form.brand || ""} onChange={(e) => setField("brand", e.target.value)} placeholder="Ex: Placo, Knauf" />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Descrição</label>
              <textarea className="admin-input" rows={2} value={form.description || ""} onChange={(e) => setField("description", e.target.value)} placeholder="Breve descrição do produto" />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Imagem</label>
              <ImageUpload value={form.imageUrl || ""} onChange={(url) => setField("imageUrl", url)} folder="produtos" compact />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Badge (destaque)</label>
              <input className="admin-input" value={form.badgeText || ""} onChange={(e) => setField("badgeText", e.target.value)} placeholder="Ex: Mais vendido, Novo" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Link e-commerce</label>
              <input className="admin-input" type="url" value={form.ecommerceUrl || ""} onChange={(e) => setField("ecommerceUrl", e.target.value)} placeholder="https://lojafast.com.br/..." />
            </div>
            <div className="admin-field" style={{ alignSelf: "end" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer" }}>
                <input type="checkbox" checked={form.active !== false} onChange={(e) => setField("active", e.target.checked)} /> Ativo no catálogo
              </label>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="admin-btn admin-btn--primary" onClick={handleSave} disabled={saving}>{saving ? "Salvando…" : "Salvar"}</button>
            <button className="admin-btn admin-btn--ghost" onClick={resetForm}>Cancelar</button>
          </div>
        </div>
      )}

      {/* ── Table ────────────────────────────────── */}
      {loading ? (
        <div className="admin-loading">Carregando produtos…</div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{EmptyBoxIcon}</div>
          <div className="admin-empty__title">{search || filterCat ? "Nenhum produto encontrado" : "Nenhum produto cadastrado"}</div>
          <div className="admin-empty__text">{search || filterCat ? "Tente outros filtros." : "Adicione o primeiro produto ao catálogo."}</div>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: 50 }}>Img</th>
                <th>Nome</th>
                <th>Categoria</th>
                <th>Marca</th>
                <th>Badge</th>
                <th>Status</th>
                <th style={{ width: 150 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} style={{ opacity: p.active ? 1 : 0.5 }}>
                  <td>
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} style={{ width: 36, height: 36, borderRadius: 4, objectFit: "cover" }} />
                    ) : (
                      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, borderRadius: 4, background: "#222" }}>{PackageIcon}</span>
                    )}
                  </td>
                  <td style={{ fontWeight: 500 }}>{p.name}</td>
                  <td style={{ fontSize: 13 }}>{CATEGORIES.find((c) => c.value === p.categorySlug)?.label || p.categorySlug || "—"}</td>
                  <td style={{ fontSize: 13 }}>{p.brand || "—"}</td>
                  <td>{p.badgeText ? <span className="admin-badge">{p.badgeText}</span> : "—"}</td>
                  <td>{p.active ? <span className="admin-badge admin-badge--green">Ativo</span> : <span className="admin-badge admin-badge--gray">Inativo</span>}</td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="admin-table__action-btn" title={p.active ? "Desativar" : "Ativar"} onClick={() => toggleActive(p)}>
                        {p.active ? EyeIcon : EyeOffIcon}
                      </button>
                      <button className="admin-table__action-btn" title="Duplicar" onClick={() => handleDuplicate(p)}>{CopyIcon}</button>
                      <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(p)}>{EditIcon}</button>
                      <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(p)}>{TrashIcon}</button>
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
        title="Excluir produto"
        message={`Tem certeza que deseja excluir "${deleteTarget?.name}" do catálogo? Essa ação é irreversível.`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
