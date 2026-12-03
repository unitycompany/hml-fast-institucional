-- ════════════════════════════════════════════════════════
-- Fast Admin — Analytics tables
-- Execute no Supabase SQL Editor DEPOIS da migration_full.sql
-- ════════════════════════════════════════════════════════

-- ┌─────────────────────────────────────────────────────┐
-- │  Tabela de page views                               │
-- └─────────────────────────────────────────────────────┘
CREATE TABLE IF NOT EXISTS page_views (
  id            BIGSERIAL PRIMARY KEY,
  session_id    TEXT NOT NULL,
  path          TEXT NOT NULL,
  referrer      TEXT DEFAULT '',
  device        TEXT DEFAULT 'desktop',        -- desktop | mobile | tablet
  browser       TEXT DEFAULT '',
  country       TEXT DEFAULT '',
  duration_ms   INTEGER DEFAULT 0,             -- tempo na página em ms
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para consultas rápidas de analytics
CREATE INDEX IF NOT EXISTS idx_page_views_created_at ON page_views (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_path       ON page_views (path);
CREATE INDEX IF NOT EXISTS idx_page_views_session    ON page_views (session_id);
CREATE INDEX IF NOT EXISTS idx_page_views_device     ON page_views (device);

-- ┌─────────────────────────────────────────────────────┐
-- │  RLS — Leitura pública, escrita anônima (insert)    │
-- └─────────────────────────────────────────────────────┘
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

-- Qualquer um pode inserir (tracker do site)
CREATE POLICY "page_views_insert_anon"
  ON page_views FOR INSERT
  WITH CHECK (true);

-- Leitura para todos (dashboard admin)
CREATE POLICY "page_views_select"
  ON page_views FOR SELECT
  USING (true);

-- Apenas autenticados podem deletar (limpeza de dados)
CREATE POLICY "page_views_delete"
  ON page_views FOR DELETE
  TO authenticated USING (true);

-- Permite update anônimo (duration_ms via tracker)
CREATE POLICY "page_views_update_anon"
  ON page_views FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- ┌─────────────────────────────────────────────────────┐
-- │  Tabela de eventos de formulário (funil)            │
-- └─────────────────────────────────────────────────────┘
CREATE TABLE IF NOT EXISTS form_events (
  id            BIGSERIAL PRIMARY KEY,
  session_id    TEXT NOT NULL,
  form_name     TEXT NOT NULL,               -- 'contato' | 'produto' | 'contato-pagina'
  event_type    TEXT NOT NULL,               -- 'view' | 'start' | 'submit'
  path          TEXT DEFAULT '',             -- página onde o evento ocorreu
  device        TEXT DEFAULT 'desktop',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_form_events_created_at ON form_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_events_form_name  ON form_events (form_name);
CREATE INDEX IF NOT EXISTS idx_form_events_event_type ON form_events (event_type);
CREATE INDEX IF NOT EXISTS idx_form_events_session    ON form_events (session_id);

-- ┌─────────────────────────────────────────────────────┐
-- │  RLS — form_events                                  │
-- └─────────────────────────────────────────────────────┘
ALTER TABLE form_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "form_events_insert_anon"
  ON form_events FOR INSERT
  WITH CHECK (true);

CREATE POLICY "form_events_select"
  ON form_events FOR SELECT
  USING (true);

CREATE POLICY "form_events_delete"
  ON form_events FOR DELETE
  TO authenticated USING (true);
