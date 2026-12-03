"use client";

/* ────────────────────────────────────────────────────────
   Admin — Login page
   ──────────────────────────────────────────────────────── */

import React, { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { sileo } from "sileo";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      sileo.warning({ title: "Preencha todos os campos" });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        sileo.error({ title: "Erro ao entrar", description: error.message });
        return;
      }

      sileo.success({ title: "Bem-vindo!" });
      router.replace("/admin");
    } catch {
      sileo.error({ title: "Erro inesperado" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        {/* Brand */}
        <div className="admin-login__brand">
          <div className="admin-sidebar__brand-icon">F</div>
          <div>
            <div className="admin-login__brand-name">Fast Admin</div>
            <div className="admin-login__brand-label">Painel Administrativo</div>
          </div>
        </div>

        <h1 className="admin-login__title">Entrar</h1>
        <p className="admin-login__subtitle">
          Acesse o painel de gerenciamento da Fast Sistemas Construtivos.
        </p>

        <form className="admin-login__form" onSubmit={handleSubmit}>
          <div className="admin-field">
            <label className="admin-field__label" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              className="admin-input"
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="admin-field">
            <label className="admin-field__label" htmlFor="password">
              Senha
            </label>
            <input
              id="password"
              className="admin-input"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-login__submit"
            disabled={loading}
          >
            {loading ? "Entrando…" : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
