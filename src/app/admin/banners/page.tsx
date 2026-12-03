"use client";

/* ────────────────────────────────────────────────────────
   Admin — Hero Banners management
   Desktop + Mobile upload, sort order, active toggle
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import ConfirmModal from "../_components/ConfirmModal";
import BannerPreviewMockup from "../_components/BannerPreviewMockup";

/* ── Icons ── */
const ImageIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>;
const CheckIcon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>;
const AlertIcon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><path d="M12 9v4M12 17h.01" /></svg>;
const EyeIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>;
const EyeOffIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>;
const EditIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.474 5.408l2.118 2.118m-.756-3.256L12.109 10c-.423.423-.68.99-.72 1.596l-.26 3.452 3.452-.26a2.25 2.25 0 001.596-.72l5.727-5.727a2.25 2.25 0 000-3.182L20.836 4.09a2.25 2.25 0 00-3.118.18z" /><path d="M19 15v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3" /></svg>;
const TrashIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z" /></svg>;
import {
  fetchAllBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} from "../_services/bannersService";
import type { HeroBanner } from "../_types";

const EMPTY: Partial<HeroBanner> = {
  title: "", imageDesktop: "", imageMobile: "", alt: "", redirectUrl: "", sortOrder: 0, active: true,
};

export default function AdminBannersPage() {
  const [items, setItems] = useState<HeroBanner[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | "__new__" | null>(null);
  const [form, setForm] = useState<Partial<HeroBanner>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<HeroBanner | null>(null);

  const load = useCallback(async () => {
    try { setItems(await fetchAllBanners()); } catch {
      sileo.error({ title: "Erro ao carregar banners", description: "Tente recarregar a página." });
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => { setEditingId(null); setForm(EMPTY); };
  const startNew = () => { resetForm(); setEditingId("__new__"); };
  const startEdit = (b: HeroBanner) => {
    setEditingId(b.id);
    setForm({ title: b.title, imageDesktop: b.imageDesktop, imageMobile: b.imageMobile, alt: b.alt || "", redirectUrl: b.redirectUrl || "", sortOrder: b.sortOrder, active: b.active });
  };

  const setField = (k: keyof HeroBanner, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.imageDesktop) {
      sileo.warning({ title: "Imagem desktop obrigatória", description: "Faça upload da imagem desktop do banner." });
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, sortOrder: form.sortOrder ?? 0 } as HeroBanner;
      if (editingId === "__new__") {
        await createBanner(payload);
        sileo.success({ title: "Banner criado!", description: `O banner "${payload.title || "Sem título"}" será exibido na hero do site.` });
      } else {
        await updateBanner(editingId!, payload);
        sileo.success({ title: "Banner atualizado!", description: "As alterações foram salvas." });
      }
      resetForm();
      await load();
    } catch (err) { sileo.error({ title: "Erro ao salvar banner", description: String(err) }); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteBanner(deleteTarget.id);
      sileo.success({ title: "Banner removido!", description: `O banner "${deleteTarget.title || "Sem título"}" foi excluído.` });
      setDeleteTarget(null);
      await load();
    } catch (err) { sileo.error({ title: "Erro ao excluir", description: String(err) }); }
  };

  const toggleActive = async (b: HeroBanner) => {
    try {
      await updateBanner(b.id, { ...b, active: !b.active });
      sileo.info({ title: b.active ? "Banner desativado" : "Banner ativado", description: `O banner ${b.active ? "não será mais exibido" : "voltará a aparecer"} na home.` });
      await load();
    } catch (err) { sileo.error({ title: "Erro ao alterar status", description: String(err) }); }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Banners Hero</h1>
          <p className="admin-page-header__subtitle">Banners rotativos da página principal — {items.length} cadastrados.</p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={startNew}>+ Novo Banner</button>
        </div>
      </div>

      {editingId && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>
            {editingId === "__new__" ? "Novo banner" : "Editando banner"}
          </h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Título (referência interna)</label>
              <input className="admin-input" value={form.title || ""} onChange={(e) => setField("title", e.target.value)} placeholder="Ex: Promoção Verão 2025" autoFocus />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Texto alternativo (alt)</label>
              <input className="admin-input" value={form.alt || ""} onChange={(e) => setField("alt", e.target.value)} placeholder="Descrição da imagem para acessibilidade" />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Imagens do Banner</label>
              <BannerPreviewMockup
                desktopSrc={form.imageDesktop || ""}
                mobileSrc={form.imageMobile || ""}
                onDesktopChange={(url) => setField("imageDesktop", url)}
                onMobileChange={(url) => setField("imageMobile", url)}
                alt={form.alt || form.title || "Banner"}
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Link de redirecionamento</label>
              <input className="admin-input" type="url" value={form.redirectUrl || ""} onChange={(e) => setField("redirectUrl", e.target.value)} placeholder="https://... ou /pagina" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Ordem de exibição</label>
              <input className="admin-input" type="number" min={0} value={form.sortOrder ?? 0} onChange={(e) => setField("sortOrder", parseInt(e.target.value) || 0)} />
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
        <div className="admin-loading">Carregando banners…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty__icon">{ImageIcon}</div>
          <div className="admin-empty__title">Nenhum banner cadastrado</div>
          <div className="admin-empty__text">Adicione banners para a seção hero da página principal.</div>
        </div>
      ) : (
        <div className="admin-banner-list">
          {items.map((b) => (
            <div key={b.id} className={`admin-banner-card${!b.active ? " admin-banner-card--inactive" : ""}`}>
              <div className="admin-banner-card__preview">
                {b.imageDesktop ? (
                  <img src={b.imageDesktop} alt={b.alt || b.title || "Banner"} />
                ) : (
                  <div className="admin-banner-card__placeholder">Sem imagem</div>
                )}
                {!b.active && <span className="admin-banner-card__badge">Inativo</span>}
              </div>
              <div className="admin-banner-card__info">
                <strong>{b.title || "Sem título"}</strong>
                <span style={{ fontSize: 12, opacity: 0.5 }}>Ordem: {b.sortOrder}</span>
                <div className="admin-banner-card__meta">
                  {b.imageMobile ? <><span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "#4ade80" }}>{CheckIcon} Mobile</span></> : <><span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "#fbbf24" }}>{AlertIcon} Sem mobile</span></>}
                  {b.redirectUrl && ` · ${b.redirectUrl}`}
                </div>
              </div>
              <div className="admin-entity-card__actions" style={{ flexDirection: "column" }}>
                <button className="admin-table__action-btn" title={b.active ? "Desativar" : "Ativar"} onClick={() => toggleActive(b)}>
                  {b.active ? EyeIcon : EyeOffIcon}
                </button>
                <button className="admin-table__action-btn" title="Editar" onClick={() => startEdit(b)}>{EditIcon}</button>
                <button className="admin-table__action-btn admin-table__action-btn--danger" title="Excluir" onClick={() => setDeleteTarget(b)}>{TrashIcon}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Excluir banner"
        message={`Tem certeza que deseja excluir o banner "${deleteTarget?.title || "Sem título"}"?`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
