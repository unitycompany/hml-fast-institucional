"use client";

/* ────────────────────────────────────────────────────────
   Admin — DataTable (reusable)
   ──────────────────────────────────────────────────────── */

import React, { useMemo, useState } from "react";

/* ── Icons ───────────────────────────────────────────────── */
const SearchIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </svg>
);

const ChevronLeft = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3L5 7L9 11" />
  </svg>
);

const ChevronRight = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3L9 7L5 11" />
  </svg>
);

/* ── Column definition ───────────────────────────────────── */
export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  searchable?: boolean;
  /** Text extractor for search (defaults to render → string) */
  searchValue?: (row: T) => string;
}

/* ── Props ────────────────────────────────────────────────── */
interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  pageSize?: number;
  searchPlaceholder?: string;
  toolbarActions?: React.ReactNode;
  emptyIcon?: React.ReactNode;
  emptyTitle?: string;
  emptyText?: string;
  filterTabs?: { label: string; value: string }[];
  onFilterChange?: (value: string) => void;
  activeFilter?: string;
}

export default function DataTable<T>({
  columns,
  data,
  rowKey,
  pageSize = 10,
  searchPlaceholder = "Buscar...",
  toolbarActions,
  emptyIcon,
  emptyTitle = "Nenhum item encontrado",
  emptyText = "Tente ajustar a busca ou filtros.",
  filterTabs,
  onFilterChange,
  activeFilter = "all",
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  /* ── Filter by search ──────────────────────────────────── */
  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        if (col.searchable === false) return false;
        const val = col.searchValue
          ? col.searchValue(row)
          : String(col.render(row) ?? "");
        return val.toLowerCase().includes(q);
      }),
    );
  }, [data, search, columns]);

  /* ── Pagination ────────────────────────────────────────── */
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);

  /* Reset page on search change */
  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  return (
    <div className="admin-table-wrapper">
      {/* Toolbar */}
      <div className="admin-table-toolbar">
        <div className="admin-table-toolbar__left">
          <div className="admin-search">
            <span className="admin-search__icon">{SearchIcon}</span>
            <input
              className="admin-search__input"
              type="text"
              placeholder={searchPlaceholder}
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          {filterTabs && filterTabs.length > 0 && (
            <>
              {filterTabs.map((tab) => (
                <button
                  key={tab.value}
                  className={`admin-filter-btn ${activeFilter === tab.value ? "admin-filter-btn--active" : ""}`}
                  onClick={() => onFilterChange?.(tab.value)}
                >
                  {tab.label}
                </button>
              ))}
            </>
          )}
        </div>

        {toolbarActions && (
          <div className="admin-table-toolbar__right">{toolbarActions}</div>
        )}
      </div>

      {/* Table */}
      {pageData.length > 0 ? (
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((col) => (
                  <td key={col.key}>{col.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="admin-empty">
          {emptyIcon && <div className="admin-empty__icon">{emptyIcon}</div>}
          <div className="admin-empty__title">{emptyTitle}</div>
          <div className="admin-empty__text">{emptyText}</div>
        </div>
      )}

      {/* Pagination */}
      {filtered.length > pageSize && (
        <div className="admin-pagination">
          <span className="admin-pagination__info">
            {start + 1}–{Math.min(start + pageSize, filtered.length)} de {filtered.length}
          </span>
          <div className="admin-pagination__controls">
            <button
              className="admin-pagination__btn"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Página anterior"
            >
              {ChevronLeft}
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
              .map((p, idx, arr) => (
                <React.Fragment key={p}>
                  {idx > 0 && arr[idx - 1] !== p - 1 && (
                    <span style={{ padding: "0 4px", color: "var(--color-muted)" }}>…</span>
                  )}
                  <button
                    className={`admin-pagination__btn ${p === safePage ? "admin-pagination__btn--active" : ""}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                </React.Fragment>
              ))}

            <button
              className="admin-pagination__btn"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Próxima página"
            >
              {ChevronRight}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
