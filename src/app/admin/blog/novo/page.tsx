"use client";

/* ────────────────────────────────────────────────────────
   Admin — New Blog Article form (Supabase)
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sileo } from "sileo";
import TagInput from "../../_components/TagInput";
import ContentBlockEditor from "../../_components/ContentBlockEditor";
import ImageUpload from "../../_components/ImageUpload";
import { createPost } from "../../_services/blogService";
import { triggerDeploy } from "../../_services/deployService";
import { fetchAllCategories } from "../../_services/categoriesService";
import { fetchAllAuthors } from "../../_services/authorsService";
import { fetchAllTags } from "../../_services/tagsService";
import { slugify } from "../../_utils/slugify";
import type { BlogPost, ContentBlock } from "@/app/(site)/blog/_data/posts";
import type { BlogCategory, BlogAuthor, BlogTag } from "../../_types";

/* ── Reading time helper ─────────────────────────────────── */
function calcReadingTime(content: ContentBlock[]): string {
  let words = 0;
  for (const block of content) {
    if ("text" in block && block.text) words += block.text.split(/\s+/).filter(Boolean).length;
    if (block.type === "list") words += block.items.join(" ").split(/\s+/).filter(Boolean).length;
  }
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min`;
}

const INITIAL: BlogPost = {
  slug: "",
  title: "",
  excerpt: "",
  category: "",
  categoryColor: "#D01218",
  coverImage: "",
  coverAlt: "",
  publishedAt: new Date().toISOString().slice(0, 10),
  readingTime: "1 min",
  author: "Equipe Fast",
  tags: [],
  content: [],
  featured: false,
};

export default function AdminBlogNewPage() {
  const router = useRouter();
  const [form, setForm] = useState<BlogPost>(INITIAL);
  const [saving, setSaving] = useState(false);

  /* ── DB lookups ───────────────────────────────────────── */
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [authors, setAuthors] = useState<BlogAuthor[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);

  const loadLookups = useCallback(async () => {
    const [cats, auths, tgs] = await Promise.all([
      fetchAllCategories().catch(() => [] as BlogCategory[]),
      fetchAllAuthors().catch(() => [] as BlogAuthor[]),
      fetchAllTags().catch(() => [] as BlogTag[]),
    ]);
    setCategories(cats);
    setAuthors(auths);
    setTags(tgs);
  }, []);

  useEffect(() => { loadLookups(); }, [loadLookups]);

  /* ── Helpers ──────────────────────────────────────────── */
  const set = <K extends keyof BlogPost>(key: K, value: BlogPost[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setTitle = (title: string) => {
    setForm((prev) => ({ ...prev, title, slug: slugify(title) }));
  };

  const handleCategoryChange = (catName: string) => {
    const match = categories.find((c) => c.name === catName);
    setForm((prev) => ({
      ...prev,
      category: catName,
      categoryColor: match?.color || prev.categoryColor,
    }));
  };

  const handleContentChange = (blocks: ContentBlock[]) => {
    setForm((prev) => ({ ...prev, content: blocks, readingTime: calcReadingTime(blocks) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.slug) {
      sileo.warning({ title: "Preencha título e slug." });
      return;
    }

    setSaving(true);
    try {
      await createPost(form);
      triggerDeploy();
      sileo.success({ title: "Artigo criado com sucesso!" });
      router.push("/admin/blog");
    } catch (err) {
      sileo.error({ title: "Erro ao criar artigo", description: String(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-header__info">
          <h1 className="admin-page-header__title">Novo Artigo</h1>
          <p className="admin-page-header__subtitle">Preencha os campos abaixo para criar um novo artigo no blog.</p>
        </div>
        <div className="admin-page-header__actions">
          <Link href="/admin/blog" className="admin-btn admin-btn--ghost">Cancelar</Link>
          <button className="admin-btn admin-btn--primary" onClick={handleSubmit} disabled={saving}>
            {saving ? "Salvando…" : "Salvar Artigo"}
          </button>
        </div>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Informações Básicas</h2>
          <div className="admin-form-grid">
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Título <span>*</span></label>
              <input className="admin-input" type="text" value={form.title} onChange={(e) => setTitle(e.target.value)} placeholder="Título do artigo" />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Slug</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {form.slug || "digite-o-titulo"}
              </div>
              <span className="admin-field__hint">/blog/{form.slug || "…"}</span>
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Data de publicação</label>
              <input className="admin-input" type="date" value={form.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Resumo (excerpt)</label>
              <textarea className="admin-input" rows={3} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="Breve descrição do artigo para cards e SEO..." />
            </div>

            {/* ── Categoria (select) ──────────────────────── */}
            <div className="admin-field">
              <label className="admin-field__label">Categoria</label>
              <select className="admin-input" value={form.category} onChange={(e) => handleCategoryChange(e.target.value)}>
                <option value="">Selecione uma categoria</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* ── Cor da categoria (auto-preenchida) ─────── */}
            <div className="admin-field">
              <label className="admin-field__label">Cor da categoria</label>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input type="color" value={form.categoryColor} onChange={(e) => set("categoryColor", e.target.value)} style={{ width: 36, height: 36, border: "none", cursor: "pointer", borderRadius: "var(--radius-sm)" }} />
                <div className="admin-field__auto" style={{ flex: 1, margin: 0 }}>
                  <span className="admin-field__auto-badge">AUTO</span>
                  {form.categoryColor}
                </div>
              </div>
            </div>

            {/* ── Autor (select) ─────────────────────────── */}
            <div className="admin-field">
              <label className="admin-field__label">Autor</label>
              <select className="admin-input" value={form.author} onChange={(e) => set("author", e.target.value)}>
                <option value="">Selecione um autor</option>
                {authors.map((a) => (
                  <option key={a.id} value={a.name}>{a.name}</option>
                ))}
              </select>
            </div>

            {/* ── Tempo de leitura (dinâmico) ────────────── */}
            <div className="admin-field">
              <label className="admin-field__label">Tempo de leitura</label>
              <div className="admin-field__auto">
                <span className="admin-field__auto-badge">AUTO</span>
                {form.readingTime}
              </div>
              <span className="admin-field__hint">Calculado automaticamente pelo conteúdo</span>
            </div>

            {/* ── Tags (multi-select do banco) ───────────── */}
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Tags</label>
              <TagInput value={form.tags} onChange={(t) => set("tags", t)} options={tags.map((t) => ({ name: t.name }))} />
              <span className="admin-field__hint">Selecione tags existentes ou digite para criar</span>
            </div>

            <div className="admin-field" style={{ alignSelf: "end" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer" }}>
                <input type="checkbox" checked={form.featured || false} onChange={(e) => set("featured", e.target.checked)} />
                Artigo em destaque
              </label>
            </div>
          </div>
        </div>

        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Imagem de Capa</h2>
          <div className="admin-form-grid">
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Imagem</label>
              <ImageUpload
                value={form.coverImage}
                onChange={(url) => set("coverImage", url)}
                folder="blog"
              />
            </div>
            <div className="admin-field admin-field--full">
              <label className="admin-field__label">Alt text</label>
              <input className="admin-input" type="text" value={form.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} placeholder="Descrição da imagem de capa" />
            </div>
          </div>
        </div>

        <div className="admin-form-section">
          <h2 className="admin-form-section__title">Conteúdo do Artigo</h2>
          <p style={{ fontSize: 13, color: "var(--color-muted)", marginBottom: 16 }}>
            {form.content.length} bloco(s) de conteúdo
          </p>
          <ContentBlockEditor blocks={form.content} onChange={handleContentChange} />
        </div>
      </form>
    </>
  );
}
