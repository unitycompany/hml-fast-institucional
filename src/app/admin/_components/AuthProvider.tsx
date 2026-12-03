"use client";

/* ────────────────────────────────────────────────────────
   Admin — Auth Provider
   Gerencia sessão Supabase + protege rotas admin
   ──────────────────────────────────────────────────────── */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

/* ── Context ──────────────────────────────────────────── */

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve estar dentro de <AuthProvider>");
  return ctx;
}

/* ── Provider ─────────────────────────────────────────── */

const LOGIN_PATH = "/admin/login";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === LOGIN_PATH || pathname === `${LOGIN_PATH}/`;

  /* ── Session bootstrap ──────────────────────────────── */
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  /* ── Route guard ────────────────────────────────────── */
  useEffect(() => {
    if (loading) return;

    if (!user && !isLoginPage) {
      router.replace(LOGIN_PATH);
    }

    if (user && isLoginPage) {
      router.replace("/admin");
    }
  }, [loading, user, isLoginPage, router]);

  /* ── Sign out ───────────────────────────────────────── */
  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    router.replace(LOGIN_PATH);
  }, [router]);

  /* ── Loading screen ─────────────────────────────────── */
  if (loading) {
    return (
      <div className="admin-loading-screen">
        <div className="admin-loading-screen__spinner" />
        <span>Carregando…</span>
      </div>
    );
  }

  /* Allow login page without auth */
  if (!user && isLoginPage) {
    return (
      <AuthContext.Provider value={{ user, loading, signOut }}>
        {children}
      </AuthContext.Provider>
    );
  }

  /* Block unauthenticated access */
  if (!user) {
    return (
      <div className="admin-loading-screen">
        <span>Redirecionando…</span>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
