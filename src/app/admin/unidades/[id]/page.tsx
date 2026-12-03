/* ────────────────────────────────────────────────────────
   Admin — Edit Store Unit (server wrapper)
   ──────────────────────────────────────────────────────── */

import STORE_UNITS from "@/app/(site)/lojas/_data/storesDb";
import EditStoreClient from "./EditStoreClient";

export function generateStaticParams() {
  return STORE_UNITS.map((s) => ({ id: s.id }));
}

export default async function AdminUnidadeEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditStoreClient id={id} />;
}
