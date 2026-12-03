"use client";

/* ────────────────────────────────────────────────────────
   Admin — Sidebar navigation
   ──────────────────────────────────────────────────────── */

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

/* ── Icons (SVG inline for zero-dep) ─────────────────────── */
const Icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="7" height="8" rx="1.5" />
      <rect x="11" y="2" width="7" height="5" rx="1.5" />
      <rect x="2" y="12" width="7" height="6" rx="1.5" />
      <rect x="11" y="9" width="7" height="9" rx="1.5" />
    </svg>
  ),
  blog: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h14M3 8h10M3 12h14M3 16h8" />
    </svg>
  ),
  store: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10V17H17V10" />
      <path d="M1 6L3 2H17L19 6" />
      <path d="M1 6C1 7.1 1.9 8 3 8C4.1 8 5 7.1 5 6C5 7.1 5.9 8 7 8C8.1 8 9 7.1 9 6C9 7.1 9.9 8 11 8C12.1 8 13 7.1 13 6C13 7.1 13.9 8 15 8C16.1 8 17 7.1 17 6C17 7.1 17.9 8 19 8" />
      <path d="M8 17V12H12V17" />
    </svg>
  ),
  tag: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 10V3a1 1 0 011-1h7l8 8-7 7-8-8z" /><circle cx="6" cy="6" r="1" />
    </svg>
  ),
  user: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="3" /><path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    </svg>
  ),
  partner: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l2 2 4-4" /><rect x="2" y="2" width="16" height="16" rx="3" />
    </svg>
  ),
  client: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3h14v14H3z" /><path d="M7 7h6M7 10h4" />
    </svg>
  ),
  banner: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="16" height="12" rx="2" /><path d="M6 12l3-3 2 2 3-3" />
    </svg>
  ),
  product: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2L2 6v8l8 4 8-4V6l-8-4z" /><path d="M2 6l8 4M10 10v8M18 6l-8 4" />
    </svg>
  ),
  pages: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="14" height="14" rx="2" /><path d="M7 3v14M3 7h14" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="3" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
    </svg>
  ),
  report: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 18V8M8 18V4M12 18V10M16 18V6" />
    </svg>
  ),
  back: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 12L6 8L10 4" />
    </svg>
  ),
  hamburger: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 7h14M4 11h14M4 15h14" />
    </svg>
  ),
};

interface AdminSidebarProps {
  blogCount: number;
  storesCount: number;
  isOpen: boolean;
  onClose: () => void;
  onSignOut?: () => void;
  userEmail?: string;
}

export default function AdminSidebar({ blogCount, storesCount, isOpen, onClose, onSignOut, userEmail }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  const linkClass = (href: string) =>
    `admin-sidebar__link ${isActive(href) ? "admin-sidebar__link--active" : ""}`;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 99,
          }}
          onClick={onClose}
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? "admin-sidebar--open" : ""}`}>
        {/* Brand */}
        <div className="admin-sidebar__brand">
          <div className="admin-sidebar__brand-icon">F</div>
          <div className="admin-sidebar__brand-text">
            <span className="admin-sidebar__brand-name">Fast Admin</span>
            <span className="admin-sidebar__brand-label">Painel</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="admin-sidebar__nav">
          <span className="admin-sidebar__section-label">Geral</span>

          <Link href="/admin" className={linkClass("/admin")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.dashboard}</span>
            Dashboard
          </Link>

          <span className="admin-sidebar__section-label">Blog</span>

          <Link href="/admin/blog" className={linkClass("/admin/blog")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.blog}</span>
            Artigos
            {blogCount > 0 && <span className="admin-sidebar__link-badge">{blogCount}</span>}
          </Link>

          <Link href="/admin/categorias" className={linkClass("/admin/categorias")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.tag}</span>
            Categorias
          </Link>

          <Link href="/admin/tags" className={linkClass("/admin/tags")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.tag}</span>
            Tags
          </Link>

          <Link href="/admin/autores" className={linkClass("/admin/autores")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.user}</span>
            Autores
          </Link>

          <span className="admin-sidebar__section-label">Lojas</span>

          <Link href="/admin/unidades" className={linkClass("/admin/unidades")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.store}</span>
            Unidades
            {storesCount > 0 && <span className="admin-sidebar__link-badge">{storesCount}</span>}
          </Link>

          <span className="admin-sidebar__section-label">Produtos</span>

          <Link href="/admin/produtos" className={linkClass("/admin/produtos")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.product}</span>
            Catálogo
          </Link>

          <Link href="/admin/paginas-produto" className={linkClass("/admin/paginas-produto")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.pages}</span>
            Páginas
          </Link>

          <span className="admin-sidebar__section-label">Site</span>

          <Link href="/admin/banners" className={linkClass("/admin/banners")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.banner}</span>
            Banners Hero
          </Link>

          <Link href="/admin/parceiros" className={linkClass("/admin/parceiros")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.partner}</span>
            Parceiros
          </Link>

          <Link href="/admin/clientes" className={linkClass("/admin/clientes")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.client}</span>
            Clientes
          </Link>

          <span className="admin-sidebar__section-label">Sistema</span>

          <Link href="/admin/configuracoes" className={linkClass("/admin/configuracoes")} onClick={onClose}>
            <span className="admin-sidebar__link-icon">{Icons.settings}</span>
            Configurações
          </Link>
        </nav>

        {/* Footer */}
        <div className="admin-sidebar__footer">
          {userEmail && (
            <div className="admin-sidebar__user-email" title={userEmail}>{userEmail}</div>
          )}
          <Link href="/" className="admin-sidebar__back-link">
            {Icons.back}
            Voltar ao site
          </Link>
          {onSignOut && (
            <button className="admin-sidebar__signout" onClick={onSignOut}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M11 11l3-3-3-3M14 8H6" />
              </svg>
              Sair
            </button>
          )}
        </div>
      </aside>
    </>
  );
}

/* Export hamburger icon for top bar usage */
export { Icons as AdminIcons };
