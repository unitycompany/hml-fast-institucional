/**
 * Analytics Service — consolidated queries for admin dashboard.
 *
 * Architecture:
 *  • `fetchPageViewAnalytics(period)` — fetches page_views ONCE,
 *     derives summary, viewsByDay, topPages, devices, browsers,
 *     referrers, and hourly from the same dataset.
 *     → All numbers are guaranteed consistent.
 *
 *  • `fetchFormAnalytics(period)` — fetches form_events ONCE,
 *     derives funnel and byDay from the same dataset.
 *
 *  • Today/yesterday counts use lightweight HEAD‑only count queries.
 */
import { supabase } from "@/lib/supabase";

/* ══════════════════════════════════════════════════════════
   Types
   ══════════════════════════════════════════════════════════ */

export interface PeriodFilter {
  today?: boolean;
  days?: number;
  from?: string;
  to?: string;
}

export interface AnalyticsSummary {
  totalViews: number;
  uniqueSessions: number;
  avgDurationMs: number;
  todayViews: number;
  yesterdayViews: number;
}

export interface ViewsByDay {
  date: string;
  views: number;
  uniqueSessions: number;
}

export interface TopPage {
  path: string;
  views: number;
  avgDuration: number;
}

export interface DeviceBreakdown {
  device: string;
  count: number;
}

export interface BrowserBreakdown {
  browser: string;
  count: number;
}

export interface ReferrerBreakdown {
  referrer: string;
  count: number;
}

export interface ViewsByHour {
  hour: number;
  views: number;
}

export interface FormFunnelItem {
  form_name: string;
  views: number;
  starts: number;
  submits: number;
}

export interface FormEventsByDay {
  date: string;
  views: number;
  starts: number;
  submits: number;
}

export interface PageViewAnalytics {
  summary: AnalyticsSummary;
  viewsByDay: ViewsByDay[];
  topPages: TopPage[];
  devices: DeviceBreakdown[];
  browsers: BrowserBreakdown[];
  referrers: ReferrerBreakdown[];
  hourly: ViewsByHour[];
}

export interface FormAnalytics {
  funnel: FormFunnelItem[];
  byDay: FormEventsByDay[];
}

/* ══════════════════════════════════════════════════════════
   Helpers
   ══════════════════════════════════════════════════════════ */

