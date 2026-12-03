-- ════════════════════════════════════════════════════════
-- Fast Admin — Supabase migration
-- Execute este SQL no Supabase SQL Editor uma única vez
-- ════════════════════════════════════════════════════════

-- ── Blog posts ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
  slug            TEXT PRIMARY KEY,
  title           TEXT NOT NULL,
  excerpt         TEXT DEFAULT '',
  category        TEXT DEFAULT '',
  category_color  TEXT DEFAULT '#D01218',
  cover_image     TEXT DEFAULT '',
  cover_alt       TEXT DEFAULT '',
  published_at    DATE DEFAULT CURRENT_DATE,
  reading_time    TEXT DEFAULT '5 min',
  author          TEXT DEFAULT 'Equipe Fast',
  tags            TEXT[] DEFAULT '{}',
  content         JSONB DEFAULT '[]'::jsonb,
  featured        BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── Store units ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS store_units (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  city            TEXT NOT NULL,
  state           TEXT NOT NULL,
  address_line1   TEXT DEFAULT '',
  address_line2   TEXT DEFAULT '',
  neighborhood    TEXT DEFAULT '',
  zip_code        TEXT DEFAULT '',
  phone           TEXT DEFAULT '',
  whatsapp        TEXT DEFAULT '',
  email           TEXT DEFAULT '',
  map_url         TEXT DEFAULT '',
  hours           TEXT DEFAULT '',
  hours_weekend   TEXT DEFAULT '',
  image_url       TEXT DEFAULT '',
  lat             DOUBLE PRECISION,
  lon             DOUBLE PRECISION,
  coming_soon     BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── RLS ─────────────────────────────────────────────────
ALTER TABLE blog_posts  ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_units ENABLE ROW LEVEL SECURITY;

-- Leitura pública (anon + authenticated)
CREATE POLICY "blog_posts_select" ON blog_posts
  FOR SELECT USING (true);

CREATE POLICY "store_units_select" ON store_units
  FOR SELECT USING (true);

-- Escrita apenas para usuários autenticados
CREATE POLICY "blog_posts_insert" ON blog_posts
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "blog_posts_update" ON blog_posts
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "blog_posts_delete" ON blog_posts
  FOR DELETE TO authenticated USING (true);

CREATE POLICY "store_units_insert" ON store_units
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "store_units_update" ON store_units
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "store_units_delete" ON store_units
  FOR DELETE TO authenticated USING (true);

-- ── Auto updated_at ─────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_blog_posts_updated
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_store_units_updated
  BEFORE UPDATE ON store_units
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
