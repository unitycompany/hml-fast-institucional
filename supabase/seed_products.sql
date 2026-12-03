-- ════════════════════════════════════════════════════════
-- Fast Admin — SEED de Produtos, Páginas de Produto
-- e Vínculos (product_page_items)
-- Execute APÓS a migration_full.sql no Supabase SQL Editor.
-- ════════════════════════════════════════════════════════


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 1 — Produtos (tabela products)               │
-- │  48 produtos únicos, deduplicados por slug          │
-- └─────────────────────────────────────────────────────┘

INSERT INTO products (name, slug, description, image_url, badge_text, ecommerce_url, category_slug, brand, active) VALUES

-- ── Steel Frame ─────────────────────────────────────────
('Perfil Guia Steel Frame',
 'guia-steel-frame',
 'Perfil metálico galvanizado que serve como base horizontal para fixação no piso e teto.',
 '/products/guia-steel-frame.png',
 'Estrutura horizontal',
 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-steel-frame-sf-90-x-0.80-mm-3.00-m',
 'steel-frame', 'Nova Metálica', true),

('Perfil Montante Steel Frame',
 'montante-steel-frame',
 'Perfil metálico galvanizado vertical que compõe a estrutura principal das paredes e painéis em Steel Frame.',
 '/products/montante-steel-frame.png',
 'Estrutura vertical',
 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m',
 'steel-frame', 'Nova Metálica', true),

('Perfil Estrutural Steel Frame',
 'perfil-de-steel-frame',
 'Perfil estrutural para composição de painéis de parede, laje e cobertura.',
 '/products/perfil-de-steel-frame.png',
 'Estrutura',
 '',
 'steel-frame', 'Nova Metálica', true),

('Parafuso Steel Frame',
 'parafuso-steel-frame',
 'Parafuso específico para fixação e conexão dos perfis na estrutura.',
 '/products/parafuso-steel-frame.png',
 'Fixação',
 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-steel-frame-broca-4.2-x-19-mm',
 'steel-frame', 'Nova Metálica', true),

('Placa Glasroc X',
 'placa-glasroc',
 'Placa de gesso acartonado resistente à umidade, ideal para sistemas de paredes e forros em steel frame.',
 '/products/placa-glasroc.png',
 'Acabamento',
 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-glasroc-12.5-1.20-x-2.40-placo',
 'steel-frame', 'Placo', true),

('Malha GRX',
 'malha-grx',
 'Malha de fibra de vidro para reforço de juntas e fissuras em sistemas steel frame.',
 '/products/malha-grx.png',
 'Reforço estrutural',
 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
 'steel-frame', 'Placo', true),

('Malha GRX para Juntas',
 'malha-grx-para-juntas',
 'Malha de fibra de vidro específica para reforço de juntas em sistemas steel frame.',
 '/products/malha-grx-para-juntas.png',
 'Reforço de juntas',
 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
 'steel-frame', 'Placo', true),

('Basecoat Junta Rápida',
 'basecoat',
 'Massa de acabamento para juntas, acabamento liso e resistente em sistemas steel frame.',
 '/products/basecoat.png',
 'Acabamento',
 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-basecoat-glasroc-grx-20-kg-placo',
 'steel-frame', 'Placo', true),

('Primer de Preparação',
 'primer',
 'Primer para preparação de superfícies antes da aplicação de acabamentos em sistemas steel frame.',
 '/products/primer.png',
 'Preparação de superfícies',
 '',
 'steel-frame', 'Placo', true),

('Delimitador de Juntas',
 'delimitador-de-juntas',
 'Fita adesiva para delimitação de juntas e organização do canteiro de obras em sistemas steel frame.',
 '/products/delimitador-de-juntas.png',
 'Organização de obra',
 'https://shop.fastsistemasconstrutivos.com.br/produto/cordao-delimitador-cimenticio-brasilit-100-m',
 'steel-frame', 'Brasilit', true),

('Tyvek HomeWrap',
 'tyvek',
 'Membrana para proteção contra umidade e vento em sistemas steel frame.',
 '/products/tyvek.png',
 'Barreira de vapor',
 '',
 'steel-frame', 'DuPont', true),

-- ── Drywall ─────────────────────────────────────────────
('Guia para Drywall',
 'guia-drywall',
 'Perfil metálico horizontal para fixação no piso e teto, guiando os montantes.',
 '/products/guia-drywall.png',
 'Estrutura horizontal',
 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
 'drywall', 'Nova Metálica', true),

('Montante para Drywall',
 'montante-drywall',
 'Perfil metálico vertical que forma a estrutura principal das paredes e divisórias de drywall.',
 '/products/montante-drywall.png',
 'Estrutura vertical',
 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
 'drywall', 'Nova Metálica', true),

('Canaleta para Drywall',
 'canaleta-drywall',
 'Perfil utilizado na estruturação de forros e revestimentos em drywall.',
 '/products/f530.png',
 'Estrutura de forro',
 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
 'drywall', 'Nova Metálica', true),

('Parafuso Metal-Metal',
 'parafuso-metal-metal',
 'Parafuso específico para conexão e fixação dos perfis metálicos entre si.',
 '/products/parafuso-metal-metal.png',
 'Fixação',
 '',
 'drywall', '', true),

('Placa de Gesso Standard',
 'placa-de-drywall',
 'Placa de gesso para paredes internas em ambientes secos, base do sistema drywall.',
 '/products/placa-de-drywall.png',
 'Placa principal',
 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-st-13-0.60-m-x-2.00-m-placo',
 'drywall', 'Placo', true),

('Placa RF',
 'placa-rf',
 'Placa de gesso com núcleo reforçado para áreas com exigência de resistência ao fogo.',
 '/products/placa-rf.png',
 'Resistência ao Fogo',
 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-rf-13-1.80-m-placo',
 'drywall', 'Placo', true),

('Placa RU',
 'placa-ru',
 'Placa de gesso resistente à umidade, ideal para áreas úmidas como banheiros e cozinhas.',
 '/products/placa-ru.png',
 'Resistência à Umidade',
 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-ru-13-1.80-m-placo',
 'drywall', 'Placo', true),

('Banda Acústica',
 'banda-acustica',
 'Fita de espuma para isolamento acústico e redução de transmissão de ruídos entre ambientes.',
 '/products/banda-acustica.png',
 'Isolamento',
 '',
 'drywall', '', true),

('Fita de Papel',
 'fita-papel',
 'Fita utilizada para acabamento e reforço das juntas entre placas de drywall.',
 '/products/fita-de-papel.png',
 'Acabamento',
 'https://shop.fastsistemasconstrutivos.com.br/produto/fita-de-papel-para-junta-drywall-150m-placo',
 'drywall', 'Placo', true),

('Massa para Drywall',
 'massa-drywall',
 'Massa especial para tratamento de juntas, proporcionando acabamento liso e uniforme.',
 '/products/massa-de-drywall.png',
 'Acabamento',
 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
 'drywall', 'Placo', true),

('Fita Telada',
 'fita-telada',
 'Fita de fibra para reforço de juntas em drywall.',
 '/products/fita-telada.png',
 'Juntas',
 'https://shop.fastsistemasconstrutivos.com.br/produto/fita-telada-drywall-ourofix-90-m-azul',
 'drywall', '', true),

