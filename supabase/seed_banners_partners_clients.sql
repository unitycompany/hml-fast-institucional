-- ============================================================
--  SEED  —  hero_banners  ·  partners  ·  clients
--  Popula as tabelas que o site já exibe via dados hardcoded.
--  Idempotente: usa ON CONFLICT DO NOTHING.
-- ============================================================

-- ──────────────────────────────────────────────────────────
--  1. BANNERS (hero_banners)
-- ──────────────────────────────────────────────────────────
INSERT INTO hero_banners (title, image_desktop, image_mobile, alt, redirect_url, sort_order, active)
VALUES
  (
    'Fast Sistemas Construtivos',
    '/banners/banner-03-desktop.png',
    '/banners/banner-03-mobile.png',
    'Entre em contato com a Fast Sistemas Construtivos',
    '/sobre',
    1,
    TRUE
  ),
  (
    'Soluções em Acústica',
    '/banners/banner-02-desktop.png',
    '/banners/banner-02-mobile.png',
    'Soluções em Acústica para ambientes residenciais e comerciais',
    '/atacado',
    2,
    TRUE
  ),
  (
    'Drywall, Acústica e Steel Frame',
    '/banners/banner-01-desktop.png',
    '/banners/banner-01-mobile.png',
    'Drywall, Acústica e Steel Frame — Fast Sistemas Construtivos',
    'https://shop.fastsistemasconstrutivos.com.br',
    3,
    TRUE
  )
ON CONFLICT DO NOTHING;


-- ──────────────────────────────────────────────────────────
--  2. PARCEIROS (partners)
-- ──────────────────────────────────────────────────────────
INSERT INTO partners (name, slug, logo_url, description, website_url, sort_order, active)
VALUES
  (
    'Saint-Gobain',
    'saint-gobain',
    '/brands/saint-gobain.png',
    'Grupo francês fundado em 1665, líder mundial em materiais de construção.',
    'https://www.saint-gobain.com.br',
    1,
    TRUE
  ),
  (
    'Placo',
    'placo',
    '/brands/placo.svg',
    'Marca Saint-Gobain nº 1 mundial em sistemas Drywall: chapas de gesso, paredes e forros.',
    'https://www.plfraco.com.br',
    2,
    TRUE
  ),
  (
    'Isover',
    'isover',
    '/brands/isover.svg',
    'Marca Saint-Gobain líder mundial em lã de vidro para isolamento térmico e acústico.',
    'https://www.isover.com.br',
    3,
    TRUE
  ),
  (
    'Ecophon',
    'ecophon',
    '/brands/ecophon.svg',
    'Marca Saint-Gobain especialista em forros acústicos para escolas, escritórios e hospitais.',
    'https://www.ecophon.com.br',
    4,
    TRUE
  ),
  (
    'Quartzolit',
    'quartzolit',
    '/brands/quartzolit.svg',
    'Marca Saint-Gobain especialista em argamassas colantes, rejuntes e impermeabilizantes.',
    'https://www.quartzolit.com.br',
    5,
    TRUE
  ),
  (
    'Brasilit',
    'brasilit',
    '/brands/brasilit.svg',
    'Marca Saint-Gobain líder em telhas de fibrocimento, caixas d''água e placas cimentícias.',
    'https://www.brasilit.com.br',
    6,
    TRUE
  ),
  (
    'Adfors',
    'adfors',
    '/brands/adfors.svg',
    'Marca Saint-Gobain de telas e malhas de fibra de vidro para reforço de fachadas EIFS/ETICS.',
    'https://www.adfors.com',
    7,
    TRUE
  ),
  (
    'Tekbond',
    'tekbond',
    '/brands/tekbond.png',
    'Fabricante brasileira de adesivos, selantes, espumas PU e soluções de fixação.',
    'https://www.tekbond.com.br',
    8,
    TRUE
  ),
  (
    'Ruffino',
    'ruffino',
    '/brands/ruffino.png',
    'Fabricante brasileira especializada em pisos vinílicos, laminados e rodapés de alta qualidade.',
    'https://www.ruffino.com.br',
    9,
    TRUE
  )
ON CONFLICT DO NOTHING;


-- ──────────────────────────────────────────────────────────
--  3. CLIENTES (clients)
-- ──────────────────────────────────────────────────────────
INSERT INTO clients (name, slug, logo_url, description, website_url, sort_order, active)
VALUES
  (
    'Maracanã',
    'maracana',
    '/brands/maracana.jpg',
    'Estádio Jornalista Mário Filho — um dos maiores ícones do esporte mundial.',
    '',
    1,
    TRUE
  ),
  (
    'McDonald''s',
    'mcdonalds',
    '/brands/mcdonald.svg',
    'Maior rede de fast food do mundo, presente em mais de 100 países.',
    'https://www.mcdonalds.com.br',
    2,
    TRUE
  ),
  (
    'Olimpíadas Rio 2016',
    'olimpiadas-rio-2016',
    '/brands/olimpiadas.svg',
    'Jogos Olímpicos de 2016, realizados no Rio de Janeiro.',
    '',
    3,
    TRUE
  ),
  (
    'Localiza',
    'localiza',
    '/brands/localiza.svg',
    'Maior empresa de aluguel de carros da América Latina.',
    'https://www.localiza.com',
    4,
    TRUE
  ),
  (
    'Smart Fit',
    'smart-fit',
    '/brands/smartfit.svg',
    'Maior rede de academias da América Latina.',
    'https://www.smartfit.com.br',
    5,
    TRUE
  ),
  (
    'SESC',
    'sesc',
    '/brands/sesc.svg',
    'Serviço Social do Comércio — instituição voltada ao bem-estar social e cultural.',
    'https://www.sesc.com.br',
    6,
    TRUE
  ),
  (
    'Torra Torra',
    'torra-torra',
    '/brands/torra.jpg',
    'Rede varejista de moda popular com forte presença no Brasil.',
    '',
    7,
    TRUE
  )
ON CONFLICT DO NOTHING;
