"use client";

/* ────────────────────────────────────────────────────────
   Admin — Blog Authors management
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import ImageUpload from "../_components/ImageUpload";
import {
  fetchAllAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} from "../_services/authorsService";
import { slugify } from "../_utils/slugify";
import type { BlogAuthor } from "../_types";

const EMPTY: Partial<BlogAuthor> = { name: "", slug: "", email: "", avatarUrl: "", bio: "" };

/* ── Icons ── */
const UserIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;

export default function AdminAutoresPage() {
  const [authors, setAuthors] = useState<BlogAuthor[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [form, setForm] = useState<Partial<BlogAuthor>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogAuthor | null>(null);

  const load = useCallback(async () => {
    try { setAuthors(await fetchAllAuthors()); } catch {
      sileo.error({ title: "Erro ao carregar autores", description: "Tente recarregar a página." });
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => { setEditingId(null); setForm(EMPTY); };

  const startNew = () => { resetForm(); setEditingId("__new__"); };

  const startEdit = (a: BlogAuthor) => {
    setEditingId(a.id);
    setForm({ name: a.name, slug: a.slug, email: a.email || "", avatarUrl: a.avatarUrl || "", bio: a.bio || "" });
  };

  const setField = (k: keyof BlogAuthor, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleNameChange = (v: string) => {
    setForm((p) => ({ ...p, name: v, ...(editingId === "__new__" ? { slug: slugify(v) } : {}) }));
  };

  const handleSave = async () => {
    if (!form.name?.trim()) {
      sileo.warning({ title: "Nome obrigatório", description: "Informe o nome do autor." });
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, slug: form.slug || slugify(form.name!) } as BlogAuthor;
      if (editingId === "__new__") {
        await createAuthor(payload);
        sileo.success({ title: "Autor criado!", description: `"${payload.name}" foi adicionado à lista de autores do blog.` });
      } else {
        await updateAuthor(editingId!, payload);
        sileo.success({ title: "Autor atualizado!", description: `As alterações em "${payload.name}" foram salvas.` });
      }
      resetForm();
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao salvar autor", description: String(err) });
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteAuthor(deleteTarget.id);
      sileo.success({ title: "Autor removido!", description: `"${deleteTarget.name}" foi excluído do sistema.` });
      setDeleteTarget(null);
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao excluir autor", description: String(err) });
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Autores</h1>
          <p className="admin-page-header__subtitle">Gerencie os autores do blog — {authors.length} cadastrados.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Novo Autor</button>
        </div>
      </div>

      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Novo autor" : "Editando autor"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Nome <span>*</span></label>
              <input className="admin-input" value={form.name || ""} onChange={(e) => handleNameChange(e.target.value)} placeholder="Nome completo" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Slug</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {form.slug || "nome-do-autor"}
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">E-mail</label>
              <input className="admin-input" type="email" value={form.email || ""} onChange={(e) => setField("email", e.target.value)} placeholder="autor@email.com" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Avatar</label>
              <ImageUpload value={form.avatarUrl || ""} onChange={(url) => setField("avatarUrl", url)} folder="autores" compact />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Bio</label>
              <textarea className="admin-input" rows={3} value={form.bio || ""} onChange={(e) => setField("bio", e.target.value)} placeholder="Breve biografia do autor" />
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
        <div className="admin-loading">Carregando autores…</div>
      ) : authors.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{UserIcon}</div>
          <div className="admin-empty__title">Nenhum autor cadastrado</div>
          <div className="admin-empty__text">Adicione autores para atribuí-los aos artigos do blog.</div>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Avatar</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th style={{ width: 120 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {authors.map((a) => (
                <tr key={a.id}>
                  <td>
                    {a.avatarUrl ? (
                      <img src={a.avatarUrl} alt={a.name} style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }} />
                    ) : (
                      <span style={{ display: "inline-flex", width: 32, height: 32, borderRadius: "50%", background: "#333", color: "#fff", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600 }}>
                        {a.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </td>
                  <td style={{ fontWeight: 500 }}>{a.name}</td>
                  <td style={{ opacity: 0.6, fontSize: 13 }}>{a.email || "—"}</td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(a)}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
                      <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(a)}>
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
        title="Excluir autor"
        message={`Tem certeza que deseja excluir o autor "${deleteTarget?.name}"?`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
