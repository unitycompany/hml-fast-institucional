"use client";

/* ────────────────────────────────────────────────────────
   Admin — Partners management
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import ImageUpload from "../_components/ImageUpload";

/* ── Icons ── */
const HandshakeIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 17l-1.5 1.5a2.12 2.12 0 01-3 0L4.38 16.38a2.12 2.12 0 010-3L8 10l6 6" /><path d="M16 7l1.5-1.5a2.12 2.12 0 013 0l2.12 2.12a2.12 2.12 0 010 3L16 17" /><path d="M2 12l4-4 6 6-4 4" /><path d="M22 12l-4 4-6-6 4-4" /></svg>;
const HandshakeSmIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 17l-1.5 1.5a2.12 2.12 0 01-3 0L4.38 16.38a2.12 2.12 0 010-3L8 10l6 6" /><path d="M16 7l1.5-1.5a2.12 2.12 0 013 0l2.12 2.12a2.12 2.12 0 010 3L16 17" /><path d="M2 12l4-4 6 6-4 4" /><path d="M22 12l-4 4-6-6 4-4" /></svg>;
const EyeIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>;
const EyeOffIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>;
const EditIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" /></svg>;
const TrashIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z" /></svg>;
import {
  fetchAllPartners,
  createPartner,
  updatePartner,
  deletePartner,
} from "../_services/partnersService";
import { slugify } from "../_utils/slugify";
import type { Partner } from "../_types";

const EMPTY: Partial<Partner> = { name: "", slug: "", logoUrl: "", description: "", websiteUrl: "", sortOrder: 0, active: true };

export default function AdminParceirosPage() {
  const [items, setItems] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [form, setForm] = useState<Partial<Partner>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Partner | null>(null);

  const load = useCallback(async () => {
    try { setItems(await fetchAllPartners()); } catch {
      sileo.error({ title: "Erro ao carregar parceiros", description: "Verifique a conexão e tente recarregar." });
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => { setEditingId(null); setForm(EMPTY); };
  const startNew = () => { resetForm(); setEditingId("__new__"); };
  const startEdit = (p: Partner) => {
    setEditingId(p.id);
    setForm({ name: p.name, slug: p.slug, logoUrl: p.logoUrl || "", description: p.description || "", websiteUrl: p.websiteUrl || "", sortOrder: p.sortOrder, active: p.active });
  };

  const setField = (k: keyof Partner, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name?.trim()) { sileo.warning({ title: "Nome obrigatório" }); return; }
    setSaving(true);
    try {
      const payload = { ...form, slug: form.slug || slugify(form.name!), sortOrder: form.sortOrder ?? 0 } as Partner;
      if (editingId === "__new__") {
        await createPartner(payload);
        sileo.success({ title: "Parceiro adicionado!", description: `"${payload.name}" aparecerá na seção de parceiros do site.` });
      } else {
        await updatePartner(editingId!, payload);
        sileo.success({ title: "Parceiro atualizado!", description: `As alterações em "${payload.name}" foram salvas.` });
      }
      resetForm();
      await load();
    } catch (err) { sileo.error({ title: "Erro ao salvar parceiro", description: String(err) }); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deletePartner(deleteTarget.id);
      sileo.success({ title: "Parceiro removido!", description: `"${deleteTarget.name}" foi excluído do site.` });
      setDeleteTarget(null);
      await load();
    } catch (err) { sileo.error({ title: "Erro ao excluir", description: String(err) }); }
  };

  const toggleActive = async (p: Partner) => {
    try {
      await updatePartner(p.id, { ...p, active: !p.active });
      sileo.info({ title: p.active ? "Parceiro desativado" : "Parceiro ativado", description: `"${p.name}" ${p.active ? "não será mais exibido" : "voltará a aparecer"} no site.` });
      await load();
    } catch (err) { sileo.error({ title: "Erro ao alterar status", description: String(err) }); }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Parceiros</h1>
          <p className="admin-page-header__subtitle">Gerencie as marcas parceiras exibidas no site — {items.length} cadastrados.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Novo Parceiro</button>
        </div>
      </div>

      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Novo parceiro" : "Editando parceiro"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Nome <span>*</span></label>
              <input className="admin-input" value={form.name || ""} onChange={(e) => { setField("name", e.target.value); if (editingId === "__new__") setField("slug", slugify(e.target.value)); }} placeholder="Ex: Placo Saint-Gobain" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Ordem</label>
              <input className="admin-input" type="number" min={0} value={form.sortOrder ?? 0} onChange={(e) => setField("sortOrder", parseInt(e.target.value) || 0)} />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Logo</label>
              <ImageUpload value={form.logoUrl || ""} onChange={(url) => setField("logoUrl", url)} folder="parceiros" compact />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Website</label>
              <input className="admin-input" type="url" value={form.websiteUrl || ""} onChange={(e) => setField("websiteUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Descrição</label>
              <input className="admin-input" value={form.description || ""} onChange={(e) => setField("description", e.target.value)} placeholder="Breve descrição (opcional)" />
            </div>
            <div className="admin-field" style={{ alignSelf: "end" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer" }}>
                <input type="checkbox" checked={form.active !== false} onChange={(e) => setField("active", e.target.checked)} /> Ativo no site
              </label>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="admin-btn admin-btn--primary" onClick={handleSave} disabled={saving}>{saving ? "Salvando…" : "Salvar"}</button>
            <button className="admin-btn admin-btn--ghost" onClick={resetForm}>Cancelar</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="admin-loading">Carregando parceiros…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{HandshakeIcon}</div>
          <div className="admin-empty__title">Nenhum parceiro cadastrado</div>
          <div className="admin-empty__text">Adicione marcas parceiras para exibi-las no site.</div>
        </div>
      ) : (
        <div className="admin-grid-cards">
          {items.map((p) => (
            <div key={p.id} className={`admin-entity-card${!p.active ? " admin-entity-card--inactive" : ""}`}>
              <div className="admin-entity-card__image">
                {p.logoUrl ? <img src={p.logoUrl} alt={p.name} /> : <span className="admin-entity-card__placeholder">{HandshakeSmIcon}</span>}
              </div>
              <div className="admin-entity-card__body">
                <strong>{p.name}</strong>
                {p.description && <p style={{ fontSize: 12, opacity: 0.6, margin: "4px 0 0" }}>{p.description}</p>}
                {!p.active && <span className="admin-entity-card__badge">Inativo</span>}
              </div>
              <div className="admin-entity-card__actions">
                <button className="admin-table__action-btn" title={p.active ? "Desativar" : "Ativar"} onClick={() => toggleActive(p)}>
                  {p.active ? EyeIcon : EyeOffIcon}
                </button>
                <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(p)}>{EditIcon}</button>
                <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(p)}>{TrashIcon}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Excluir parceiro"
        message={`Tem certeza que deseja remover "${deleteTarget?.name}" da lista de parceiros?`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
