"use client";

/* ────────────────────────────────────────────────────────
   Admin — Store units list (Supabase)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sileo } from "sileo";
import DataTable, { type Column } from "../_components/DataTable";
import ConfirmModal from "../_components/ConfirmModal";
import { fetchAllStores, deleteStore, createStore } from "../_services/storesService";
import type { StoreUnit } from "@/app/(site)/lojas/_data/storesDb";

/* ── Icons ───────────────────────────────────────────────── */
const PlusIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
);
const EditIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 2.5l3 3L4.5 12.5H1.5v-3l7-7z" /></svg>
);
const TrashIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 4h9M5 4V2.5h4V4M3.5 4v8a1 1 0 001 1h5a1 1 0 001-1V4" /></svg>
);
const MapIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="6" r="2" /><path d="M7 1C4.2 1 2 3.2 2 6c0 3.5 5 7 5 7s5-3.5 5-7c0-2.8-2.2-5-5-5z" /></svg>
);
const DuplicateIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="8" height="8" rx="1" /><path d="M2 10V3a1 1 0 011-1h7" /></svg>
);

export default function AdminUnidadesPage() {
  const router = useRouter();
  const [stores, setStores] = useState<StoreUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      setStores(await fetchAllStores());
    } catch {
      sileo.error({ title: "Erro ao carregar unidades" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── Filter tabs ───────────────────────────────────────── */
  const stateTabs = useMemo(() => [
    { label: "Todos", value: "all" },
    { label: "Ativas", value: "active" },
    { label: "Em breve", value: "soon" },
  ], []);

  const filtered = useMemo(() => {
    if (filter === "active") return stores.filter((s) => !s.comingSoon);
    if (filter === "soon") return stores.filter((s) => s.comingSoon);
    return stores;
  }, [stores, filter]);

  /* ── Delete handler ────────────────────────────────────── */
  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteStore(deleteId);
      setStores((prev) => prev.filter((s) => s.id !== deleteId));
      sileo.success({ title: "Unidade removida!", description: "A unidade foi excluída permanentemente do sistema." });
    } catch {
      sileo.error({ title: "Erro ao excluir unidade", description: "Tente novamente ou verifique se não há dados dependentes." });
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  /* ── Duplicate handler ─────────────────────────────────── */
  const handleDuplicate = async (store: StoreUnit) => {
    try {
      const newId = `${store.id}-copia-${Date.now().toString(36)}`;
      const dup: StoreUnit = { ...store, id: newId, name: `${store.name} (Cópia)` };
      await createStore(dup);
      sileo.success({ title: "Unidade duplicada!", description: `Uma cópia de "${store.name}" foi criada. Você será redirecionado para editá-la.` });
      router.push(`/admin/unidades/${newId}`);
    } catch {
      sileo.error({ title: "Erro ao duplicar unidade", description: "Verifique se não existe uma unidade com o mesmo ID." });
    }
  };

  /* ── Columns ───────────────────────────────────────────── */
  const columns: Column<StoreUnit>[] = [
    {
      key: "name",
      header: "Unidade",
      searchValue: (row) => `${row.name} ${row.city} ${row.state}`,
      render: (row) => (
        <div>
          <div className="admin-table__cell-main">{row.name}</div>
          <div className="admin-table__cell-sub">{row.addressLine1 || `${row.city}, ${row.state}`}</div>
        </div>
      ),
    },
    {
      key: "state",
      header: "Estado",
      searchValue: (row) => row.state,
      render: (row) => <span className="admin-badge admin-badge--gray">{row.state}</span>,
    },
    {
      key: "phone",
      header: "Telefone",
      searchable: false,
      render: (row) => <span style={{ fontSize: 13, fontVariantNumeric: "tabular-nums" }}>{String(row.phone)}</span>,
    },
    {
      key: "hours",
      header: "Horário",
      searchable: false,
      render: (row) => <span style={{ fontSize: 13, color: "var(--color-muted)" }}>{row.hours || "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      searchable: false,
      render: (row) =>
        row.comingSoon ? (
          <span className="admin-badge admin-badge--amber"><span className="admin-badge__dot" /> Em breve</span>
        ) : (
          <span className="admin-badge admin-badge--green"><span className="admin-badge__dot" /> Ativa</span>
        ),
    },
    {
      key: "actions",
      header: "",
      searchable: false,
      render: (row) => (
        <div className="admin-table__actions">
          {row.mapUrl && (
            <a href={row.mapUrl} target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title="Ver no mapa">{MapIcon}</a>
          )}
          <Link href={`/admin/unidades/${row.id}`} className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title="Editar">{EditIcon}</Link>
          <button className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title="Duplicar" onClick={() => handleDuplicate(row)}>{DuplicateIcon}</button>
          <button className="admin-btn admin-btn--danger admin-btn--icon-only admin-btn--sm" title="Excluir" onClick={() => setDeleteId(row.id)}>{TrashIcon}</button>
        </div>
      ),
    },
  ];

  if (loading) return <div className="admin-loading">Carregando unidades…</div>;

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Unidades Fast</h1>
          <p className="admin-page-header__subtitle">Gerencie as lojas e unidades da rede Fast em todo o Brasil.</p>
        </div>
        <div className="admin-page-header__actions">
          <Link href="/admin/unidades/nova" className="admin-btn admin-btn--primary">{PlusIcon} Nova Unidade</Link>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(row) => row.id}
        pageSize={10}
        searchPlaceholder="Buscar unidades..."
        filterTabs={stateTabs}
        activeFilter={filter}
        onFilterChange={setFilter}
        emptyTitle="Nenhuma unidade encontrada"
        emptyText="Adicione a primeira unidade clicando em 'Nova Unidade'."
      />

      <ConfirmModal
        open={!!deleteId}
        title="Excluir unidade"
        message="Tem certeza que deseja excluir esta unidade? Esta ação não pode ser desfeita."
        confirmLabel={deleting ? "Excluindo…" : "Excluir"}
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </>
  );
}
