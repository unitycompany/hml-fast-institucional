"use client";

/* ────────────────────────────────────────────────────────
   Admin — Blog Categories management (inline CRUD)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import {
  fetchAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../_services/categoriesService";
import { slugify } from "../_utils/slugify";
import type { BlogCategory } from "../_types";

const PRESET_COLORS = [
  "#D01218", "#E74C3C", "#E67E22", "#F1C40F", "#2ECC71",
  "#1ABC9C", "#3498DB", "#9B59B6", "#34495E", "#7F8C8D",
];

/* ── Icons ── */
const FolderIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" /></svg>;

export default function AdminCategoriasPage() {
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);

  /* editing state */
  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formColor, setFormColor] = useState("#D01218");
  const [formDescription, setFormDescription] = useState("");
  const [saving, setSaving] = useState(false);

  /* delete modal */
  const [deleteTarget, setDeleteTarget] = useState<BlogCategory | null>(null);

  const load = useCallback(async () => {
    try {
      const data = await fetchAllCategories();
      setCategories(data);
    } catch {
      sileo.error({ title: "Erro ao carregar categorias", description: "Não foi possível buscar as categorias do blog. Tente recarregar a página." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── helpers ─────────────────────────────────── */
  const resetForm = () => {
    setEditingId(null);
    setFormName("");
    setFormSlug("");
    setFormColor("#D01218");
    setFormDescription("");
  };

  const startNew = () => {
    resetForm();
    setEditingId("__new__");
  };

  const startEdit = (cat: BlogCategory) => {
    setEditingId(cat.id);
    setFormName(cat.name);
    setFormSlug(cat.slug);
    setFormColor(cat.color || "#D01218");
    setFormDescription(cat.description || "");
  };

  const handleNameChange = (v: string) => {
    setFormName(v);
    // Only auto-generate slug for NEW categories
    if (editingId === "__new__") setFormSlug(slugify(v));
  };

  /* ── save ────────────────────────────────────── */
  const handleSave = async () => {
    if (!formName.trim()) {
      sileo.warning({ title: "Nome obrigatório", description: "Digite um nome para a categoria antes de salvar." });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: formName.trim(),
        slug: formSlug || slugify(formName),
        color: formColor,
        description: formDescription.trim() || null,
      };

      if (editingId === "__new__") {
        await createCategory(payload as BlogCategory);
        sileo.success({ title: "Categoria criada!", description: `A categoria "${payload.name}" foi adicionada com sucesso.` });
      } else {
        await updateCategory(editingId!, payload as BlogCategory);
        sileo.success({ title: "Categoria atualizada!", description: `A categoria "${payload.name}" foi salva com sucesso.` });
      }
      resetForm();
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao salvar categoria", description: String(err) });
    } finally {
      setSaving(false);
    }
  };

  /* ── delete ──────────────────────────────────── */
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCategory(deleteTarget.id);
      sileo.success({ title: "Categoria removida!", description: `A categoria "${deleteTarget.name}" foi excluída permanentemente. Os artigos associados a ela não foram afetados.` });
      setDeleteTarget(null);
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao excluir categoria", description: String(err) });
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Categorias</h1>
          <p className="admin-page-header__subtitle">Gerencie as categorias do blog — {categories.length} no total.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Nova Categoria</button>
        </div>
      </div>

      {/* ── Inline form ─────────────────────────────── */}
      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Nova categoria" : "Editando categoria"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Nome <span>*</span></label>
              <input className="admin-input" value={formName} onChange={(e) => handleNameChange(e.target.value)} placeholder="Ex: Drywall" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Slug</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {formSlug || "nome-da-categoria"}
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Cor</label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFormColor(c)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      background: c,
                      border: formColor === c ? "2px solid #fff" : "2px solid transparent",
                      outline: formColor === c ? `2px solid ${c}` : "none",
                      cursor: "pointer",
                    }}
                    title={c}
                  />
                ))}
                <input
                  type="color"
                  value={formColor}
                  onChange={(e) => setFormColor(e.target.value)}
                  style={{ width: 28, height: 28, border: "none", padding: 0, cursor: "pointer" }}
                />
              </div>
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Descrição</label>
              <textarea className="admin-input" rows={2} value={formDescription} onChange={(e) => setFormDescription(e.target.value)} placeholder="Breve descrição (opcional)" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="admin-btn admin-btn--primary" onClick={handleSave} disabled={saving}>
              {saving ? "Salvando…" : "Salvar"}
            </button>
            <button className="admin-btn admin-btn--ghost" onClick={resetForm}>Cancelar</button>
          </div>
        </div>
      )}

      {/* ── Table ──────────────────────────────────── */}
      {loading ? (
        <div className="admin-loading">Carregando categorias…</div>
      ) : categories.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{FolderIcon}</div>
          <div className="admin-empty__title">Nenhuma categoria cadastrada</div>
          <div className="admin-empty__text">Crie a primeira categoria para organizar os artigos do blog.</div>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cor</th>
                <th>Nome</th>
                <th>Slug</th>
                <th>Descrição</th>
                <th style={{ width: 120 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td>
                    <span
                      style={{
                        display: "inline-block",
                        width: 20,
                        height: 20,
                        borderRadius: 4,
                        background: cat.color || "#ccc",
                      }}
                    />
                  </td>
                  <td style={{ fontWeight: 500 }}>{cat.name}</td>
                  <td style={{ opacity: 0.6, fontSize: 13 }}>{cat.slug}</td>
                  <td style={{ opacity: 0.6, fontSize: 13 }}>{cat.description || "—"}</td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(cat)}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
                      <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(cat)}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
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
        title="Excluir categoria"
        message={`Tem certeza que deseja excluir a categoria "${deleteTarget?.name}"? Os artigos associados não serão afetados, mas ficarão sem categoria.`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