('Bucha de Vedação',
 'bucha-de-vedacao',
 'Bucha para fixação segura de objetos em paredes de drywall.',
 '/products/bucha-de-vedacao.png',
 'Fixação',
 '',
 'drywall', '', true),

('Placa OSB',
 'placa-osb',
 'Placa de madeira orientada para reforço estrutural e pisos em construções a seco.',
 '/products/placa-osb.png',
 'Reforço',
 'https://shop.fastsistemasconstrutivos.com.br/produto/osb-home-plus-95-mm-lp-1.20-x-2.40-m',
 'drywall', 'LP', true),

-- ── Acústica ────────────────────────────────────────────
('Lã de Vidro',
 'la-de-vidro',
 'Isolante termoacústico de fibras de vidro com excelente desempenho em isolamento térmico e acústico.',
 '/products/la-de-vidro.png',
 'Isolamento',
 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
 'acustica', 'Isover', true),

('Lã de Rocha',
 'la-de-rocha',
 'Isolante mineral fabricado a partir de rochas vulcânicas, com máxima resistência ao fogo e alto desempenho acústico.',
 '/products/la-de-rocha.png',
 'Isolamento',
 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6',
 'acustica', 'Gesla', true),

('Lã de PET',
 'la-de-pet',
 'Isolante acústico ecológico fabricado com fibras de PET reciclado, 100% sustentável.',
 '/products/la-de-pet.png',
 'Sustentável',
 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-pet-m48-120-x-250-m-060-c2-30-m',
 'acustica', 'EcoFiber', true),

('Espuma Acústica',
 'espuma-acustica',
 'Espuma para absorção em frequências médias e altas.',
 '/products/espuma-acustica.png',
 'Absorção pontual',
 '',
 'acustica', '', true),

('Painéis Acústicos',
 'forro-nexacustic',
 'Painéis absorvedores e difusores para controle acústico de ambientes.',
 '/products/forro-nexacustic.png',
 'Solução completa',
 '',
 'acustica', 'Ecophon', true),

('Placa de Gesso Performa',
 'placa-performa',
 'Placa de gesso com perfurações para melhorar o desempenho acústico em ambientes internos.',
 '/products/placa-performa.png',
 'Absorção acústica',
 '',
 'acustica', 'Placo', true),

('Parafuso de Aço para OSB',
 'parafuso-para-osb',
 'Parafuso especialmente desenvolvido para fixação de placas OSB em estruturas.',
 '/products/parafuso-para-osb.png',
 'Fixação',
 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-masterboard-com-aba-55-x-76-mm-ponta-broca-com-asas',
 'drywall', '', true),

-- ── Forros Acústicos ────────────────────────────────────
('Tirante para Forro',
 'tirante-forro',
 'Acessório metálico para sustentação e nivelamento do forro acústico.',
 '/products/tirante.png',
 'Estrutura',
 'https://shop.fastsistemasconstrutivos.com.br/produto/tirante-10-50-cm',
 'forros', '', true),

('Perfil T Travessa',
 'perfil-t-travessa',
 'Perfil metálico para travamento e reforço da estrutura do forro acústico.',
 '/products/perfil-t-travessa.png',
 'Estrutura',
 '',
 'forros', '', true),

('Presilha',
 'presilha',
 'Acessório para fixação dos perfis na estrutura do forro.',
 '/products/presilha.png',
 'Fixação',
 'https://shop.fastsistemasconstrutivos.com.br/produto/presilha-de-placa-removivel',
 'forros', '', true),

('Placa de Forro Mineral',
 'forro-mineral',
 'Placa de lã mineral com alta performance acústica, ideal para ambientes corporativos.',
 '/products/forro-mineral.png',
 'Placa acústica',
 'https://shop.fastsistemasconstrutivos.com.br/produto/forro-de-fibra-mineral-owa-sinfonia-humancare-t24-625-x-625-x-15-mm',
 'forros', 'Armstrong', true),

('Placa de Forro Acústico Perfurado',
 'forro-perfurado',
 'Placa de gesso acartonado perfurada para forros acústicos, com alta performance na redução de ruídos.',
 '/products/forro-perfurado.png',
 'Placa acústica',
 '',
 'forros', 'Placo', true),

('Suporte Nivelador',
 'suporte-nivelador',
 'Acessório para nivelamento e acabamento do forro acústico.',
 '/products/suporte-nivelador.png',
 'Acabamento',
 '',
 'forros', '', true),

-- ── Forros Removíveis ───────────────────────────────────
('Réguas de Forro PVC',
 'forro-de-pvc',
 'Réguas de PVC com encaixe macho-fêmea para instalação prática e acabamento perfeito.',
 '/products/forro-de-pvc.png',
 'Fechamento modulado',
 'https://shop.fastsistemasconstrutivos.com.br/produto/pvc-regua-200-x-7-mm-branca-3.50-m-07-m2',
 'forros', 'Plasbil', true),

('Perfil Principal T Clicado',
 'perfil-t-principal',
 'Perfis de aço galvanizado que cruzam o ambiente e suportam o peso do sistema de forro.',
 '/products/perfil-t-principal.png',
 'Estrutura primária',
 '',
 'forros', '', true),

('Perfil Cantoneira em L',
 'perfil-cantoneira-l',
 'Perfil de acabamento para bordas e cantos do forro.',
 '/products/perfil-cantoneira-l.png',
 'Acabamento Lateral',
 'https://shop.fastsistemasconstrutivos.com.br/produto/cantoneira-removivel-branca-3.00-m',
 'forros', '', true),

('Arame Galvanizado',
 'arame-galvanizado',
 'Sistema de suspensão que prende os perfis T no teto.',
 '/products/arame.png',
 'Sustentação',
 'https://shop.fastsistemasconstrutivos.com.br/produto/arame-galvanizado-18-rolo-1-kg',
 'forros', '', true),

('Luminária Modular LED',
 'painel-led',
 'Painel de LED embutido para integração com forros.',
 '/products/painel-led.png',
 'Iluminação Integrada',
 '',
 'forros', '', true),

('Placas de Forro EPS',
 'placa-de-isopor',
 'Placas de poliestireno expandido com acabamento decorativo para forros.',
 '/products/placa-de-isopor.png',
 'Fechamento modulado',
 '',
 'forros', '', true),

-- ── Serviços de Acústica (cadastrados como produtos) ────
('Projeto Acústico Completo',
 'projeto-acustico',
 'Desenvolvimento de projetos acústicos desde a análise até a execução final.',
 '/products/projeto-acustico.png',
 'Serviço especializado',
 '',
 'acustica', '', true),

('Medição Acústica',
 'medicao-acustica',
 'Medições técnicas para identificar problemas acústicos.',
 '/products/medicao-acustica.png',
 'Diagnóstico',
 '',
 'acustica', '', true),

('Simulação Acústica',
 'simulacao-acustica',
 'Simulações computacionais para prever o comportamento acústico.',
 '/products/simulacao-acustica.png',
 'Projeto',
 '',
 'acustica', '', true),

('Especificação de Materiais',
 'especificacao-materiais',
 'Indicação dos melhores materiais para cada projeto acústico.',
 '/products/especificacao-materiais.png',
 'Soluções',
 '',
 'acustica', '', true),

