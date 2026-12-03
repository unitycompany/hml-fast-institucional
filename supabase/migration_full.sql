-- ════════════════════════════════════════════════════════
-- Fast Admin — Migração COMPLETA (V1 + V2)
-- Para banco zerado. Execute no Supabase SQL Editor.
-- ════════════════════════════════════════════════════════


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 1 — Função utilitária                        │
-- └─────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 2 — Tabelas base (V1)                       │
-- └─────────────────────────────────────────────────────┘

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
  archived        BOOLEAN DEFAULT FALSE,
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
  archived        BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 3 — Tabelas novas (V2)                      │
-- └─────────────────────────────────────────────────────┘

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

-- ── Product Pages ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS product_pages (
  id                      SERIAL PRIMARY KEY,
  slug                    TEXT NOT NULL UNIQUE,
  parent_category         TEXT NOT NULL DEFAULT '',
  title                   TEXT NOT NULL DEFAULT '',
  hero_title_before       TEXT DEFAULT '',
  hero_title_image        TEXT DEFAULT '',
  hero_title_after        TEXT DEFAULT '',
  hero_description        TEXT DEFAULT '',
  hero_product_image      TEXT DEFAULT '',
  hero_stat_label         TEXT DEFAULT '',
  hero_stat_description   TEXT DEFAULT '',
  hero_stat_percentage    INT DEFAULT 0,
  company_image           TEXT DEFAULT '',
  company_title           TEXT DEFAULT '',
  company_description     TEXT DEFAULT '',
  company_color           TEXT DEFAULT '#D01218',
  company_contrast_color  TEXT DEFAULT '#FFFFFF',
  featured_product_id     INT REFERENCES products(id),
  featured_product_badge  TEXT DEFAULT '',
  benefits                JSONB DEFAULT '[]'::jsonb,
  gallery                 JSONB DEFAULT '[]'::jsonb,
  advantages              JSONB DEFAULT '[]'::jsonb,
  active                  BOOLEAN DEFAULT TRUE,
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);

-- ── Product Page ↔ Product (many-to-many) ───────────────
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


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 4 — RLS (Row Level Security)                 │
-- └─────────────────────────────────────────────────────┘

ALTER TABLE blog_posts         ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_units        ENABLE ROW LEVEL SECURITY;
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

-- ── Leitura pública ─────────────────────────────────────
CREATE POLICY "blog_posts_select"         ON blog_posts         FOR SELECT USING (true);
CREATE POLICY "store_units_select"        ON store_units        FOR SELECT USING (true);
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

-- ── Escrita autenticada ─────────────────────────────────
CREATE POLICY "blog_posts_insert"    ON blog_posts    FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_posts_update"    ON blog_posts    FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_posts_delete"    ON blog_posts    FOR DELETE TO authenticated USING (true);

CREATE POLICY "store_units_insert"   ON store_units   FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "store_units_update"   ON store_units   FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "store_units_delete"   ON store_units   FOR DELETE TO authenticated USING (true);

CREATE POLICY "blog_categories_insert"  ON blog_categories  FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_categories_update"  ON blog_categories  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_categories_delete"  ON blog_categories  FOR DELETE TO authenticated USING (true);

CREATE POLICY "blog_tags_insert"        ON blog_tags        FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_tags_update"        ON blog_tags        FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_tags_delete"        ON blog_tags        FOR DELETE TO authenticated USING (true);

CREATE POLICY "blog_authors_insert"     ON blog_authors     FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "blog_authors_update"     ON blog_authors     FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "blog_authors_delete"     ON blog_authors     FOR DELETE TO authenticated USING (true);

CREATE POLICY "partners_insert"         ON partners         FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "partners_update"         ON partners         FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "partners_delete"         ON partners         FOR DELETE TO authenticated USING (true);

CREATE POLICY "clients_insert"          ON clients          FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "clients_update"          ON clients          FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "clients_delete"          ON clients          FOR DELETE TO authenticated USING (true);

