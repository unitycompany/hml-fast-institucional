"use client";

/* ────────────────────────────────────────────────────────
   Admin — Clients management
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import ImageUpload from "../_components/ImageUpload";

/* ── Icons ── */
const BuildingIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22V12h6v10M9 6h.01M15 6h.01M9 10h.01M15 10h.01" /></svg>;
const BuildingSmIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22V12h6v10M9 6h.01M15 6h.01M9 10h.01M15 10h.01" /></svg>;
const EyeIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>;
const EyeOffIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>;
const EditIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" /></svg>;
const TrashIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z" /></svg>;
import {
  fetchAllClients,
  createClient,
  updateClient,
  deleteClient,
} from "../_services/clientsService";
import { slugify } from "../_utils/slugify";
import type { Client } from "../_types";

const EMPTY: Partial<Client> = { name: "", slug: "", logoUrl: "", description: "", websiteUrl: "", sortOrder: 0, active: true };

export default function AdminClientesPage() {
  const [items, setItems] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [form, setForm] = useState<Partial<Client>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Client | null>(null);

  const load = useCallback(async () => {
    try { setItems(await fetchAllClients()); } catch {
      sileo.error({ title: "Erro ao carregar clientes", description: "Verifique a conexão e tente recarregar." });
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => { setEditingId(null); setForm(EMPTY); };
  const startNew = () => { resetForm(); setEditingId("__new__"); };
  const startEdit = (c: Client) => {
    setEditingId(c.id);
    setForm({ name: c.name, slug: c.slug, logoUrl: c.logoUrl || "", description: c.description || "", websiteUrl: c.websiteUrl || "", sortOrder: c.sortOrder, active: c.active });
  };

  const setField = (k: keyof Client, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name?.trim()) { sileo.warning({ title: "Nome obrigatório" }); return; }
    setSaving(true);
    try {
      const payload = { ...form, slug: form.slug || slugify(form.name!), sortOrder: form.sortOrder ?? 0 } as Client;
      if (editingId === "__new__") {
        await createClient(payload);
        sileo.success({ title: "Cliente adicionado!", description: `"${payload.name}" aparecerá na seção de clientes.` });
      } else {
        await updateClient(editingId!, payload);
        sileo.success({ title: "Cliente atualizado!", description: `As alterações em "${payload.name}" foram salvas.` });
      }
      resetForm();
      await load();
    } catch (err) { sileo.error({ title: "Erro ao salvar cliente", description: String(err) }); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteClient(deleteTarget.id);
      sileo.success({ title: "Cliente removido!", description: `"${deleteTarget.name}" foi excluído.` });
      setDeleteTarget(null);
      await load();
    } catch (err) { sileo.error({ title: "Erro ao excluir", description: String(err) }); }
  };

  const toggleActive = async (c: Client) => {
    try {
      await updateClient(c.id, { ...c, active: !c.active });
      sileo.info({ title: c.active ? "Cliente desativado" : "Cliente ativado", description: `"${c.name}" ${c.active ? "não será mais exibido" : "voltará a aparecer"} no site.` });
      await load();
    } catch (err) { sileo.error({ title: "Erro ao alterar status", description: String(err) }); }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Clientes</h1>
          <p className="admin-page-header__subtitle">Empresas que confiaram na Fast — {items.length} cadastradas.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Novo Cliente</button>
        </div>
      </div>

      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Novo cliente" : "Editando cliente"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Nome <span>*</span></label>
              <input className="admin-input" value={form.name || ""} onChange={(e) => { setField("name", e.target.value); if (editingId === "__new__") setField("slug", slugify(e.target.value)); }} placeholder="Ex: MRV Engenharia" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Ordem</label>
              <input className="admin-input" type="number" min={0} value={form.sortOrder ?? 0} onChange={(e) => setField("sortOrder", parseInt(e.target.value) || 0)} />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Logo</label>
              <ImageUpload value={form.logoUrl || ""} onChange={(url) => setField("logoUrl", url)} folder="clientes" compact />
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
        <div className="admin-loading">Carregando clientes…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{BuildingIcon}</div>
          <div className="admin-empty__title">Nenhum cliente cadastrado</div>
          <div className="admin-empty__text">Adicione as empresas que já confiaram na Fast.</div>
        </div>
      ) : (
        <div className="admin-grid-cards">
          {items.map((c) => (
            <div key={c.id} className={`admin-entity-card${!c.active ? " admin-entity-card--inactive" : ""}`}>
              <div className="admin-entity-card__image">
                {c.logoUrl ? <img src={c.logoUrl} alt={c.name} /> : <span className="admin-entity-card__placeholder">{BuildingSmIcon}</span>}
              </div>
              <div className="admin-entity-card__body">
                <strong>{c.name}</strong>
                {c.description && <p style={{ fontSize: 12, opacity: 0.6, margin: "4px 0 0" }}>{c.description}</p>}
                {!c.active && <span className="admin-entity-card__badge">Inativo</span>}
              </div>
              <div className="admin-entity-card__actions">
                <button className="admin-table__action-btn" title={c.active ? "Desativar" : "Ativar"} onClick={() => toggleActive(c)}>
                  {c.active ? EyeIcon : EyeOffIcon}
                </button>
                <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(c)}>{EditIcon}</button>
                <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(c)}>{TrashIcon}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Excluir cliente"
        message={`Tem certeza que deseja remover "${deleteTarget?.name}" da lista de clientes?`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