('Acompanhamento de Obra',
 'acompanhamento-obra',
 'Supervisão técnica durante a instalação de sistemas acústicos.',
 '/products/acompanhamento-obra.png',
 'Execução',
 '',
 'acustica', '', true)

ON CONFLICT (slug) DO NOTHING;


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 2 — Páginas de Produto (tabela product_pages)│
-- │  17 páginas de detalhe de produto                   │
-- └─────────────────────────────────────────────────────┘

-- ── 1: Steel Frame — Perfis ─────────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'perfis-steel-frame', 'steel-frame', 'Perfis Steel Frame',
  'Perfis Steel Frame:', '', 'a base sólida e precisa da sua obra.',
  'Ganhe agilidade com perfis sob medida (Engenheirados) ou em estoque (Stick). Resistência máxima com aço certificado.',
  '/products/cenario-de-perfis-da-fast-sistemas-construtivos-1.webp',
  'Precisão', 'Aproveitamento', 100,
  '/brands/nova-metalica-icon.png', 'Nova Metálica', '', '#179cd7', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'montante-steel-frame'), 'Estrutura principal',
  '[{"id":"b1","icon":"PackageIcon","title":"Perfil Sticky","description":"Disponibilidade imediata com barras padrão para ajustes diretos na obra."},{"id":"b2","icon":"CompassToolIcon","title":"Perfil Engenheirado","description":"Peças cortadas, furadas e identificadas sob medida para o seu projeto."},{"id":"b3","icon":"WrenchIcon","title":"Aço Normatizado","description":"Segurança estrutural com perfis certificados fabricados com Aço 100% Nacional."},{"id":"b4","icon":"PuzzlePieceIcon","title":"Aproveitamento Total","description":"Economia real com o modelo engenheirado: sem sobras e sem desperdício."}]'::jsonb,
  '[{"id":"g1","image":"/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp","alt":"Estrutura em perfis de steel frame","type":"image"},{"id":"g2","image":"/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos.webp","alt":"Montagem de perfis steel frame","type":"image"},{"id":"g3","image":"/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp","alt":"Perfis galvanizados montados","type":"image"},{"id":"g4","image":"/others/fachada-de-steel-frame-telhado-fast-sistemas-construtivos.webp","alt":"Detalhe de perfil steel frame","type":"image"}]'::jsonb,
  '[{"number":100,"title":"Aço Normatizado","description":"Aço certificado para garantir segurança estrutural."},{"number":50,"title":"Mais Leveza","description":"Estrutura 50% mais leve que a alvenaria."}]'::jsonb,
  true
);

-- ── 2: Steel Frame — Sistemas ───────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'sistemas-steel-frame', 'steel-frame', 'Sistemas Steel Frame',
  'Sistemas Steel Frame:', '', 'a solução completa para sua obra',
  'Integre perfis, placas e acabamentos em um único sistema de alta performance e máxima eficiência.',
  '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp',
  'Precisão', 'Redução de Resíduos', 95,
  '/icon-fast-sistemas-construtivos.svg', 'Fast', '', '#d21217', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'placa-glasroc'), 'Acabamento',
  '[{"id":"b1","icon":"StackIcon","title":"Lucro em Tempo Recorde","description":"Encurte o tempo de obra em até 3x e comece a faturar meses antes da construção comum."},{"id":"b2","icon":"LightningIcon","title":"Cronograma Blindado","description":"Saiba exatamente quando a chave estará na mão, sem os atrasos crônicos da construção comum."},{"id":"b3","icon":"GearIcon","title":"Obra Sem Entulho","description":"Elimine o desperdício com materiais calculados para a sua montagem exata."},{"id":"b4","icon":"ArrowsOutIcon","title":"Logística Sincronizada","description":"Receba tudo de uma vez e evite que a obra pare por falta de componentes."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-1.webp","alt":"Sistema completo steel frame","type":"image"},{"id":"g2","image":"/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp","alt":"Integração de sistemas","type":"image"},{"id":"g3","image":"/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp","alt":"Montagem de sistema steel frame","type":"image"},{"id":"g4","image":"/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-4.webp","alt":"Sistema finalizado","type":"image"}]'::jsonb,
  '[{"number":100,"title":"Aço Normatizado","description":"Aço certificado para garantir segurança estrutural."},{"number":75,"title":"Mais Leveza","description":"Sistema 75% mais leve que a construção convencional."}]'::jsonb,
  true
);

-- ── 3: Steel Frame — Fachadas ───────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'fachadas-steel-frame', 'steel-frame', 'Fachadas Steel Frame',
  'Fachadas em Steel Frame:', '', 'performance e versatilidade em qualquer escala',
  'Agilidade e versatilidade para obras comerciais ou residenciais. Garanta performance técnica com execução industrial.',
  '/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp',
  'Precisão', 'Redução de Resíduos', 95,
  '/brands/placo-icon.svg', 'Placo', '', '#179cd7', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'placa-glasroc'), 'Acabamento principal',
  '[{"id":"b1","icon":"PaintBrushIcon","title":"Liberdade de Design","description":"Crie curvas e acabamentos que a alvenaria comum não consegue fazer."},{"id":"b2","icon":"SunIcon","title":"Zero Infiltração","description":"Proteção total contra umidade e mofo para uma obra sempre seca."},{"id":"b3","icon":"DropSlashIcon","title":"Conforto Térmico","description":"Ambiente sempre fresco e agradável, economizando na conta de luz."},{"id":"b4","icon":"SpeedometerIcon","title":"Agilidade na Entrega","description":"Acelere o cronograma e garanta que a obra termine muito antes do esperado."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-1.webp","alt":"Fachada moderna em steel frame","type":"image"},{"id":"g2","image":"/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp","alt":"Detalhe de fachada cimentícia","type":"image"},{"id":"g3","image":"/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp","alt":"Fachada residencial steel frame","type":"image"},{"id":"g4","image":"/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-4.webp","alt":"Acabamento de fachada","type":"image"}]'::jsonb,
  '[{"number":60,"title":"Mais Rapidez","description":"Obra concluída em até 60% menos tempo."},{"number":75,"title":"Mais Leveza","description":"Sistema 75% mais leve que a construção convencional."}]'::jsonb,
  true
);

