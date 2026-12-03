"use client";

/* ────────────────────────────────────────────────────────
   Analytics Tracker — lightweight page view + time on page
   Sends data to Supabase `page_views` table.
   Apenas caminhos do site público (/blog, /drywall, etc).
   ──────────────────────────────────────────────────────── */

import { useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

/* ── Helpers ─────────────────────────────────────────────── */

function getSessionId(): string {
  const key = "fast_sid";
  let sid = sessionStorage.getItem(key);
  if (!sid) {
    sid = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(key, sid);
  }
  return sid;
}

function getDevice(): "desktop" | "mobile" | "tablet" {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent;
  if (/iPad|Tablet|PlayBook/i.test(ua) || (ua.includes("Android") && !ua.includes("Mobile"))) return "tablet";
  if (/iPhone|iPod|Android.*Mobile|webOS|BlackBerry|Opera Mini|IEMobile/i.test(ua)) return "mobile";
  return "desktop";
}

function getBrowser(): string {
  if (typeof navigator === "undefined") return "";
  const ua = navigator.userAgent;
  if (ua.includes("Firefox/")) return "Firefox";
  if (ua.includes("Edg/")) return "Edge";
  if (ua.includes("OPR/") || ua.includes("Opera")) return "Opera";
  if (ua.includes("Chrome/") && !ua.includes("Edg/")) return "Chrome";
  if (ua.includes("Safari/") && !ua.includes("Chrome")) return "Safari";
  return "Outro";
}

/* ── Component ───────────────────────────────────────────── */

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const entryTime = useRef<number>(Date.now());
  const currentPath = useRef<string>(pathname);
  const rowId = useRef<number | null>(null);
  /** Guards against React StrictMode double-firing the effect */
  const tracked = useRef(false);
  /**
   * Set when flush() fires before the insert from track() has resolved.
   * The pending duration is applied as soon as the insert resolves.
   */
  const pendingDuration = useRef<number | null>(null);

  /**
   * Capture elapsed time and persist it.
   * Intentionally synchronous so the duration snapshot happens before
   * entryTime is reset in the same effect run.
   */
  const flush = useCallback(() => {
    const duration = Date.now() - entryTime.current;
    if (rowId.current !== null) {
      const id = rowId.current;
      rowId.current = null;
      supabase
        .from("page_views")
        .update({ duration_ms: duration })
        .eq("id", id)
        .then(() => {});
    } else {
      // Race condition: the insert from track() hasn't resolved yet.
      // Store the duration so track() can apply it once we have an id.
      pendingDuration.current = duration;
    }
  }, []);

  const track = useCallback(async (path: string) => {
    try {
      const { data } = await supabase
        .from("page_views")
        .insert({
          session_id: getSessionId(),
          path,
          referrer: document.referrer || "",
          device: getDevice(),
          browser: getBrowser(),
          duration_ms: 0,
        })
        .select("id")
        .single();
      if (data) {
        if (pendingDuration.current !== null) {
          // Apply the flush that happened before we got the id
          const dur = pendingDuration.current;
          pendingDuration.current = null;
          supabase
            .from("page_views")
            .update({ duration_ms: dur })
            .eq("id", data.id)
            .then(() => {});
        } else {
          rowId.current = data.id;
        }
      }
    } catch {
      // analytics should never break the site
      pendingDuration.current = null;
    }
  }, []);

  // Track page changes
  useEffect(() => {
    // Flush previous page duration
    if (currentPath.current !== pathname) {
      flush();
      tracked.current = false; // new page — allow tracking
    }

    // StrictMode guard: only insert a new row once per pathname
    if (!tracked.current) {
      tracked.current = true;
      entryTime.current = Date.now();
      currentPath.current = pathname;
      track(pathname);
    }

    // ── Periodic heartbeat: update duration every 30s ────
    // Ensures duration is captured even if visibilitychange never fires
    // (mobile browser kill, laptop lid close, crash, etc.)
    const heartbeat = setInterval(() => {
      if (rowId.current !== null) {
        const duration = Date.now() - entryTime.current;
        supabase
          .from("page_views")
          .update({ duration_ms: duration })
          .eq("id", rowId.current)
          .then(() => {});
      }
    }, 30_000);

    // On unload / tab switch, persist final duration via fetch keepalive
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        const duration = Date.now() - entryTime.current;
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        if (supabaseUrl && supabaseKey) {
          if (rowId.current) {
            const url = `${supabaseUrl}/rest/v1/page_views?id=eq.${rowId.current}`;
            const headers = {
              "Content-Type": "application/json",
              "apikey": supabaseKey,
              "Authorization": `Bearer ${supabaseKey}`,
              "Prefer": "return=minimal",
            };
            // sendBeacon doesn't support custom headers, so use fetch keepalive instead
            fetch(url, {
              method: "PATCH",
              headers,
              body: JSON.stringify({ duration_ms: duration }),
              keepalive: true,
            }).catch(() => {});
          } else {
            // Race condition: insert still in-flight — store duration for track() to apply
            pendingDuration.current = duration;
          }
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      clearInterval(heartbeat);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pathname, flush, track]);

  return null; // invisible component
}
