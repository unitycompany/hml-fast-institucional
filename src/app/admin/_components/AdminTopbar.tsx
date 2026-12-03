"use client";

/* ────────────────────────────────────────────────────────
   Admin — Top bar with breadcrumb
   ──────────────────────────────────────────────────────── */

import Link from "next/link";
import React from "react";
import type { BreadcrumbItem } from "../_types";
import { AdminIcons } from "./AdminSidebar";

interface AdminTopbarProps {
  breadcrumbs: BreadcrumbItem[];
  onMenuToggle: () => void;
  actions?: React.ReactNode;
}

export default function AdminTopbar({ breadcrumbs, onMenuToggle, actions }: AdminTopbarProps) {
  return (
    <header className="admin-topbar">
      <div className="admin-topbar__left">
        <button
          className="admin-topbar__hamburger"
          onClick={onMenuToggle}
          aria-label="Abrir menu"
        >
          {AdminIcons.hamburger}
        </button>

        <nav className="admin-topbar__breadcrumb" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, i) => {
            const isLast = i === breadcrumbs.length - 1;
            return (
              <React.Fragment key={i}>
                {i > 0 && <span className="admin-topbar__breadcrumb-sep">/</span>}
                {isLast ? (
                  <span className="admin-topbar__breadcrumb-current">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href || "#"}>{crumb.label}</Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {actions && <div className="admin-topbar__right">{actions}</div>}
    </header>
  );
}