-- ── 4: Drywall — Perfis ─────────────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'perfis-drywall', 'drywall', 'Perfis Drywall',
  'Base Blindada:', '', 'Estabilidade e Precisão Milimétrica',
  'Construa com a segurança que o alto padrão exige: perfis de aço de alta performance que aceleram o cronograma e garantem o alinhamento perfeito de paredes e forros.',
  '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp',
  'Qualidade', 'Aço Galvanizado', 100,
  '/brands/nova-metalica-icon.png', 'Nova Metálica', '', '#179cd7', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'montante-drywall'), 'Estrutura vertical',
  '[{"id":"b1","icon":"PackageIcon","title":"Logística Sincronizada","description":"Receba o sistema completo de uma só vez e evite paradas desnecessárias por falta de componentes essenciais."},{"id":"b2","icon":"CompassToolIcon","title":"Encaixe Milimétrico","description":"Elimine o retrabalho e as improvisações com componentes fabricados para um alinhamento perfeito de paredes e forros."},{"id":"b3","icon":"WrenchIcon","title":"Montagem Sem Atraso","description":"Ganhe velocidade real com uma estrutura leve e industrializada que encurta o prazo da obra em até 75% comparado à alvenaria."},{"id":"b4","icon":"PuzzlePieceIcon","title":"Logística de Engenharia","description":"Receba o esqueleto completo do seu projeto de uma só vez, evitando paradas por falta de peças e garantindo a fluidez total do cronograma."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-5.webp","alt":"Estrutura de perfis para drywall","type":"image"},{"id":"g2","image":"/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-2.webp","alt":"Montagem de perfis drywall","type":"image"},{"id":"g3","image":"/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-3.webp","alt":"Perfis montados para parede drywall","type":"image"},{"id":"g4","image":"/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp","alt":"Detalhe de perfil drywall instalado","type":"image"}]'::jsonb,
  '[{"number":75,"title":"Mais Agilidade","description":"Encurte o tempo de estruturação em até 75% e antecipe a entrega final do seu projeto."},{"number":100,"title":"Precisão Industrial","description":"Perfis com encaixe milimétrico que garantem paredes e forros perfeitamente alinhados."}]'::jsonb,
  true
);

-- ── 5: Drywall — Paredes ────────────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'paredes-drywall', 'drywall', 'Paredes de Drywall',
  'Paredes de Drywall:', '', 'versatilidade com performance superior',
  'Crie ambientes inteligentes com rapidez, acabamento impecável e o isolamento de alta eficiência que sua obra exige.',
  '/others/cenario-com-parede-de-drywall-fast-sistemas-construtivos.webp',
  'Limpeza', 'Menos Entulho', 95,
  '/brands/placo-icon.svg', 'Placo', '', '#005EB7', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'placa-de-drywall'), 'Placa principal',
  '[{"id":"b1","icon":"ClockIcon","title":"Cronograma Acelerado","description":"Elimine meses de espera na obra e coloque seu investimento para render muito antes do previsto."},{"id":"b2","icon":"SpeakerSimpleSlashIcon","title":"Paredes Prontas para Pintar","description":"Elimine etapas intermediárias e custos extras com uma solução que já vem pronta para receber a decoração final."},{"id":"b3","icon":"FireIcon","title":"Resistência Blindada","description":"Garanta segurança real com placas específicas para cada necessidade, de resistência ao fogo até proteção contra umidade."},{"id":"b4","icon":"WallIcon","title":"Canteiro Inteligente","description":"Reduza o peso na estrutura e elimine o entulho com um sistema de montagem seco, limpo e preciso."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-parade-de-drywall-1.webp","alt":"Parede de drywall em escritório","type":"image"},{"id":"g2","image":"/products/cenario-parade-de-drywall-2.webp","alt":"Divisória drywall residencial","type":"image"},{"id":"g3","image":"/products/cenario-parade-de-drywall-3.webp","alt":"Instalação de parede drywall","type":"image"},{"id":"g4","image":"/products/cenario-parade-de-drywall-4.webp","alt":"Acabamento de parede drywall","type":"image"}]'::jsonb,
  '[{"number":75,"title":"Mais Agilidade","description":"Montagem até 75% mais rápida que a alvenaria tradicional."},{"number":60,"title":"Mais Isolamento","description":"Redução de ruídos até 60% superior às paredes comuns."}]'::jsonb,
  true
);

-- ── 6: Drywall — Complementos ───────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'complementos-drywall', 'drywall', 'Complementos de Drywall',
  'Complementos de Drywall:', '', 'o segredo do acabamento profissional',
  'Garanta a durabilidade e a perfeição técnica da sua obra com acessórios de alta performance que eliminam falhas e retrabalhos.',
  '/others/cenario-complemento-de-drywall-fast-sistemas-construtivos.webp',
  'Precisão', 'Acabamento Perfeito', 100,
  '/brands/placo-icon.svg', 'Placo', '', '#005EB7', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'massa-drywall'), 'Acabamento',
  '[{"id":"b1","icon":"WrenchIcon","title":"Instalação Acelerada","description":"Otimize o processo de montagem com acessórios desenvolvidos para facilitar a aplicação e ganhar velocidade no canteiro."},{"id":"b2","icon":"PuzzlePieceIcon","title":"Resultado Sem Retoque","description":"Elimine custos de pós-obra e retrabalhos com massas e fitas de alta performance que garantem juntas perfeitamente lisas."},{"id":"b3","icon":"ShieldCheckIcon","title":"Performance Blindada","description":"Proteja seu investimento com o sistema integrado que garante a vedação acústica e a durabilidade total da estrutura."},{"id":"b4","icon":"PackageIcon","title":"Logística Sincronizada","description":"Receba o sistema completo de uma só vez e evite paradas desnecessárias por falta de componentes essenciais."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-complemento-drywall-fast-sistemas-construtivos-1.webp","alt":"Aplicação de massa em drywall","type":"image"},{"id":"g2","image":"/products/cenario-complemento-drywall-fast-sistemas-construtivos-2.webp","alt":"Fixação com parafusos","type":"image"},{"id":"g3","image":"/products/cenario-complemento-drywall-fast-sistemas-construtivos-3.webp","alt":"Instalação de cantoneira","type":"image"},{"id":"g4","image":"/products/cenario-complemento-drywall-fast-sistemas-construtivos-4.webp","alt":"Acabamento final drywall","type":"image"}]'::jsonb,
  '[{"number":95,"title":"Mais Qualidade","description":"Complementos que garantem um acabamento de alto padrão e resultado profissional."},{"number":100,"title":"Sistema Completo","description":"Encontre todos os itens necessários para garantir a máxima performance da sua obra."}]'::jsonb,
  true
);

-- ── 7: Forros Acústicos — Lã de Vidro ───────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'la-de-vidro-forros-acusticos', 'forros-acusticos', 'Forros Acústicos em Lã de Vidro',
  'Com Forros Acústicos de Lã de Vidro', '', 'seu ambiente terá máximo conforto acústico!',
  'Os forros acústicos com lã de vidro oferecem excelente absorção sonora e isolamento térmico simultâneo.',
  '/others/la-de-vidro-banner-fast-sistemas-construtivos.webp',
  'Absorção acústica', 'Redução de ruídos', 85,
  '/brands/ecophone-icon.png', 'Isover Saint Gobain', '', '#ffce16', '#000000',
  (SELECT id FROM products WHERE slug = 'la-de-vidro'), 'Material acústico',
  '[{"id":"b1","icon":"SpeakerSimpleSlashIcon","title":"Alta Absorção Sonora","description":"Performance superior na redução de ruídos e reverberação."},{"id":"b2","icon":"ThermometerIcon","title":"Conforto Térmico","description":"Isolamento térmico que reduz custos de climatização."},{"id":"b3","icon":"LeafIcon","title":"Material Sustentável","description":"Fabricado com materiais reciclados e recicláveis."},{"id":"b4","icon":"ShieldCheckIcon","title":"Incombustível","description":"Material que não propaga chamas, garantindo segurança."}]'::jsonb,
  '[{"id":"g1","image":"/products/la-de-vidro-aplicacao-1.png","alt":"Forro acústico com lã de vidro em escritório","type":"image"},{"id":"g2","image":"/products/la-de-vidro-aplicacao-2.png","alt":"Aplicação de lã de vidro em forro","type":"image"},{"id":"g3","image":"/products/la-de-vidro-aplicacao-3.png","alt":"Forro finalizado com tratamento acústico","type":"image"},{"id":"g4","image":"/products/la-de-vidro-aplicacao-4.png","alt":"Detalhe de forro acústico","type":"image"}]'::jsonb,
  '[{"number":85,"title":"Absorção superior","description":"Alta performance na absorção de sons e ruídos."},{"number":75,"title":"Isolamento térmico","description":"Mantém a temperatura ambiente mais estável."}]'::jsonb,
  true
);

