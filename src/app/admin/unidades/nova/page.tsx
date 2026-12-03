"use client";

/* ────────────────────────────────────────────────────────
   Admin — New Store Unit form (Supabase)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sileo } from "sileo";
import ImageUpload from "../../_components/ImageUpload";
import { createStore } from "../../_services/storesService";
import { slugify } from "../../_utils/slugify";
import { composeABNTAddress, buildMapUrl } from "../../_utils/formatAddress";
import { extractCoordsFromMapUrl, geocodeAddress } from "../../_utils/geocode";
import type { StoreUnit } from "@/app/(site)/lojas/_data/storesDb";

const STATES = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG",
  "PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];

const INITIAL: StoreUnit = {
  id: "",
  name: "",
  city: "",
  state: "",
  addressLine1: "",
  addressLine2: "",
  neighborhood: "",
  zipCode: "",
  phone: "+55 (21) 99288-2282",
  whatsapp: "5521992882282",
  email: "atendimento@fastsistemasconstrutivos.com.br",
  mapUrl: "",
  hours: "08h às 18h",
  hoursWeekend: "08h às 12h",
  imageUrl: "/others/loja-da-fast-sistemas-construtivos.webp",
  lat: undefined,
  lon: undefined,
  comingSoon: false,
};

export default function AdminUnidadesNovaPage() {
  const router = useRouter();
  const [form, setForm] = useState<StoreUnit>(INITIAL);
  const [logradouroNumero, setLogradouroNumero] = useState("");
  const [saving, setSaving] = useState(false);
  const [geocoding, setGeocoding] = useState(false);

  const set = <K extends keyof StoreUnit>(key: K, value: StoreUnit[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  /* ── Auto-slug from name ───────────────────────────────── */
  const setName = (name: string) => {
    setForm((prev) => ({ ...prev, name, id: slugify(name) }));
  };

  /* ── Auto-compose ABNT address ─────────────────────────── */
  const recomposeAddress = useCallback(
    (lNum: string, bairro: string, cidade: string, estado: string, cep: string) => {
      const addr = composeABNTAddress({ logradouroNumero: lNum, bairro, cidade, estado, cep });
      setForm((prev) => ({ ...prev, addressLine1: addr }));
    },
    [],
  );

  const updateLogr = (v: string) => {
    setLogradouroNumero(v);
    recomposeAddress(v, form.neighborhood || "", form.city, form.state, form.zipCode || "");
  };

  const updateBairro = (v: string) => {
    set("neighborhood", v);
    recomposeAddress(logradouroNumero, v, form.city, form.state, form.zipCode || "");
  };

  const updateCidade = (v: string) => {
    set("city", v);
    recomposeAddress(logradouroNumero, form.neighborhood || "", v, form.state, form.zipCode || "");
  };

  const updateEstado = (v: string) => {
    set("state", v);
    recomposeAddress(logradouroNumero, form.neighborhood || "", form.city, v, form.zipCode || "");
  };

  const updateCep = (v: string) => {
    // Mask CEP: 00000-000
    const clean = v.replace(/\D/g, "").slice(0, 8);
    const masked = clean.length > 5 ? `${clean.slice(0, 5)}-${clean.slice(5)}` : clean;
    set("zipCode", masked);
    recomposeAddress(logradouroNumero, form.neighborhood || "", form.city, form.state, masked);
  };

  /* ── Extract coords from map URL ───────────────────────── */
  const handleMapUrlChange = (url: string) => {
    set("mapUrl", url);
    const coords = extractCoordsFromMapUrl(url);
    if (coords) {
      setForm((prev) => ({ ...prev, mapUrl: url, lat: coords.lat, lon: coords.lon }));
      sileo.success({ title: "Coordenadas extraídas!", description: `Latitude ${coords.lat.toFixed(4)}, Longitude ${coords.lon.toFixed(4)} — extraídas automaticamente da URL do Google Maps.` });
    }
  };

  /* ── Auto-generate map URL + geocode ───────────────────── */
  const handleAutoGeocode = async () => {
    if (!form.addressLine1) {
      sileo.warning({ title: "Preencha o endereço primeiro", description: "Informe logradouro, bairro, cidade e estado para buscar as coordenadas automaticamente." });
      return;
    }
    setGeocoding(true);
    try {
      // Auto-generate map URL
      if (!form.mapUrl) {
        const mapUrl = buildMapUrl(form.addressLine1);
        set("mapUrl", mapUrl);
      }
      // Geocode
      const coords = await geocodeAddress(form.addressLine1);
      if (coords) {
        setForm((prev) => ({ ...prev, lat: coords.lat, lon: coords.lon }));
        sileo.success({ title: "Coordenadas encontradas!", description: `Lat: ${coords.lat.toFixed(4)}, Lon: ${coords.lon.toFixed(4)} — localizadas pelo endereço fornecido. O mapa do Google será gerado automaticamente.` });
      } else {
        sileo.warning({ title: "Endereço não encontrado", description: "Não foi possível localizar coordenadas para este endereço. Tente ser mais específico ou cole a URL do Google Maps diretamente." });
      }
    } catch {
      sileo.error({ title: "Erro ao buscar coordenadas", description: "Houve um problema com o serviço de geolocalização. Tente novamente em alguns segundos." });
    } finally {
      setGeocoding(false);
    }
  };

  /* ── Phone mask ────────────────────────────────────────── */
  const maskPhone = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 13);
    if (clean.length <= 2) return `+${clean}`;
    if (clean.length <= 4) return `+${clean.slice(0, 2)} (${clean.slice(2)}`;
    if (clean.length <= 9) return `+${clean.slice(0, 2)} (${clean.slice(2, 4)}) ${clean.slice(4)}`;
    return `+${clean.slice(0, 2)} (${clean.slice(2, 4)}) ${clean.slice(4, 9)}-${clean.slice(9)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.id || !form.name || !form.city || !form.state) {
      sileo.warning({ title: "Campos obrigatórios em branco", description: "Preencha pelo menos o nome da loja, cidade e estado para continuar." });
      return;
    }

    setSaving(true);
    try {
      await createStore(form);
      sileo.success({ title: "Unidade criada com sucesso!", description: `A loja "${form.name}" foi cadastrada e já está disponível no sistema.` });
      router.push("/admin/unidades");
    } catch (err) {
      sileo.error({ title: "Não foi possível criar a unidade", description: `${String(err)}. Verifique se já não existe uma unidade com o mesmo ID.` });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Nova Unidade</h1>
          <p className="admin-page-header__subtitle">Cadastre uma nova loja da rede Fast.</p>
        </div>
        <div className="admin-page-header__actions">
          <Link href="/admin/unidades" className="admin-btn admin-btn--ghost">Cancelar</Link>
          <button className="admin-btn admin-btn--primary" onClick={handleSubmit} disabled={saving}>
            {saving ? "Salvando…" : "Salvar Unidade"}
          </button>
        </div>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        {/* ── Identificação ───────────────────────────────── */}
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Identificação</h2>
          <div className="admin-form-grid">
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Nome da loja <span>*</span></label>
              <input className="admin-input" type="text" value={form.name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Fast Serra - ES" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">ID (slug)</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {form.id || "digite-o-nome"}
              </div>
            </div>
            <div className="admin-field" style={{ alignSelf: "end" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer" }}>
                <input type="checkbox" checked={form.comingSoon || false} onChange={(e) => set("comingSoon", e.target.checked)} />
                Loja em implantação (Em breve)
              </label>
            </div>
          </div>
        </div>

        {/* ── Endereço ────────────────────────────────────── */}
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Endereço</h2>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Cidade <span>*</span></label>
              <input className="admin-input" type="text" value={form.city} onChange={(e) => updateCidade(e.target.value)} placeholder="Serra" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Estado <span>*</span></label>
              <select className="admin-input" value={form.state} onChange={(e) => updateEstado(e.target.value)}>
                <option value="">Selecione...</option>
                {STATES.map((s) => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Logradouro e número</label>
              <input className="admin-input" type="text" value={logradouroNumero} onChange={(e) => updateLogr(e.target.value)} placeholder="R. Vitória, 251" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Bairro</label>
              <input className="admin-input" type="text" value={form.neighborhood || ""} onChange={(e) => updateBairro(e.target.value)} placeholder="Alterosas" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">CEP</label>
              <input className="admin-input" type="text" value={form.zipCode || ""} onChange={(e) => updateCep(e.target.value)} placeholder="00000-000" maxLength={9} />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Complemento</label>
              <input className="admin-input" type="text" value={form.addressLine2 || ""} onChange={(e) => set("addressLine2", e.target.value)} placeholder="Sala, andar, bloco (opcional)" />
            </div>
            {form.addressLine1 && (
              <div className="admin-field admin-field--full">
                <div className="admin-address-preview">
                  <span className="admin-address-preview__label">Endereço formatado (ABNT)</span>
                  {form.addressLine1}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Localização ─────────────────────────────────── */}
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Localização no Mapa</h2>
          <div className="admin-form-grid">
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">URL do Google Maps</label>
              <input className="admin-input" type="url" value={form.mapUrl || ""} onChange={(e) => handleMapUrlChange(e.target.value)} placeholder="Cole a URL do Google Maps aqui — as coordenadas serão extraídas automaticamente" />
              <span className="admin-field__hint">As coordenadas serão preenchidas automaticamente ao colar a URL</span>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Latitude</label>
              <input className="admin-input" type="number" step="0.0001" value={form.lat ?? ""} onChange={(e) => set("lat", e.target.value ? parseFloat(e.target.value) : undefined)} placeholder="-20.1209" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Longitude</label>
              <input className="admin-input" type="number" step="0.0001" value={form.lon ?? ""} onChange={(e) => set("lon", e.target.value ? parseFloat(e.target.value) : undefined)} placeholder="-40.3075" />
            </div>
            <div className="admin-field">
              <button type="button" className="admin-btn admin-btn--outline admin-btn--geocode" onClick={handleAutoGeocode} disabled={geocoding}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></svg>
                {geocoding ? "Buscando…" : "Buscar coordenadas pelo endereço"}
              </button>
            </div>
          </div>
        </div>

        {/* ── Contato ─────────────────────────────────────── */}
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Contato</h2>
          <div className="admin-form-grid admin-form-grid--3">
            <div className="admin-field">
              <label className="admin-field__label">Telefone</label>
              <input className="admin-input" type="text" value={String(form.phone)} onChange={(e) => set("phone", maskPhone(e.target.value))} />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">WhatsApp</label>
              <input className="admin-input" type="text" value={String(form.whatsapp || "")} onChange={(e) => set("whatsapp", e.target.value.replace(/\D/g, "") || undefined)} placeholder="5521992882282" />
              <span className="admin-field__hint">Apenas números, com código do país</span>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">E-mail</label>
              <input className="admin-input" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
            </div>
          </div>
        </div>

        {/* ── Horários ────────────────────────────────────── */}
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Horários</h2>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-field__label">Horário (dias úteis)</label>
              <input className="admin-input" type="text" value={form.hours || ""} onChange={(e) => set("hours", e.target.value)} placeholder="08h às 18h" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Horário (sábado)</label>
              <input className="admin-input" type="text" value={form.hoursWeekend || ""} onChange={(e) => set("hoursWeekend", e.target.value)} placeholder="08h às 12h" />
            </div>
          </div>
        </div>

        {/* ── Imagem ──────────────────────────────────────── */}
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Imagem da Loja</h2>
          <div className="admin-form-grid admin-form-grid--full">
            <div className="admin-field">
              <ImageUpload
                value={form.imageUrl || ""}
                onChange={(url) => set("imageUrl", url)}
                folder="lojas"
              />
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