CREATE POLICY "hero_banners_insert"     ON hero_banners     FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "hero_banners_update"     ON hero_banners     FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "hero_banners_delete"     ON hero_banners     FOR DELETE TO authenticated USING (true);

CREATE POLICY "products_insert"         ON products         FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "products_update"         ON products         FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "products_delete"         ON products         FOR DELETE TO authenticated USING (true);

CREATE POLICY "product_pages_insert"      ON product_pages      FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "product_pages_update"      ON product_pages      FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "product_pages_delete"      ON product_pages      FOR DELETE TO authenticated USING (true);

CREATE POLICY "product_page_items_insert" ON product_page_items FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "product_page_items_update" ON product_page_items FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "product_page_items_delete" ON product_page_items FOR DELETE TO authenticated USING (true);

CREATE POLICY "global_settings_insert"    ON global_settings    FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "global_settings_update"    ON global_settings    FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "global_settings_delete"    ON global_settings    FOR DELETE TO authenticated USING (true);


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 5 — Triggers (auto updated_at)               │
-- └─────────────────────────────────────────────────────┘

CREATE TRIGGER trg_blog_posts_updated
  BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_store_units_updated
  BEFORE UPDATE ON store_units FOR EACH ROW EXECUTE FUNCTION set_updated_at();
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


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 6 — Seeds (dados iniciais)                   │
-- └─────────────────────────────────────────────────────┘

INSERT INTO global_settings (key, value, label, category) VALUES
  ('site_name',            'Fast Sistemas Construtivos',     'Nome do site',           'geral'),
  ('site_url',             'https://fastsistemasconstrutivos.com.br', 'URL do site',   'geral'),
  ('phone',                '+55 (21) 99288-2282',           'Telefone principal',      'contato'),
  ('whatsapp',             '5521992882282',                  'WhatsApp (número puro)',  'contato'),
  ('email',                'atendimento@fastsistemasconstrutivos.com.br', 'E-mail principal', 'contato'),
  ('facebook_url',         'https://www.facebook.com/FastSistemasConstrutivos',  'Facebook',  'redes_sociais'),
  ('instagram_url',        'https://www.instagram.com/fastsistemasconstrutivos', 'Instagram', 'redes_sociais'),
  ('youtube_url',          'https://www.youtube.com/@FastSistemasConstrutivos',  'YouTube',   'redes_sociais'),
  ('linkedin_url',         'https://www.linkedin.com/company/fast-sistemas-construtivos', 'LinkedIn', 'redes_sociais'),
  ('ecommerce_url',        'https://loja.fastsistemasconstrutivos.com.br', 'Loja Online', 'links'),
  ('webhook_url',          'https://n8n.unitycompany.com.br/webhook/fastsistemas/formularios-dos-sites', 'Webhook formulários', 'integracao'),
  ('supabase_url',         '', 'Supabase URL',      'integracao'),
  ('supabase_key',         '', 'Supabase Anon Key', 'integracao'),
  ('default_store_phone',  '+55 (21) 99288-2282',  'Telefone padrão lojas', 'lojas'),
  ('default_store_email',  'atendimento@fastsistemasconstrutivos.com.br', 'E-mail padrão lojas', 'lojas'),
  ('default_store_image',  '/others/loja-da-fast-sistemas-construtivos.png', 'Imagem padrão lojas', 'lojas')
ON CONFLICT (key) DO NOTHING;

INSERT INTO blog_categories (name, slug, color) VALUES
  ('Drywall',         'drywall',         '#3B82F6'),
  ('Steel Frame',     'steel-frame',     '#10B981'),
  ('Acústica',        'acustica',        '#8B5CF6'),
  ('Pisos',           'pisos',           '#F59E0B'),
  ('Esquadrias',      'esquadrias',      '#EF4444'),
  ('Forros',          'forros',          '#06B6D4'),
  ('Sustentabilidade','sustentabilidade', '#22C55E')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO blog_authors (name, slug, email) VALUES
  ('Equipe Fast', 'equipe-fast', 'atendimento@fastsistemasconstrutivos.com.br')
ON CONFLICT (slug) DO NOTHING;