-- ── 8: Forros Acústicos — Mineral ───────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'mineral-forros-acusticos', 'forros-acusticos', 'Forros Acústicos Minerais',
  'Com Forros Acústicos Minerais', '', 'seu espaço ganha qualidade sonora profissional!',
  'Os forros minerais são ideais para escritórios, hospitais e ambientes que exigem alto desempenho acústico.',
  '/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp',
  'Absorção acústica (NRC)', 'Coeficiente de absorção', 80,
  '/brands/armstrong.svg', 'Armstrong Ceilings', '', '#7d5b3f', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'forro-mineral'), 'Placa acústica',
  '[{"id":"b1","icon":"SpeakerSimpleSlashIcon","title":"Performance Acústica","description":"Alto índice de absorção sonora para ambientes silenciosos."},{"id":"b2","icon":"DropSlashIcon","title":"Resistência à Umidade","description":"Placas que não deformam mesmo em ambientes úmidos."},{"id":"b3","icon":"FireIcon","title":"Proteção contra Fogo","description":"Material incombustível com alta resistência ao fogo."},{"id":"b4","icon":"RecycleIcon","title":"Sustentabilidade","description":"Fabricado com materiais reciclados e é 100% reciclável."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos.jpg","alt":"Forro mineral em escritório corporativo","type":"image"},{"id":"g2","image":"/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-2.jpg","alt":"Forro mineral em hospital","type":"image"},{"id":"g3","image":"/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-3.jpg","alt":"Instalação de forro mineral","type":"image"},{"id":"g4","image":"/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-4.jpg","alt":"Forro mineral em sala de reunião","type":"image"}]'::jsonb,
  '[{"number":80,"title":"Alta absorção NRC","description":"Excelente coeficiente de redução de ruídos."},{"number":95,"title":"Resistência à umidade","description":"Não deforma em ambientes com alta umidade."}]'::jsonb,
  true
);

-- ── 9: Forros Acústicos — Drywall ───────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'drywall-forros-acusticos', 'forros-acusticos', 'Forros Acústicos de Drywall',
  'Com Forros Acústicos de Drywall', '', 'seu ambiente ganha conforto sonoro!',
  'Os forros acústicos de drywall combinam estética elegante com excelente desempenho na absorção sonora.',
  '/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp',
  'Absorção sonora', 'Redução de reverberação', 70,
  '/brands/placo-icon.svg', 'Placo Saint-Gobain', '', '#005EB8', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'forro-perfurado'), 'Placa acústica',
  '[{"id":"b1","icon":"SpeakerSimpleSlashIcon","title":"Conforto Acústico","description":"Reduz ruídos e melhora a qualidade sonora do ambiente."},{"id":"b2","icon":"PaintBrushIcon","title":"Estética Versátil","description":"Diversos padrões de perfuração e acabamentos disponíveis."},{"id":"b3","icon":"LampIcon","title":"Integração com Iluminação","description":"Permite instalação de luminárias embutidas e spots."},{"id":"b4","icon":"FireIcon","title":"Segurança contra Fogo","description":"Material incombustível que oferece proteção adicional."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos.webp","alt":"Forro acústico drywall em escritório","type":"image"},{"id":"g2","image":"/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-2.jpg","alt":"Forro acústico em auditório","type":"image"},{"id":"g3","image":"/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-3.webp","alt":"Detalhe de forro acústico","type":"image"},{"id":"g4","image":"/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-4.jpg","alt":"Forro acústico em sala de reunião","type":"image"}]'::jsonb,
  '[{"number":70,"title":"Alta absorção sonora","description":"Reduz significativamente a reverberação do ambiente."},{"number":90,"title":"Acabamento elegante","description":"Superfície lisa ideal para pinturas e decorações."}]'::jsonb,
  true
);

-- ── 10: Forros Removíveis — PVC ─────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'pvc-forros-removiveis', 'forros-removiveis', 'Forros de PVC',
  'Com Forros de PVC', '', 'seu ambiente ganha praticidade e beleza!',
  'Os forros de PVC são ideais para áreas úmidas, oferecendo resistência à umidade, fácil limpeza e instalação rápida.',
  '/others/forro-pvc-banner-fast-sistemas-construtivos.webp',
  'Resistência à umidade', 'Proteção total', 100,
  '/brands/plasbil-icon.svg', 'Plasbil', '', '#DF030B', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'forro-de-pvc'), 'Fechamento modulado',
  '[{"id":"b1","icon":"DropSlashIcon","title":"Resistente à Umidade","description":"Ideal para banheiros, cozinhas e áreas externas cobertas."},{"id":"b2","icon":"BroomIcon","title":"Fácil Limpeza","description":"Basta um pano úmido para manter o forro sempre limpo."},{"id":"b3","icon":"CurrencyDollarIcon","title":"Custo Acessível","description":"Excelente relação custo-benefício para qualquer projeto."},{"id":"b4","icon":"ClockIcon","title":"Instalação Rápida","description":"Sistema de encaixe que agiliza a instalação."}]'::jsonb,
  '[{"id":"g1","image":"/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-1.png","alt":"Forro de PVC em banheiro","type":"image"},{"id":"g2","image":"/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-2.png","alt":"Forro de PVC em cozinha","type":"image"},{"id":"g3","image":"/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-3.png","alt":"Forro de PVC em área de serviço","type":"image"},{"id":"g4","image":"/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-4.png","alt":"Forro de PVC em varanda","type":"image"}]'::jsonb,
  '[{"number":100,"title":"Resistência total","description":"Imune à umidade e proliferação de fungos."},{"number":80,"title":"Fácil manutenção","description":"Limpeza simples com pano úmido."}]'::jsonb,
  true
);

-- ── 11: Forros Removíveis — Isopor ──────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'isopor-forros-removiveis', 'forros-removiveis', 'Forros de Isopor',
  'Com Forros de Isopor', '', 'seu ambiente ganha leveza e economia!',
  'Os forros de isopor (EPS) são leves, econômicos e oferecem bom isolamento térmico, ideais para diversos ambientes.',
  '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-1.webp',
  'Isolamento térmico', 'Redução de calor', 65,
  '/icon-fast-sistemas-construtivos.svg', 'Fast', '', '#D21217', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'placa-de-isopor'), 'Fechamento modulado',
  '[{"id":"b1","icon":"ThermometerIcon","title":"Isolamento Térmico","description":"Mantém o ambiente mais fresco no verão e aquecido no inverno."},{"id":"b2","icon":"FeatherIcon","title":"Extremamente Leve","description":"Facilita o manuseio e não sobrecarrega a estrutura."},{"id":"b3","icon":"CurrencyDollarIcon","title":"Economia","description":"Opção mais acessível para renovação de tetos."},{"id":"b4","icon":"WrenchIcon","title":"Fácil Instalação","description":"Pode ser instalado diretamente sobre o teto existente."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-3.webp","alt":"Forro de isopor em sala","type":"image"},{"id":"g2","image":"/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-2.webp","alt":"Forro de isopor em quarto","type":"image"},{"id":"g3","image":"/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-4.webp","alt":"Detalhe de forro isopor decorado","type":"image"},{"id":"g4","image":"/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-6.webp","alt":"Forro isopor com molduras","type":"image"}]'::jsonb,
  '[{"number":65,"title":"Isolamento térmico","description":"Reduz significativamente a transferência de calor."},{"number":90,"title":"Leveza extrema","description":"Material muito leve, facilitando o transporte e instalação."}]'::jsonb,
  true
);

