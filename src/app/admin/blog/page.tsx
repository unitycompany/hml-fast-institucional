"use client";

/* ────────────────────────────────────────────────────────
   Admin — Blog articles list (Supabase)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sileo } from "sileo";
import DataTable, { type Column } from "../_components/DataTable";
import ConfirmModal from "../_components/ConfirmModal";
import { fetchAllPosts, deletePost, createPost, updatePost } from "../_services/blogService";
import { triggerDeploy } from "../_services/deployService";
import type { BlogPost } from "@/app/(site)/blog/_data/posts";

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
const EyeIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7s2.5-4 6-4 6 4 6 4-2.5 4-6 4-6-4-6-4z" /><circle cx="7" cy="7" r="1.5" /></svg>
);
const DuplicateIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="8" height="8" rx="1" /><path d="M2 10V3a1 1 0 011-1h7" /></svg>
);
const ArchiveIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="1" width="12" height="3" rx="1" /><path d="M2 4v8a1 1 0 001 1h8a1 1 0 001-1V4" /><path d="M5.5 7h3" /></svg>
);

function formatDateBR(dateStr: string) {
  if (!dateStr) return "—";
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

export default function AdminBlogPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      setPosts(await fetchAllPosts());
    } catch {
      sileo.error({ title: "Erro ao carregar artigos" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── Filter tabs ───────────────────────────────────────── */
  const categories = useMemo(() => {
    const cats = [...new Set(posts.map((p) => p.category))];
    return [{ label: "Todos", value: "all" }, ...cats.map((c) => ({ label: c, value: c }))];
  }, [posts]);

  const filtered = useMemo(() => {
    if (filter === "all") return posts;
    return posts.filter((p) => p.category === filter);
  }, [posts, filter]);

  /* ── Delete handler ────────────────────────────────────── */
  const handleDelete = async () => {
    if (!deleteSlug) return;
    setDeleting(true);
    try {
      await deletePost(deleteSlug);
      triggerDeploy();
      setPosts((prev) => prev.filter((p) => p.slug !== deleteSlug));
      sileo.success({ title: "Artigo removido!", description: `O artigo "${deleteSlug}" foi excluído permanentemente.` });
    } catch {
      sileo.error({ title: "Não foi possível excluir o artigo", description: "Tente novamente. Se o problema persistir, entre em contato com o suporte técnico." });
    } finally {
      setDeleting(false);
      setDeleteSlug(null);
    }
  };

  /* ── Duplicate handler ─────────────────────────────────── */
  const handleDuplicate = async (post: BlogPost) => {
    try {
      const newSlug = `${post.slug}-copia-${Date.now().toString(36)}`;
      const duplicate: BlogPost = {
        ...post,
        slug: newSlug,
        title: `${post.title} (Cópia)`,
        featured: false,
      };
      await createPost(duplicate);
      triggerDeploy();
      sileo.success({ title: "Artigo duplicado!", description: `Uma cópia foi criada. Você será redirecionado para editá-la.` });
      router.push(`/admin/blog/${newSlug}`);
    } catch {
      sileo.error({ title: "Erro ao duplicar artigo", description: "Verifique se não existe um artigo com slug duplicado. Tente novamente." });
    }
  };

  /* ── Archive handler ───────────────────────────────────── */
  const handleArchive = async (post: BlogPost) => {
    const isArchived = (post as unknown as Record<string, unknown>).archived;
    try {
      await updatePost(post.slug, { archived: !isArchived } as unknown as Partial<BlogPost>);
      sileo.success({
        title: isArchived ? "Artigo desarquivado!" : "Artigo arquivado!",
        description: isArchived
          ? `"${post.title}" voltou a ficar visível na listagem normal.`
          : `"${post.title}" foi movido para o arquivo. Pode ser desarquivado a qualquer momento.`,
      });
      await load();
    } catch {
      sileo.error({ title: "Erro ao arquivar artigo", description: "Tente novamente." });
    }
  };

  /* ── Columns ───────────────────────────────────────────── */
  const columns: Column<BlogPost>[] = [
    {
      key: "title",
      header: "Título",
      searchValue: (row) => `${row.title} ${row.excerpt}`,
      render: (row) => (
        <div>
          <div className="admin-table__cell-main" style={{ maxWidth: 360 }}>
            {row.title}
            {row.featured && (
              <span className="admin-badge admin-badge--brand" style={{ marginLeft: 8, fontSize: 10 }}>Destaque</span>
            )}
          </div>
          <div className="admin-table__cell-sub" style={{ maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {row.excerpt}
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Categoria",
      searchValue: (row) => row.category,
      render: (row) => <span className="admin-badge admin-badge--gray">{row.category}</span>,
    },
    {
      key: "author",
      header: "Autor",
      searchValue: (row) => row.author,
      render: (row) => <span style={{ fontSize: 13 }}>{row.author}</span>,
    },
    {
      key: "date",
      header: "Data",
      searchValue: (row) => row.publishedAt,
      render: (row) => (
        <span style={{ fontSize: 13, color: "var(--color-muted)", whiteSpace: "nowrap" }}>
          {formatDateBR(row.publishedAt)}
        </span>
      ),
    },
    {
      key: "reading",
      header: "Leitura",
      searchable: false,
      render: (row) => <span style={{ fontSize: 13, color: "var(--color-muted)" }}>{row.readingTime}</span>,
    },
    {
      key: "actions",
      header: "",
      searchable: false,
      render: (row) => (
        <div className="admin-table__actions">
          <Link href={`/blog/${row.slug}`} target="_blank" className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title="Ver no site">{EyeIcon}</Link>
          <Link href={`/admin/blog/${row.slug}`} className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title="Editar">{EditIcon}</Link>
          <button className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title="Duplicar" onClick={() => handleDuplicate(row)}>{DuplicateIcon}</button>
          <button className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm" title={(row as unknown as Record<string, unknown>).archived ? "Desarquivar" : "Arquivar"} onClick={() => handleArchive(row)}>{ArchiveIcon}</button>
          <button className="admin-btn admin-btn--danger admin-btn--icon-only admin-btn--sm" title="Excluir" onClick={() => setDeleteSlug(row.slug)}>{TrashIcon}</button>
        </div>
      ),
    },
  ];

  if (loading) return <div className="admin-loading">Carregando artigos…</div>;

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Artigos do Blog</h1>
          <p className="admin-page-header__subtitle">Gerencie os artigos publicados no blog da Fast.</p>
        </div>
        <div className="admin-page-header__actions">
          <Link href="/admin/blog/novo" className="admin-btn admin-btn--primary">{PlusIcon} Novo Artigo</Link>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(row) => row.slug}
        pageSize={8}
        searchPlaceholder="Buscar artigos..."
        filterTabs={categories}
        activeFilter={filter}
        onFilterChange={setFilter}
        emptyTitle="Nenhum artigo encontrado"
        emptyText="Publique seu primeiro artigo clicando em 'Novo Artigo'."
      />

      <ConfirmModal
        open={!!deleteSlug}
        title="Excluir artigo"
        message="Tem certeza que deseja excluir este artigo? Esta ação não pode ser desfeita."
        confirmLabel={deleting ? "Excluindo…" : "Excluir"}
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteSlug(null)}
      />
    </>
  );
}
