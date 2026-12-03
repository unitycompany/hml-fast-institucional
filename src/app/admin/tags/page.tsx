"use client";

/* ────────────────────────────────────────────────────────
   Admin — Blog Tags management (inline CRUD)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";

/* ── Icons ── */
const TagIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></svg>;
const EditIcon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" /></svg>;
const CloseIcon = <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
import {
  fetchAllTags,
  createTag,
  updateTag,
  deleteTag,
} from "../_services/tagsService";
import { slugify } from "../_utils/slugify";
import type { BlogTag } from "../_types";

export default function AdminTagsPage() {
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogTag | null>(null);

  const load = useCallback(async () => {
    try {
      const data = await fetchAllTags();
      setTags(data);
    } catch {
      sileo.error({ title: "Erro ao carregar tags", description: "Não foi possível buscar as tags do blog." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => {
    setEditingId(null);
    setFormName("");
    setFormSlug("");
  };

  const startNew = () => { resetForm(); setEditingId("__new__"); };

  const startEdit = (tag: BlogTag) => {
    setEditingId(tag.id);
    setFormName(tag.name);
    setFormSlug(tag.slug);
  };

  const handleNameChange = (v: string) => {
    setFormName(v);
    if (editingId === "__new__") setFormSlug(slugify(v));
  };

  const handleSave = async () => {
    if (!formName.trim()) {
      sileo.warning({ title: "Nome obrigatório", description: "Digite um nome para a tag." });
      return;
    }
    setSaving(true);
    try {
      const payload = { name: formName.trim(), slug: formSlug || slugify(formName) };
      if (editingId === "__new__") {
        await createTag(payload as BlogTag);
        sileo.success({ title: "Tag criada!", description: `A tag "${payload.name}" está disponível para uso nos artigos.` });
      } else {
        await updateTag(editingId!, payload as BlogTag);
        sileo.success({ title: "Tag atualizada!", description: `A tag "${payload.name}" foi salva.` });
      }
      resetForm();
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao salvar tag", description: String(err) });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteTag(deleteTarget.id);
      sileo.success({ title: "Tag removida!", description: `A tag "${deleteTarget.name}" foi excluída permanentemente.` });
      setDeleteTarget(null);
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao excluir tag", description: String(err) });
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Tags</h1>
          <p className="admin-page-header__subtitle">Gerencie as tags do blog — {tags.length} no total.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Nova Tag</button>
        </div>
      </div>

      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Nova tag" : "Editando tag"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Nome <span>*</span></label>
              <input className="admin-input" value={formName} onChange={(e) => handleNameChange(e.target.value)} placeholder="Ex: Steel Frame" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Slug</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {formSlug || "nome-da-tag"}
              </div>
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

      {loading ? (
        <div className="admin-loading">Carregando tags…</div>
      ) : tags.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{TagIcon}</div>
          <div className="admin-empty__title">Nenhuma tag cadastrada</div>
          <div className="admin-empty__text">Crie tags para facilitar a navegação nos artigos.</div>
        </div>
      ) : (
        <div className="admin-card">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {tags.map((tag) => (
              <div key={tag.id} className="admin-tag-chip">
                <span className="admin-tag-chip__name">{tag.name}</span>
                <span className="admin-tag-chip__slug">{tag.slug}</span>
                <button className="admin-tag-chip__edit" title="Editar" onClick={() => startEdit(tag)}>{EditIcon}</button>
                <button className="admin-tag-chip__delete" title="Excluir" onClick={() => setDeleteTarget(tag)}>{CloseIcon}</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Excluir tag"
        message={`Tem certeza que deseja excluir a tag "${deleteTarget?.name}"?`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