-- ── 12: Acústica — Tratamento Acústico ──────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'tratamento-acustico', 'acustica', 'Tratamento Acústico',
  'Conforto Acústico:', '', 'Tecnologia que Transforma a Experiência do Ambiente',
  'Elimine o eco e as distrações com soluções técnicas de isolamento que garantem ambientes imersivos, silenciosos e prontos para o máximo conforto.',
  '/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-6.webp',
  'Conforto Sonoro', 'Performance', 100,
  '/brands/ecophon.svg', 'Ecophon', '', '#D21217', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'forro-nexacustic'), 'Solução completa',
  '[{"id":"b1","icon":"SpeakerSimpleSlashIcon","title":"Silêncio Blindado","description":"Elimine ruídos externos e distrações indesejadas, garantindo a privacidade total e a paz que um ambiente de alto padrão exige."},{"id":"b2","icon":"WaveformIcon","title":"Clareza de Voz","description":"Acabe com o eco que distorce a fala e cansa os ouvidos, garantindo que cada palavra seja ouvida com nitidez e precisão milimétrica."},{"id":"b3","icon":"ChatsCircleIcon","title":"Design de Alta Performance","description":"Integre tecnologia acústica de ponta à estética do seu projeto, valorizando o imóvel com soluções que unem beleza e funcionalidade técnica."},{"id":"b4","icon":"ChartLineUpIcon","title":"Foco Ininterrupto","description":"Transforme salas de reunião e escritórios em espaços de alta performance, onde o silêncio inteligente trabalha a favor da sua concentração."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-tratamento-acustico-fast-sistemas-construtivos-1.webp","alt":"Estúdio com tratamento acústico","type":"image"},{"id":"g2","image":"/products/cenario-tratamento-acustico-fast-sistemas-construtivos-2.webp","alt":"Auditório tratado acusticamente","type":"image"},{"id":"g3","image":"/products/cenario-tratamento-acustico-fast-sistemas-construtivos-3.webp","alt":"Sala de reunião com painéis acústicos","type":"image"},{"id":"g4","image":"/products/cenario-tratamento-acustico-fast-sistemas-construtivos-4.webp","alt":"Home theater com tratamento","type":"image"}]'::jsonb,
  '[{"number":80,"title":"Mais Inteligibilidade","description":"Controle total do eco, transformando espaços barulhentos em refúgios de silêncio e foco absoluto."},{"number":99,"title":"Precisão Industrial","description":"Melhora drástica na clareza da voz e na qualidade da audição através da absorção total da energia sonora indesejada."}]'::jsonb,
  true
);

-- ── 13: Acústica — Lã de Vidro ──────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'la-de-vidro-acustica', 'acustica', 'Lã de Vidro — Acústica',
  'Ambientes Impecáveis:', '', 'a Tecnologia que Blinda o seu Conforto',
  'Proteja sua casa com a barreira invisível que impede a entrada do calor e do barulho, entregando a paz e a temperatura ideal que sua obra exige.',
  '/others/la-de-vidro-banner-fast-sistemas-construtivos.webp',
  'Blindagem Térmica', 'Proteção', 100,
  '/brands/isover.svg', 'Isover', '', '#ffce16', '#000000',
  (SELECT id FROM products WHERE slug = 'la-de-vidro'), 'Produto principal',
  '[{"id":"b1","icon":"SpeakerSimpleSlashIcon","title":"Clima Perfeito o Ano Todo","description":"Chega de passar calor ou frio. Mantenha sua casa na temperatura ideal o ano todo e reduza drasticamente o uso do ar-condicionado."},{"id":"b2","icon":"ThermometerIcon","title":"Silêncio de Verdade","description":"Bloqueie o barulho da rua e dos vizinhos. Garanta ambientes tranquilos e a privacidade total que sua família merece em cada cômodo."},{"id":"b3","icon":"FireIcon","title":"Proteção Contra Incêndio","description":"Segurança não se negocia. Material que não queima nem espalha chamas, agindo como um escudo invisível para proteger sua família e seu patrimônio."},{"id":"b4","icon":"DropSlashIcon","title":"Livre de Mofo e Umidade","description":"Acabe com manchas e mofo. Nossa tecnologia não absorve água, garantindo paredes sempre novas e um ambiente muito mais saudável por décadas."}]'::jsonb,
  '[{"id":"g1","image":"/products/la-de-vidro-aplicacao-1.png","alt":"Ambiente com isolamento acústico utilizando lã de vidro","type":"image"},{"id":"g2","image":"/products/la-de-vidro-aplicacao-2.png","alt":"Ambiente com isolamento acústico utilizando lã de vidro","type":"image"},{"id":"g3","image":"/products/la-de-vidro-aplicacao-3.png","alt":"Ambiente com isolamento acústico utilizando lã de vidro","type":"image"},{"id":"g4","image":"/products/la-de-vidro-aplicacao-4.png","alt":"Ambiente com isolamento acústico utilizando lã de vidro","type":"image"}]'::jsonb,
  '[{"number":99,"title":"Mais Absorção","description":"Absorva até 99% da energia sonora indesejada, criando uma barreira de silêncio absoluta e profissional em qualquer ambiente."},{"number":45,"title":"Mais Rentabilidade","description":"Reduza o uso de ar-condicionado quase pela metade e recupere o investimento da obra direto na sua conta de luz."}]'::jsonb,
  true
);

