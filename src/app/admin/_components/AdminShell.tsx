"use client";

/* ────────────────────────────────────────────────────────
   Admin — Shell (auth + sidebar + topbar + Sileo toaster)
   ──────────────────────────────────────────────────────── */

import React, { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "sileo";
import AuthProvider, { useAuth } from "./AuthProvider";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import type { BreadcrumbItem } from "../_types";

/* ── Breadcrumb builder ──────────────────────────────────── */
const ROUTE_LABELS: Record<string, string> = {
  admin: "Admin",
  blog: "Artigos",
  unidades: "Unidades",
  novo: "Novo Artigo",
  nova: "Nova Unidade",
  login: "Login",
  categorias: "Categorias",
  tags: "Tags",
  autores: "Autores",
  parceiros: "Parceiros",
  clientes: "Clientes",
  banners: "Banners",
  produtos: "Produtos",
  "paginas-produto": "Páginas de Produto",
  configuracoes: "Configurações",

};

function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: BreadcrumbItem[] = [];

  segments.forEach((seg, idx) => {
    const href = "/" + segments.slice(0, idx + 1).join("/");
    const isLast = idx === segments.length - 1;
    const label = ROUTE_LABELS[seg] || decodeURIComponent(seg);
    crumbs.push({ label, href: isLast ? undefined : href });
  });

  return crumbs;
}

/* ── Authenticated Layout ────────────────────────────────── */
function AdminLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { signOut, user } = useAuth();

  const breadcrumbs = buildBreadcrumbs(pathname);

  return (
    <div className="admin-layout">
      <AdminSidebar
        blogCount={0}
        storesCount={0}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSignOut={signOut}
        userEmail={user?.email}
      />

      <div className="admin-main">
        <AdminTopbar
          breadcrumbs={breadcrumbs}
          onMenuToggle={() => setSidebarOpen((p) => !p)}
        />

        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}

/* ── Shell (wraps everything) ────────────────────────────── */
export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login" || pathname === "/admin/login/";

  return (
    <AuthProvider>
      {isLoginPage ? children : <AdminLayout>{children}</AdminLayout>}
      <Toaster position="top-right" />
    </AuthProvider>
  );
}
