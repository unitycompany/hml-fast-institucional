"use client";

/* ────────────────────────────────────────────────────────
   Admin — Stat Card
   ──────────────────────────────────────────────────────── */

import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  color?: "brand" | "blue" | "green" | "amber";
}

export default function StatCard({ icon, value, label, color = "brand" }: StatCardProps) {
  return (
    <div className="admin-stat-card">
      <div className="admin-stat-card__header">
        <div className={`admin-stat-card__icon admin-stat-card__icon--${color}`}>
          {icon}
        </div>
      </div>
      <div className="admin-stat-card__value">{value}</div>
      <div className="admin-stat-card__label">{label}</div>
    </div>
  );
}