-- ── 14: Acústica — Lã de Rocha ──────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'la-de-rocha-acustica', 'acustica', 'Lã de Rocha — Acústica',
  'Blindagem de Alto Padrão:', '', 'o Escudo que Protege sua Obra Contra Tudo.',
  'Tenha o máximo em segurança contra incêndio e o silêncio absoluto que só a alta densidade da lã de rocha entrega para projetos de alto padrão.',
  '/others/parede-de-la-de-rocha-fast-sistemas-construtivos.webp',
  'Segurança Extrema', 'Incombustível', 100,
  '/icon-fast-sistemas-construtivos.svg', 'Fast', '', '#d40511', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'la-de-rocha'), 'Produto principal',
  '[{"id":"b1","icon":"FireIcon","title":"Estrutura Imbatível","description":"Uma obra que não envelhece. A rocha não apodrece e blinda suas paredes contra o mofo, garantindo saúde e integridade por décadas."},{"id":"b2","icon":"SpeakerSimpleSlashIcon","title":"Fortaleza Contra o Fogo","description":"Proteja o que importa com a barreira de rocha que ignora 1000°C e blinda seu patrimônio contra incêndios."},{"id":"b3","icon":"ThermometerIcon","title":"Paz Inegociável","description":"Bloqueie 95% dos ruídos externos e garanta o silêncio absoluto. Transforme sua casa no santuário de tranquilidade que você merece."},{"id":"b4","icon":"ShieldCheckIcon","title":"Refúgio Térmico","description":"Assuma o controle total da temperatura. Mantenha sua casa fresca o ano todo e reduza drasticamente os custos com ar-condicionado."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-la-de-rocha-fast-sistemas-construtivos-1.webp","alt":"Lã de rocha em parede corta-fogo","type":"image"},{"id":"g2","image":"/products/cenario-la-de-rocha-fast-sistemas-construtivos-2.webp","alt":"Aplicação industrial de lã de rocha","type":"image"},{"id":"g3","image":"/products/cenario-la-de-rocha-fast-sistemas-construtivos-3.webp","alt":"Isolamento com lã de rocha","type":"image"},{"id":"g4","image":"/products/cenario-la-de-rocha-fast-sistemas-construtivos-4.webp","alt":"Proteção térmica com lã de rocha","type":"image"}]'::jsonb,
  '[{"number":100,"title":"Mais Proteção","description":"A lã de rocha suporta mais de 1000°C sem derreter, criando uma barreira de fogo definitiva para proteger o seu patrimônio."},{"number":95,"title":"Mais Silêncio","description":"Com NRC de até 0.95, você elimina ruídos pesados e garante a paz absoluta que o alto padrão exige na obra."}]'::jsonb,
  true
);

-- ── 15: Acústica — Lã de PET ────────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'la-de-pet-acustica', 'acustica', 'Lã de PET — Acústica',
  'Eficiência Sustentável:', '', 'O Futuro do Isolamento em Alta Performance.',
  'Saia do comum com a lã que não pinica nem agride sua saúde. Praticidade máxima e 100% de consciência ambiental para o seu projeto.',
  '/others/parede-de-la-de-pet-fast-sistemas-construtivos.webp',
  'Obra Inteligente', 'Reciclável', 100,
  '/brands/ecofiber-icon.png', 'EcoFiber', '', '#76B82A', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'la-de-pet'), 'Produto sustentável',
  '[{"id":"b1","icon":"RecycleIcon","title":"Investimento Sustentável","description":"Blinde seu projeto com inovação. Transforme garrafas PET na mais alta tecnologia, que valoriza seu patrimônio e respeita o planeta de verdade."},{"id":"b2","icon":"SpeakerSimpleSlashIcon","title":"Sossego Absoluto","description":"O barulho da rua não entra aqui. A fibra tecnológica absorve ruídos com inteligência e entrega a tranquilidade que sua casa merece."},{"id":"b3","icon":"LeafIcon","title":"Manuseio Limpo","description":"Instalação rápida e sem sofrimento. O material que não pinica é leve e prático de aplicar, garantindo agilidade no canteiro e uma obra sem sujeira."},{"id":"b4","icon":"PaletteIcon","title":"Clima Inteligente","description":"Domine a temperatura sem queimar dinheiro. A blindagem térmica de alta performance mantém a casa fresca e garante economia real na conta de luz."}]'::jsonb,
  '[{"id":"g1","image":"/products/cenario-la-de-pet-fast-sistemas-construtivos-1.webp","alt":"Lã de PET em parede acústica","type":"image"},{"id":"g2","image":"/products/cenario-la-de-pet-fast-sistemas-construtivos-2.webp","alt":"Painel de PET decorativo","type":"image"},{"id":"g3","image":"/products/cenario-la-de-pet-fast-sistemas-construtivos-3.webp","alt":"Instalação de lã de PET","type":"image"},{"id":"g4","image":"/products/cenario-la-de-pet-fast-sistemas-construtivos-4.webp","alt":"Ambiente com tratamento em lã de PET","type":"image"}]'::jsonb,
  '[{"number":100,"title":"Mais Sustentabilidade","description":"Transforme garrafas PET em tecnologia de elite. Um isolamento 100% reciclado que valoriza sua obra com consciência e inovação real."},{"number":70,"title":"Mais Silêncio","description":"Bloqueie ruídos com inteligência. A fibra tecnológica garante 70% de absorção sonora para um ambiente mais calmo e produtivo."}]'::jsonb,
  true
);

-- ── 16: Acústica — Consultoria / Tratamento de Acústica ─
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'tratamento-de-acustica', 'acustica', 'Consultoria Acústica',
  'Com nosso Serviço de Acústica', '', 'seu projeto terá a acústica ideal!',
  'Nossa equipe de especialistas desenvolve projetos acústicos personalizados para atender às necessidades específicas de cada ambiente.',
  '/others/consultoria-acustica-banner-fast-sistemas-construtivos.webp',
  'Satisfação dos clientes', 'Projetos bem-sucedidos', 98,
  '/brands/ecophone-icon.png', 'Ecophon', '', '#0369a1', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'projeto-acustico'), 'Serviço especializado',
  '[{"id":"b1","icon":"CertificateIcon","title":"Equipe Certificada","description":"Profissionais especializados e certificados em acústica."},{"id":"b2","icon":"BuildingsIcon","title":"Projetos Sob Medida","description":"Soluções personalizadas para cada tipo de ambiente."},{"id":"b3","icon":"SpeakerSimpleSlashIcon","title":"Resultados Garantidos","description":"Comprometimento com a performance acústica especificada."},{"id":"b4","icon":"UsersFourIcon","title":"Suporte Completo","description":"Acompanhamento desde o projeto até a entrega final."}]'::jsonb,
  '[{"id":"g1","image":"/products/consultoria-acustica-aplicacao-1.png","alt":"Equipe realizando medição acústica","type":"image"},{"id":"g2","image":"/products/consultoria-acustica-aplicacao-2.png","alt":"Projeto acústico em software","type":"image"},{"id":"g3","image":"/products/consultoria-acustica-aplicacao-3.png","alt":"Reunião de projeto acústico","type":"image"},{"id":"g4","image":"/products/consultoria-acustica-aplicacao-4.png","alt":"Instalação supervisionada","type":"image"}]'::jsonb,
  '[{"number":98,"title":"Alta satisfação","description":"Clientes satisfeitos com nossos projetos acústicos."},{"number":100,"title":"Projetos personalizados","description":"Soluções sob medida para cada necessidade."}]'::jsonb,
  true
);

