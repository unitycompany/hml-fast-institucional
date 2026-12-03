"use client";

/* ────────────────────────────────────────────────────────
   Admin — Global Settings (key-value pairs)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import { sileo } from "sileo";
import {
  fetchAllSettings,
  upsertSetting,
  deleteSetting,
} from "../_services/settingsService";
import type { GlobalSetting } from "../_types";

/* ── Icons ── */
const TrashIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z" /></svg>;

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  geral: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22V12h6v10M9 6h.01M15 6h.01M9 10h.01M15 10h.01" /></svg>,
  contato: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg>,
  social: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>,
  seo: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
  integracao: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></svg>,
  outros: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" /><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" /><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" /></svg>,
};

/* Group settings visually by category */
const CATEGORY_LABELS: Record<string, string> = {
  geral: "Informações Gerais",
  contato: "Contato",
  social: "Redes Sociais",
  seo: "SEO & Meta",
  integracao: "Integrações",
  outros: "Outros",
};

const CATEGORY_ORDER = ["geral", "contato", "social", "seo", "integracao", "outros"];

export default function AdminConfiguracoesPage() {
  const [settings, setSettings] = useState<GlobalSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [editedValues, setEditedValues] = useState<Record<string, string>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);

  /* new setting form */
  const [showNewForm, setShowNewForm] = useState(false);
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [newCategory, setNewCategory] = useState("outros");

  const load = useCallback(async () => {
    try { setSettings(await fetchAllSettings()); } catch {
      sileo.error({ title: "Erro ao carregar configurações", description: "Tente recarregar a página." });
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── Group by category ─────────────────────────────── */
  const grouped = CATEGORY_ORDER.reduce<Record<string, GlobalSetting[]>>((acc, cat) => {
    acc[cat] = settings.filter((s) => (s.category || "outros") === cat);
    return acc;
  }, {});

  /* ── Handle edit ───────────────────────────────────── */
  const handleChange = (key: string, value: string) => {
    setEditedValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (setting: GlobalSetting) => {
    const newVal = editedValues[setting.key];
    if (newVal === undefined || newVal === setting.value) return;

    setSavingKey(setting.key);
    try {
      await upsertSetting({ ...setting, value: newVal });
      sileo.success({ title: "Configuração salva!", description: `"${setting.label || setting.key}" foi atualizada para "${newVal}".` });
      setEditedValues((prev) => { const n = { ...prev }; delete n[setting.key]; return n; });
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao salvar", description: String(err) });
    } finally {
      setSavingKey(null);
    }
  };

  /* ── Handle add new ────────────────────────────────── */
  const handleAddNew = async () => {
    if (!newKey.trim()) { sileo.warning({ title: "Chave obrigatória" }); return; }
    try {
      await upsertSetting({ key: newKey.trim(), value: newValue, label: newLabel || newKey, category: newCategory } as GlobalSetting);
      sileo.success({ title: "Configuração adicionada!", description: `"${newLabel || newKey}" foi criada com sucesso.` });
      setShowNewForm(false);
      setNewKey(""); setNewValue(""); setNewLabel(""); setNewCategory("outros");
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao criar", description: String(err) });
    }
  };

  /* ── Handle delete ─────────────────────────────────── */
  const handleDelete = async (setting: GlobalSetting) => {
    if (!confirm(`Excluir a configuração "${setting.label || setting.key}"?`)) return;
    try {
      await deleteSetting(setting.key);
      sileo.success({ title: "Configuração removida!", description: `"${setting.label || setting.key}" foi excluída.` });
      await load();
    } catch (err) {
      sileo.error({ title: "Erro ao excluir", description: String(err) });
    }
  };

  const maskPhone = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 13);
    if (clean.length <= 2) return `+${clean}`;
    if (clean.length <= 4) return `+${clean.slice(0, 2)} (${clean.slice(2)}`;
    if (clean.length <= 9) return `+${clean.slice(0, 2)} (${clean.slice(2, 4)}) ${clean.slice(4)}`;
    return `+${clean.slice(0, 2)} (${clean.slice(2, 4)}) ${clean.slice(4, 9)}-${clean.slice(9)}`;
  };

  const isPhoneKey = (key: string) => key.includes("phone") || key.includes("whatsapp") || key.includes("telefone");

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Configurações Globais</h1>
          <p className="admin-page-header__subtitle">
            Gerencie dados globais do site — {settings.length} configurações.
          </p>
        </div>
        <div className="admin-page-header__actions">
          <button className="admin-btn admin-btn--primary" onClick={() => setShowNewForm(!showNewForm)}>
            + Nova Configuração
          </button>
        </div>
      </div>

      {/* ── New setting form ─────────────────────── */}
      {showNewForm && (
        <div className="admin-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>Nova configuração</h3>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Chave <span>*</span></label>
              <input className="admin-input" value={newKey} onChange={(e) => setNewKey(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))} placeholder="site_name" />
              <span className="admin-field__hint">Apenas letras, números e underscore</span>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Label</label>
              <input className="admin-input" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Nome exibido no painel" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Valor</label>
              <input className="admin-input" value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="Valor da configuração" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Categoria</label>
              <select className="admin-input" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                {CATEGORY_ORDER.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="admin-btn admin-btn--primary" onClick={handleAddNew}>Adicionar</button>
            <button className="admin-btn admin-btn--ghost" onClick={() => setShowNewForm(false)}>Cancelar</button>
          </div>
        </div>
      )}

      {/* ── Settings by category ─────────────────── */}
      {loading ? (
        <div className="admin-loading">Carregando configurações…</div>
      ) : (
        CATEGORY_ORDER.map((cat) => {
          const items = grouped[cat];
          if (!items || items.length === 0) return null;
          return (
            <div key={cat} className="admin-card" style={{ marginBottom: 16 }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                {CATEGORY_ICONS[cat] ?? null}
                {CATEGORY_LABELS[cat] || cat}
              </h3>
              <div className="admin-settings-list">
                {items.map((s) => {
                  const currentValue = editedValues[s.key] ?? s.value;
                  const isDirty = editedValues[s.key] !== undefined && editedValues[s.key] !== s.value;
                  return (
                    <div key={s.key} className="admin-settings-row">
                      <div className="admin-settings-row__label">
                        <strong>{s.label || s.key}</strong>
                        <span className="admin-settings-row__key">{s.key}</span>
                      </div>
                      <div className="admin-settings-row__value">
                        {s.value && s.value.length > 100 ? (
                          <textarea
                            className="admin-input"
                            rows={3}
                            value={currentValue}
                            onChange={(e) => handleChange(s.key, e.target.value)}
                          />
                        ) : (
                          <input
                            className="admin-input"
                            value={isPhoneKey(s.key) ? maskPhone(currentValue) : currentValue}
                            onChange={(e) => handleChange(s.key, isPhoneKey(s.key) ? e.target.value.replace(/\D/g, "") : e.target.value)}
                          />
                        )}
                      </div>
                      <div className="admin-settings-row__actions">
                        {isDirty && (
                          <button
                            className="admin-btn admin-btn--primary admin-btn--sm"
                            onClick={() => handleSave(s)}
                            disabled={savingKey === s.key}
                          >
                            {savingKey === s.key ? "…" : "Salvar"}
                          </button>
                        )}
                        <button
                          className="admin-table__action-btn admin-table__action-btn--danger"
                          title="Excluir"
                          onClick={() => handleDelete(s)}
                        >
                          {TrashIcon}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </>
  );
}
