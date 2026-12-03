-- ════════════════════════════════════════════════════════
-- Fast Admin — Supabase migration V2
-- Execute este SQL no Supabase SQL Editor
-- Tabelas novas para CMS completo
-- ════════════════════════════════════════════════════════

-- ── Categories (Blog) ───────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_categories (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL UNIQUE,
  slug        TEXT NOT NULL UNIQUE,
  color       TEXT DEFAULT '#D01218',
  description TEXT DEFAULT '',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Tags (Blog) ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_tags (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL UNIQUE,
  slug       TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Authors (Blog) ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_authors (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  slug       TEXT NOT NULL UNIQUE,
  email      TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  bio        TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Add archived column to blog_posts (only if table exists) ──
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'blog_posts') THEN
    ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS archived BOOLEAN DEFAULT FALSE;
  END IF;
END $$;

-- ── Add archived column to store_units (only if table exists) ──
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'store_units') THEN
    ALTER TABLE store_units ADD COLUMN IF NOT EXISTS archived BOOLEAN DEFAULT FALSE;
  END IF;
END $$;

-- ── Partners ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS partners (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  logo_url    TEXT DEFAULT '',
  description TEXT DEFAULT '',
  website_url TEXT DEFAULT '',
  sort_order  INT DEFAULT 0,
  active      BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Clients ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS clients (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  logo_url    TEXT DEFAULT '',
  description TEXT DEFAULT '',
  website_url TEXT DEFAULT '',
  sort_order  INT DEFAULT 0,
  active      BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Hero Banners ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS hero_banners (
  id              SERIAL PRIMARY KEY,
  title           TEXT DEFAULT '',
  image_desktop   TEXT NOT NULL DEFAULT '',
  image_mobile    TEXT NOT NULL DEFAULT '',
  alt             TEXT DEFAULT '',
  redirect_url    TEXT DEFAULT '',
  sort_order      INT DEFAULT 0,
  active          BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── Products ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id              SERIAL PRIMARY KEY,
  name            TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  description     TEXT DEFAULT '',
  image_url       TEXT DEFAULT '',
  badge_text      TEXT DEFAULT '',
  ecommerce_url   TEXT DEFAULT '',
  category_slug   TEXT DEFAULT '',
  brand           TEXT DEFAULT '',
  active          BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── Product Pages (sub-product detail pages) ────────────
CREATE TABLE IF NOT EXISTS product_pages (
  id                      SERIAL PRIMARY KEY,
  slug                    TEXT NOT NULL UNIQUE,
  parent_category         TEXT NOT NULL DEFAULT '',
  title                   TEXT NOT NULL DEFAULT '',
  -- Hero
  hero_title_before       TEXT DEFAULT '',
  hero_title_image        TEXT DEFAULT '',
  hero_title_after        TEXT DEFAULT '',
  hero_description        TEXT DEFAULT '',
  hero_product_image      TEXT DEFAULT '',
  hero_stat_label         TEXT DEFAULT '',
  hero_stat_description   TEXT DEFAULT '',
  hero_stat_percentage    INT DEFAULT 0,
  -- Company branding
  company_image           TEXT DEFAULT '',
  company_title           TEXT DEFAULT '',
  company_description     TEXT DEFAULT '',
  company_color           TEXT DEFAULT '#D01218',
  company_contrast_color  TEXT DEFAULT '#FFFFFF',
  -- Featured product
  featured_product_id     INT REFERENCES products(id),
  featured_product_badge  TEXT DEFAULT '',
  -- Benefits (JSONB array)
  benefits                JSONB DEFAULT '[]'::jsonb,
  -- Gallery (JSONB array)
  gallery                 JSONB DEFAULT '[]'::jsonb,
  -- Advantages counters (JSONB)
  advantages              JSONB DEFAULT '[]'::jsonb,
  active                  BOOLEAN DEFAULT TRUE,
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);

-- ── Product Page ↔ Product (many-to-many for carousels) ──
CREATE TABLE IF NOT EXISTS product_page_items (
  id              SERIAL PRIMARY KEY,
  page_id         INT NOT NULL REFERENCES product_pages(id) ON DELETE CASCADE,
  product_id      INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sort_order      INT DEFAULT 0,
  UNIQUE(page_id, product_id)
);

-- ── Global Settings (key-value) ─────────────────────────
CREATE TABLE IF NOT EXISTS global_settings (
  key         TEXT PRIMARY KEY,
  value       TEXT NOT NULL DEFAULT '',
  label       TEXT DEFAULT '',
  category    TEXT DEFAULT 'geral',
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── RLS for new tables ──────────────────────────────────
ALTER TABLE blog_categories    ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_tags          ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_authors       ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners           ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients            ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_banners       ENABLE ROW LEVEL SECURITY;
ALTER TABLE products           ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_pages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_page_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE global_settings    ENABLE ROW LEVEL SECURITY;

-- Public read
CREATE POLICY "blog_categories_select"    ON blog_categories    FOR SELECT USING (true);
CREATE POLICY "blog_tags_select"          ON blog_tags          FOR SELECT USING (true);
CREATE POLICY "blog_authors_select"       ON blog_authors       FOR SELECT USING (true);
CREATE POLICY "partners_select"           ON partners           FOR SELECT USING (true);
CREATE POLICY "clients_select"            ON clients            FOR SELECT USING (true);
CREATE POLICY "hero_banners_select"       ON hero_banners       FOR SELECT USING (true);
CREATE POLICY "products_select"           ON products           FOR SELECT USING (true);
CREATE POLICY "product_pages_select"      ON product_pages      FOR SELECT USING (true);
CREATE POLICY "product_page_items_select" ON product_page_items FOR SELECT USING (true);
CREATE POLICY "global_settings_select"    ON global_settings    FOR SELECT USING (true);

-- Authenticated write
CREATE POLICY "blog_categories_insert"    ON blog_categories    FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_categories_update"    ON blog_categories    FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_categories_delete"    ON blog_categories    FOR DELETE TO authenticated USING (true);

CREATE POLICY "blog_tags_insert"          ON blog_tags          FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_tags_update"          ON blog_tags          FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_tags_delete"          ON blog_tags          FOR DELETE TO authenticated USING (true);

CREATE POLICY "blog_authors_insert"       ON blog_authors       FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_authors_update"       ON blog_authors       FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_authors_delete"       ON blog_authors       FOR DELETE TO authenticated USING (true);

CREATE POLICY "partners_insert"           ON partners           FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "partners_update"           ON partners           FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "partners_delete"           ON partners           FOR DELETE TO authenticated USING (true);

CREATE POLICY "clients_insert"            ON clients            FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "clients_update"            ON clients            FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "clients_delete"            ON clients            FOR DELETE TO authenticated USING (true);

CREATE POLICY "hero_banners_insert"       ON hero_banners       FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "hero_banners_update"       ON hero_banners       FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "hero_banners_delete"       ON hero_banners       FOR DELETE TO authenticated USING (true);

CREATE POLICY "products_insert"           ON products           FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "products_update"           ON products           FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "products_delete"           ON products           FOR DELETE TO authenticated USING (true);

CREATE POLICY "product_pages_insert"      ON product_pages      FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "product_pages_update"      ON product_pages      FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "product_pages_delete"      ON product_pages      FOR DELETE TO authenticated USING (true);

CREATE POLICY "product_page_items_insert" ON product_page_items FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "product_page_items_update" ON product_page_items FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "product_page_items_delete" ON product_page_items FOR DELETE TO authenticated USING (true);

CREATE POLICY "global_settings_insert"    ON global_settings    FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "global_settings_update"    ON global_settings    FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "global_settings_delete"    ON global_settings    FOR DELETE TO authenticated USING (true);

-- ── Auto updated_at triggers for new tables ─────────────
CREATE TRIGGER trg_partners_updated
  BEFORE UPDATE ON partners FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_clients_updated
  BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_hero_banners_updated
  BEFORE UPDATE ON hero_banners FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_products_updated
  BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_product_pages_updated
  BEFORE UPDATE ON product_pages FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_global_settings_updated
  BEFORE UPDATE ON global_settings FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ── Seed default global settings ────────────────────────
INSERT INTO global_settings (key, value, label, category) VALUES
  ('site_name',    'Fast Sistemas Construtivos', 'Nome do site',    'geral'),
  ('site_url',     'https://fastsistemasconstrutivos.com.br', 'URL do site', 'geral'),
  ('phone',        '+55 (21) 99288-2282',       'Telefone principal',    'contato'),
  ('whatsapp',     '5521992882282',              'WhatsApp (número puro)', 'contato'),
  ('email',        'atendimento@fastsistemasconstrutivos.com.br', 'E-mail principal', 'contato'),
  ('facebook_url', 'https://www.facebook.com/FastSistemasConstrutivos', 'Facebook', 'redes_sociais'),
  ('instagram_url','https://www.instagram.com/fastsistemasconstrutivos', 'Instagram', 'redes_sociais'),
  ('youtube_url',  'https://www.youtube.com/@FastSistemasConstrutivos', 'YouTube', 'redes_sociais'),
  ('linkedin_url', 'https://www.linkedin.com/company/fast-sistemas-construtivos', 'LinkedIn', 'redes_sociais'),
  ('ecommerce_url','https://loja.fastsistemasconstrutivos.com.br', 'Loja Online', 'links'),
  ('webhook_url',  'https://n8n.unitycompany.com.br/webhook/fastsistemas/formularios-dos-sites', 'Webhook formulários', 'integracao'),
  ('supabase_url', '', 'Supabase URL', 'integracao'),
  ('supabase_key', '', 'Supabase Anon Key', 'integracao'),
  ('default_store_phone', '+55 (21) 99288-2282', 'Telefone padrão lojas', 'lojas'),
  ('default_store_email', 'atendimento@fastsistemasconstrutivos.com.br', 'E-mail padrão lojas', 'lojas'),
  ('default_store_image', '/others/loja-da-fast-sistemas-construtivos.png', 'Imagem padrão lojas', 'lojas')
ON CONFLICT (key) DO NOTHING;

-- ── Seed default categories ─────────────────────────────
INSERT INTO blog_categories (name, slug, color) VALUES
  ('Drywall',        'drywall',        '#3B82F6'),
  ('Steel Frame',    'steel-frame',    '#10B981'),
  ('Acústica',       'acustica',       '#8B5CF6'),
  ('Pisos',          'pisos',          '#F59E0B'),
  ('Esquadrias',     'esquadrias',     '#EF4444'),
  ('Forros',         'forros',         '#06B6D4'),
  ('Sustentabilidade','sustentabilidade','#22C55E')
ON CONFLICT (slug) DO NOTHING;

-- ── Seed default author ─────────────────────────────────
INSERT INTO blog_authors (name, slug, email) VALUES
  ('Equipe Fast', 'equipe-fast', 'atendimento@fastsistemasconstrutivos.com.br')
ON CONFLICT (slug) DO NOTHING;