-- ── 17: Atacado ─────────────────────────────────────────
INSERT INTO product_pages (
  slug, parent_category, title,
  hero_title_before, hero_title_image, hero_title_after, hero_description, hero_product_image,
  hero_stat_label, hero_stat_description, hero_stat_percentage,
  company_image, company_title, company_description, company_color, company_contrast_color,
  featured_product_id, featured_product_badge,
  benefits, gallery, advantages, active
) VALUES (
  'atacado', 'steel-frame', 'Atacado',
  'Compras em Atacado', '', 'preços especiais para grandes volumes!',
  'Atendimento diferenciado para construtoras, revendedores e profissionais da construção civil. Condições exclusivas em compras de grande volume.',
  '/others/atacado-fast-sistemas-construtivos-1.webp',
  'Economia', 'Desconto em grandes volumes', 95,
  '/icon-fast-sistemas-construtivos.svg', 'Fast', '', '#dc0e28', '#FFFFFF',
  (SELECT id FROM products WHERE slug = 'placa-de-drywall'), 'Mais vendido',
  '[{"id":"b1","icon":"PercentIcon","title":"Descontos Progressivos","description":"Quanto maior o volume, maior o desconto. Preços especiais para compras recorrentes."},{"id":"b2","icon":"TruckIcon","title":"Logística Otimizada","description":"Entrega programada e frete especial para grandes volumes em todo o Brasil."},{"id":"b3","icon":"CubeIcon","title":"Estoque Garantido","description":"Amplo estoque de produtos para atender demandas de grande porte."},{"id":"b4","icon":"UsersIcon","title":"Atendimento Dedicado","description":"Consultores especializados para ajudar no dimensionamento do seu projeto."}]'::jsonb,
  '[{"id":"g1","image":"/others/atacado-fast-sistemas-construtivos-6.webp","alt":"Materiais de construção em estoque","type":"image"},{"id":"g2","image":"/others/atacado-fast-sistemas-construtivos-7.webp","alt":"Entrega de materiais em atacado","type":"image"},{"id":"g3","image":"/others/atacado-fast-sistemas-construtivos-10.webp","alt":"Estrutura em steel frame","type":"image"},{"id":"g4","image":"/others/atacado-fast-sistemas-construtivos-9.webp","alt":"Projetos em grande escala","type":"image"}]'::jsonb,
  '[{"number":95,"title":"Preços competitivos","description":"Descontos exclusivos para compras em grandes quantidades."},{"number":85,"title":"Atendimento especializado","description":"Equipe dedicada para atender suas demandas de atacado."}]'::jsonb,
  true
);


-- ┌─────────────────────────────────────────────────────┐
-- │  PARTE 3 — Vínculos Página ↔ Produto               │
-- │  (tabela product_page_items)                        │
-- └─────────────────────────────────────────────────────┘

-- Helper: usamos sub-selects para buscar IDs dinamicamente.

-- ── 1: Perfis Steel Frame (4 produtos no carrossel) ─────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('guia-steel-frame', 0),
  ('montante-steel-frame', 1),
  ('perfil-de-steel-frame', 2),
  ('parafuso-steel-frame', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'perfis-steel-frame'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 2: Sistemas Steel Frame (8 produtos no carrossel) ───
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('malha-grx', 0),
  ('malha-grx-para-juntas', 1),
  ('basecoat', 2),
  ('primer', 3),
  ('delimitador-de-juntas', 4),
  ('perfil-de-steel-frame', 5),
  ('tyvek', 6),
  ('placa-glasroc', 7)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'sistemas-steel-frame'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 3: Fachadas Steel Frame (4 produtos no carrossel) ───
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('guia-steel-frame', 0),
  ('montante-steel-frame', 1),
  ('parafuso-steel-frame', 2),
  ('basecoat', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'fachadas-steel-frame'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 4: Perfis Drywall (4 produtos no carrossel) ─────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('guia-drywall', 0),
  ('montante-drywall', 1),
  ('canaleta-drywall', 2),
  ('parafuso-metal-metal', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'perfis-drywall'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 5: Paredes Drywall (10 produtos no carrossel) ───────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('montante-drywall', 0),
  ('guia-drywall', 1),
  ('la-de-vidro', 2),
  ('la-de-rocha', 3),
  ('placa-rf', 4),
  ('placa-ru', 5),
  ('parafuso-metal-metal', 6),
  ('banda-acustica', 7),
  ('fita-papel', 8),
  ('massa-drywall', 9)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'paredes-drywall'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 6: Complementos Drywall (4 produtos no carrossel) ───
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('fita-telada', 0),
  ('bucha-de-vedacao', 1),
  ('placa-osb', 2),
  ('banda-acustica', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'complementos-drywall'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 7: Forros Acústicos — Lã de Vidro (4 produtos) ─────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('tirante-forro', 0),
  ('canaleta-drywall', 1),
  ('perfil-t-travessa', 2),
  ('presilha', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'la-de-vidro-forros-acusticos'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 8: Forros Acústicos — Mineral (4 produtos) ─────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('tirante-forro', 0),
  ('canaleta-drywall', 1),
  ('perfil-t-travessa', 2),
  ('presilha', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'mineral-forros-acusticos'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 9: Forros Acústicos — Drywall (4 produtos) ─────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('la-de-vidro', 0),
  ('canaleta-drywall', 1),
  ('tirante-forro', 2),
  ('suporte-nivelador', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'drywall-forros-acusticos'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 10: Forros Removíveis — PVC (6 produtos) ───────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('perfil-t-principal', 0),
  ('perfil-t-travessa', 1),
  ('perfil-cantoneira-l', 2),
  ('arame-galvanizado', 3),
  ('painel-led', 4),
  ('presilha', 5)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'pvc-forros-removiveis'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 11: Forros Removíveis — Isopor (6 produtos) ────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('perfil-t-principal', 0),
  ('perfil-t-travessa', 1),
  ('perfil-cantoneira-l', 2),
  ('arame-galvanizado', 3),
  ('painel-led', 4),
  ('presilha', 5)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'isopor-forros-removiveis'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 12: Acústica — Tratamento Acústico (4 produtos) ────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('la-de-vidro', 0),
  ('la-de-pet', 1),
  ('la-de-rocha', 2),
  ('espuma-acustica', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'tratamento-acustico'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 13: Acústica — Lã de Vidro (4 produtos) ────────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('placa-osb', 0),
  ('parafuso-para-osb', 1),
  ('placa-ru', 2),
  ('placa-performa', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'la-de-vidro-acustica'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 14: Acústica — Lã de Rocha (4 produtos) ────────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('placa-rf', 0),
  ('montante-drywall', 1),
  ('guia-drywall', 2),
  ('massa-drywall', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'la-de-rocha-acustica'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 15: Acústica — Lã de PET (4 produtos) ──────────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('placa-performa', 0),
  ('montante-drywall', 1),
  ('placa-de-drywall', 2),
  ('massa-drywall', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'la-de-pet-acustica'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 16: Acústica — Consultoria (4 serviços) ────────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('medicao-acustica', 0),
  ('simulacao-acustica', 1),
  ('especificacao-materiais', 2),
  ('acompanhamento-obra', 3)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'tratamento-de-acustica'
ON CONFLICT (page_id, product_id) DO NOTHING;

-- ── 17: Atacado (8 produtos no carrossel) ───────────────
INSERT INTO product_page_items (page_id, product_id, sort_order)
SELECT pp.id, p.id, v.sort_order
FROM (VALUES
  ('guia-steel-frame', 0),
  ('montante-drywall', 1),
  ('la-de-vidro', 2),
  ('forro-mineral', 3),
  ('placa-ru', 4),
  ('placa-rf', 5),
  ('placa-de-drywall', 6),
  ('placa-glasroc', 7)
) AS v(slug, sort_order)
JOIN products p ON p.slug = v.slug
CROSS JOIN product_pages pp WHERE pp.slug = 'atacado'
ON CONFLICT (page_id, product_id) DO NOTHING;


-- ════════════════════════════════════════════════════════
-- FIM DO SEED
-- ════════════════════════════════════════════════════════
