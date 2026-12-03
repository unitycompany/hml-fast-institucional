"use client";

/* ────────────────────────────────────────────────────────
   useFormTracker — lightweight form funnel analytics
   Tracks 3 events per form instance:
     view   → user saw the form (dialog opened / page mounted)
     start  → first field interaction (typing / focus)
     submit → form successfully sent
   ──────────────────────────────────────────────────────── */

import { useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";

export type FormEventType = "view" | "start" | "submit";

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

async function sendFormEvent(formName: string, eventType: FormEventType) {
  try {
    await supabase.from("form_events").insert({
      session_id: getSessionId(),
      form_name: formName,
      event_type: eventType,
      path: typeof window !== "undefined" ? window.location.pathname : "",
      device: getDevice(),
    });
  } catch {
    // analytics should never break the site
  }
}

/**
 * Hook para tracking de funil de formulário.
 * Cada instância (view/start) é rastreada uma única vez por "abertura" do form.
 * Chame `reset()` ao fechar o dialog para permitir re-tracking na próxima abertura.
 */
export function useFormTracker(formName: string) {
  const viewedRef = useRef(false);
  const startedRef = useRef(false);

  /** Registra visualização do form (dialog abriu / página montou) */
  const trackView = useCallback(() => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    sendFormEvent(formName, "view");
  }, [formName]);

  /** Registra primeira interação com campo (focus / input) */
  const trackStart = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    sendFormEvent(formName, "start");
  }, [formName]);

  /** Registra envio bem-sucedido */
  const trackSubmit = useCallback(() => {
    sendFormEvent(formName, "submit");
  }, [formName]);

  /** Reseta flags para permitir tracking em nova abertura */
  const reset = useCallback(() => {
    viewedRef.current = false;
    startedRef.current = false;
  }, []);

  return { trackView, trackStart, trackSubmit, reset };
}