/** Convert any ISO/Supabase timestamp to a local‑timezone "YYYY-MM-DD" key. */
function toLocalDateKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Start of today in the browser's timezone, as ISO string. */
function todayStartISO(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

/** Yesterday's midnight‑to‑midnight range (local tz → ISO). */
function yesterdayRangeISO(): { start: string; end: string } {
  const end = new Date();
  end.setHours(0, 0, 0, 0);
  const start = new Date(end);
  start.setDate(start.getDate() - 1);
  return { start: start.toISOString(), end: end.toISOString() };
}

function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

interface ResolvedRange {
  since?: string;
  until?: string;
  dayCount: number;
}

function resolveRange(period: PeriodFilter): ResolvedRange {
  if (period.today) {
    return { since: todayStartISO(), dayCount: 1 };
  }
  if (period.from) {
    const since = new Date(period.from + "T00:00:00").toISOString();
    const until = period.to
      ? new Date(period.to + "T23:59:59.999").toISOString()
      : undefined;
    const fromDate = new Date(period.from);
    const toDate = period.to ? new Date(period.to) : new Date();
    const dayCount = Math.max(
      1,
      Math.ceil((toDate.getTime() - fromDate.getTime()) / 86_400_000) + 1,
    );
    return { since, until, dayCount };
  }
  const days = period.days ?? 30;
  if (days === 0) return { dayCount: 0 };
  return { since: daysAgoISO(days), dayCount: days };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function applyRange(query: any, range: { since?: string; until?: string }) {
  let q = query;
  if (range.since) q = q.gte("created_at", range.since);
  if (range.until) q = q.lte("created_at", range.until);
  return q;
}

/**
 * Generate an array of local‑timezone date keys between range.since
 * and range.since + dayCount. Used to pre‑fill charts so there are no gaps.
 */
function prefillDateKeys(range: ResolvedRange): string[] {
  if (range.dayCount <= 0) return [];
  const keys: string[] = [];
  const start = range.since ? new Date(range.since) : new Date();
  for (let i = 0; i < range.dayCount; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    keys.push(toLocalDateKey(d.toISOString()));
  }
  return keys;
}

/* ── Paginated Supabase fetch ────────────────────────────── */

/**
 * Supabase REST API (PostgREST) defaults to max 1000 rows per request.
 * PAGE_SIZE must match that limit so our "incomplete page" detection works.
 * If it were higher (e.g. 5000) and the server caps at 1000, we'd receive
 * 1000 rows, see 1000 < 5000, and mistakenly stop — always capped at 1000.
 */
const PAGE_SIZE = 1000;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function fetchAllRows(
  table: string,
  columns: string,
  range: ResolvedRange,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const all: any[] = [];
  let offset = 0;

  for (;;) {
    let q = supabase
      .from(table)
      .select(columns)
      .order("id", { ascending: true })
      .range(offset, offset + PAGE_SIZE - 1);
    q = applyRange(q, range);

    const { data, error } = await q;
    if (error) throw error;
    if (!data || data.length === 0) break;

    all.push(...data);
    if (data.length < PAGE_SIZE) break;
    offset += PAGE_SIZE;
  }

  return all;
}

/** HEAD‑only exact count (no data transferred). */
async function countRows(
  table: string,
  range: { since?: string; until?: string },
): Promise<number> {
  let q = supabase
    .from(table)
    .select("*", { count: "exact", head: true });
  q = applyRange(q, range);

  const { count, error } = await q;
  if (error) throw error;
  return count ?? 0;
}

/* ══════════════════════════════════════════════════════════
   Page‑view analytics — single fetch, all metrics
   ══════════════════════════════════════════════════════════ */

export async function fetchPageViewAnalytics(
  period: PeriodFilter = { days: 30 },
): Promise<PageViewAnalytics> {
  const range = resolveRange(period);
  const { start: yStart, end: yEnd } = yesterdayRangeISO();

  // One data fetch + two lightweight counts (today / yesterday)
  const [rows, todayViews, yesterdayViews] = await Promise.all([
    fetchAllRows(
      "page_views",
      "session_id, path, referrer, device, browser, duration_ms, created_at",
      range,
    ),
    countRows("page_views", { since: todayStartISO() }),
    countRows("page_views", { since: yStart, until: yEnd }),
  ]);

  // ── Summary ──────────────────────────────────────────
  const totalViews = rows.length;
  const sessionSet = new Set<string>();
  let durSum = 0;
  let durCount = 0;

  for (const r of rows) {
    sessionSet.add(r.session_id);
    if ((r.duration_ms ?? 0) > 0) {
      durSum += r.duration_ms;
      durCount++;
    }
  }

  const summary: AnalyticsSummary = {
    totalViews,
    uniqueSessions: sessionSet.size,
    avgDurationMs: durCount > 0 ? Math.round(durSum / durCount) : 0,
    todayViews,
    yesterdayViews,
  };

  // ── Views by day ─────────────────────────────────────
  const dayMap = new Map<string, { views: number; sessions: Set<string> }>();
  for (const key of prefillDateKeys(range)) {
    dayMap.set(key, { views: 0, sessions: new Set() });
  }
  for (const r of rows) {
    const key = toLocalDateKey(r.created_at);
    if (!dayMap.has(key)) dayMap.set(key, { views: 0, sessions: new Set() });
    const b = dayMap.get(key)!;
    b.views++;
    b.sessions.add(r.session_id);
  }
  const viewsByDay: ViewsByDay[] = Array.from(dayMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, { views, sessions }]) => ({
      date,
      views,
      uniqueSessions: sessions.size,
    }));

  // ── Top pages ────────────────────────────────────────
  const pageMap = new Map<
    string,
    { views: number; totalDur: number; durN: number }
  >();
  for (const r of rows) {
    const e = pageMap.get(r.path) ?? { views: 0, totalDur: 0, durN: 0 };
    e.views++;
    if ((r.duration_ms ?? 0) > 0) {
      e.totalDur += r.duration_ms;
      e.durN++;
    }
    pageMap.set(r.path, e);
  }
  const topPages: TopPage[] = Array.from(pageMap.entries())
    .map(([path, { views, totalDur, durN }]) => ({
      path,
      views,
      avgDuration: durN > 0 ? Math.round(totalDur / durN) : 0,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  // ── Device breakdown ─────────────────────────────────
  const devMap = new Map<string, number>();
  for (const r of rows) {
    const d = r.device || "desktop";
    devMap.set(d, (devMap.get(d) ?? 0) + 1);
  }
  const devices: DeviceBreakdown[] = Array.from(devMap.entries())
    .map(([device, count]) => ({ device, count }))
    .sort((a, b) => b.count - a.count);

  // ── Browser breakdown ────────────────────────────────
  const brMap = new Map<string, number>();
  for (const r of rows) {
    const b = r.browser || "Desconhecido";
    brMap.set(b, (brMap.get(b) ?? 0) + 1);
  }
  const browsers: BrowserBreakdown[] = Array.from(brMap.entries())
    .map(([browser, count]) => ({ browser, count }))
    .sort((a, b) => b.count - a.count);

  // ── Referrers ────────────────────────────────────────
  const refMap = new Map<string, number>();
  for (const r of rows) {
    let ref = r.referrer || "";
    try {
      if (ref) ref = new URL(ref).hostname;
    } catch {
      /* keep as-is */
    }
    if (!ref) ref = "Direto / Sem referrer";
    refMap.set(ref, (refMap.get(ref) ?? 0) + 1);
  }
  const referrers: ReferrerBreakdown[] = Array.from(refMap.entries())
    .map(([referrer, count]) => ({ referrer, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // ── Hourly pattern ───────────────────────────────────
  const hourly: ViewsByHour[] = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    views: 0,
  }));
  for (const r of rows) {
    const h = new Date(r.created_at).getHours();
    hourly[h].views++;
  }

  return { summary, viewsByDay, topPages, devices, browsers, referrers, hourly };
}

/* ══════════════════════════════════════════════════════════
   Form analytics — single fetch, funnel + byDay
   ══════════════════════════════════════════════════════════ */

const FORM_LABELS: Record<string, string> = {
  contato: "Contato (Popup)",
  produto: "Produto (Popup)",
  "contato-pagina": "Contato (Página /contato)",
};

export async function fetchFormAnalytics(
  period: PeriodFilter = { days: 30 },
): Promise<FormAnalytics> {
  const range = resolveRange(period);
  const rows = await fetchAllRows(
    "form_events",
    "form_name, event_type, created_at",
    range,
  );

  // ── Funnel per form ──────────────────────────────────
  const funnelMap = new Map<
    string,
    { views: number; starts: number; submits: number }
  >();
  for (const r of rows) {
    if (!funnelMap.has(r.form_name))
      funnelMap.set(r.form_name, { views: 0, starts: 0, submits: 0 });
    const e = funnelMap.get(r.form_name)!;
    if (r.event_type === "view") e.views++;
    else if (r.event_type === "start") e.starts++;
    else if (r.event_type === "submit") e.submits++;
  }
  const funnel: FormFunnelItem[] = Array.from(funnelMap.entries())
    .map(([form_name, counts]) => ({
      form_name: FORM_LABELS[form_name] || form_name,
      ...counts,
    }))
    .sort((a, b) => b.views - a.views);

  // ── Events by day (all forms combined) ───────────────
  const dayMap = new Map<
    string,
    { views: number; starts: number; submits: number }
  >();
  for (const key of prefillDateKeys(range)) {
    dayMap.set(key, { views: 0, starts: 0, submits: 0 });
  }
  for (const r of rows) {
    const key = toLocalDateKey(r.created_at);
    if (!dayMap.has(key)) dayMap.set(key, { views: 0, starts: 0, submits: 0 });
    const b = dayMap.get(key)!;
    if (r.event_type === "view") b.views++;
    else if (r.event_type === "start") b.starts++;
    else if (r.event_type === "submit") b.submits++;
  }
  const byDay: FormEventsByDay[] = Array.from(dayMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, counts]) => ({ date, ...counts }));

  return { funnel, byDay };
}
