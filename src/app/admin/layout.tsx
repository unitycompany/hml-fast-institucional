import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./admin.css";
import AdminShell from "./_components/AdminShell";

export const metadata: Metadata = {
  title: {
    default: "Admin — Fast Sistemas Construtivos",
    template: "%s | Admin Fast",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
