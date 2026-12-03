// ────────────────────────────────────────────────────────
// Mapeamento SAP Code → URL de imagem do produto
// ────────────────────────────────────────────────────────

const BASE = "https://rfpvhpaoaaqjuojcssdf.supabase.co/storage/v1/object/public/products";

const MAP: Record<string, string> = {
  // ── Chapas de Drywall ────────────────────────────────
  DW00057: `${BASE}/placa-st-13-1_80-m-placo/1762448850197_Placa-Safeboard.png`,
  DW00061: `${BASE}/placa-st-13-1_80-m-placo/1762448850197_Placa-Safeboard.png`,
  DW00059: `${BASE}/placa-st-13-2_40-m-placo/1762448652484_Placa-Safeboard.png`,
  DW00046: `${BASE}/placa-ru-13-1_80-m-placo/1762449684038_placa-ru.webp`,
  DW00048: `${BASE}/placa-ru-13-2_40-m-placo/1762449450446_placa-ru.webp`,
  DW00038: `${BASE}/placa-rf-13-1_80-m-placo/1762449857347_placa-rf.webp`,
  DW00040: `${BASE}/placa-rf-13-1_80-m-placo/1762449857347_placa-rf.webp`,
  DW00098: `${BASE}/placa-performa-ru-13-180m-placo/1762449975648_placa-performa-ru.png`,
  DW00055: `${BASE}/placa-st-13-0_60-m-x-2_00-m-placo/1762449298345_Placa-Safeboard.png`,
  DW00034: `${BASE}/placa-gesso-performa-br-12_5-1200-x-1800-m/1762450229140_placa-gesso-performa.webp`,

  // ── Montantes Drywall ────────────────────────────────
  DW00026: `${BASE}/montante-drywall-m48-3_00-m/1765461140432_montante-drywall.jpeg`,
  DW00028: `${BASE}/montante-drywall-m70-3_00-m/1765461125150_montante-drywall.jpeg`,
  DW00030: `${BASE}/montante-drywall-m90-3_00-m/1765461112059_montante-drywall.jpeg`,

  // ── Guias Drywall ────────────────────────────────────
  DW00012: `${BASE}/guia-drywall-g48-3_00-m/1762517238406_guia-drywall.webp`,
  DW00013: `${BASE}/guia-drywall-g70-3_00-m/1762516879016_guia-drywall.webp`,
  DW00015: `${BASE}/guia-drywall-g70-3_00-m/1762516879016_guia-drywall.webp`,

  // ── Perfis e Acessórios de Forro ─────────────────────
  DW00032: `${BASE}/perfil-drywall-f530-3_00-m/1762451499895_perfil-drywall-f530.webp`,
  DW00033: `${BASE}/perfil-drywall-f530-normatizado-3_00-m/1762451448324_perfil-drywall-f530.webp`,
  DW00003: `${BASE}/cantoneira-drywall-25x30-3_00-m/1762526166657_cantoneira-drywall.webp`,
  DW00007: `${BASE}/emenda-f530/1762525421510_emenda-f530.webp`,
  DW00064: `${BASE}/regulador-f530/1762446741552_regulador-f530.webp`,
  DW00065: `${BASE}/regulador-f530-anao/1762446662282_regulador-anao-f530.webp`,
  FF00040: `${BASE}/tirante-10-1_00-m/1760459040053_tirante10-9.webp`,
  FF00010: `${BASE}/hzinho-juncao-h-para-placa-0_60-x-2_00-m/1762516121037_hzinho.webp`,
  FF00039: `${BASE}/suspensao-ms-para-forro-com-montante/1760465075895_suspensao-para-forros.webp`,
  SUSPMS: `${BASE}/suspensao-ms-para-forro-com-montante/1760465075895_suspensao-para-forros.webp`,
  FF00044: `${BASE}/tabica-lisa-branca-3_00-m/1760463465623_tabica-lisa-branca.webp`,
  FF00052: `${BASE}/tabica-lisa-branca-3_00-m/1760463465623_tabica-lisa-branca.webp`,

  // ── Parafusos ────────────────────────────────────────
  FX00025: `${BASE}/parafuso-drywall-25-agulha-ciser/1762452735958_parafuso-drywall.webp`,
  FX00099: `${BASE}/parafuso-drywall-25-agulha-ciser/1762452735958_parafuso-drywall.webp`,
  FX00164: `${BASE}/parafuso-drywall-25-placo-agulha/1762452656099_parafuso-drywall.webp`,
  FX00022: `${BASE}/parafuso-drywall-25-agulha-ciser/1762452735958_parafuso-drywall.webp`,
  FX00026: `${BASE}/parafuso-drywall-25-placo-agulha/1762452656099_parafuso-drywall.webp`,
  FX00054: `${BASE}/parafuso-flangeado-p-s6-curto-5-x-35-mm/1762452451641_parafuso-flangueado.webp`,
  FX00055: `${BASE}/parafuso-flangeado-p-s6-longo-5-x-50-mm/1762452575321_parafuso-flangueado.webp`,
  FX00066: `${BASE}/parafuso-steel-frame-pb-48-x-19-mm-sextavado/1762451802693_parafuso-steel-frame.webp`,
  FX00067: `${BASE}/parafuso-steel-frame-broca-4_2-x-19-mm/1762451978391_parafuso-steelframe-2.webp`,
  FX00083: `${BASE}/prego-aco-15-x-15-wct/1762448346583_prego-aco.webp`,
  SF00014: `${BASE}/parafuso-cimenticia-ou-osb-pb-s-aba-4_2-x-32-mm/1762452840241_parafuso-cimenticia2.png`,
  FX00169: `${BASE}/parafuso-glasroc-25-pb-placo-caixa-com-1_000-unidades/1762452265111_parafuso-glasroc.webp`,

  // ── Buchas e Fixações ────────────────────────────────
  FX00008: `${BASE}/bucha-s6-c-anel-sc-100-un/1762527460673_bucha-s6.webp`,
  FX00007: `${BASE}/bucha-s6-c-anel-sc-10-un/1762527594505_bucha-s6.webp`,
  FE00017: `${BASE}/chumbador-cbe-38-x-80-mm-com-prisioneiro/1760468933173_chumbador.png`,
  FX00003: `${BASE}/arame-galvanizado-18-rolo-1-kg/1762527678202_arame.png`,
  FX00010: `${BASE}/fincapino-curto-c_22-potencia-branca/1760467723780_fincapino-branco.webp`,

  // ── Massas ───────────────────────────────────────────
  DW00078: `${BASE}/massa-para-drywall-placomix-25-kg-placo/1762454127090_massa-placo-mix.webp`,
  DW00128: `${BASE}/massa-para-drywall-placomix-em-po-15-kg-placo/1762454083692_placomix.webp`,
  DW00017: `${BASE}/massa-drywall-15-kg/1762454350705_massa-drywall.webp`,
  DW00077: `${BASE}/massa-cimenticia-unica-15-kg-brasilit/1762454497960_massa-cimenticia.png`,
  DW00008: `${BASE}/gesso-cola-5-kg/1762517401926_gesso-cola.webp`,
  FS00061: `${BASE}/massa-basecoat-glasroc-grx-20-kg-placo/1762515265892_massa-basecoat-glassroc.webp`,

  // ── Fitas ────────────────────────────────────────────
  AC00073: `${BASE}/fita-telada-drywall-fibatape-90-m-azul/1762522402136_fita-telada-fibatape.webp`,
  AC00028: `${BASE}/fita-telada-drywall-ourofix-90-m-azul/1762521844667_fita-telada.webp`,
  AC00030: `${BASE}/fita-telada-drywall-fibatape-90-m-azul/1762522402136_fita-telada-fibatape.webp`,

  // ── Isolamento Acústico / Térmico ────────────────────
  IR00013: `${BASE}/la-de-vidro-wf-50-mm-rolo-15-m/1762515339506_la-de-vidro.webp`,
  IR00009: `${BASE}/la-de-rocha-32-kg-50-mm-4_32-m2-la-rocha-pl-6/1762515528110_la-de-rocha.webp`,
  IR00008: `${BASE}/la-de-pet-m48-120-x-250-m-060-c2-30-m/1762516047848_la-de-pet.webp`,
  IR00004: `${BASE}/la-de-pet-m48-120-x-250-m-060-c2-30-m/1762516047848_la-de-pet.webp`,

  // ── Steel Frame ──────────────────────────────────────
  SF00010: `${BASE}/montante-steel-frame-sf-90-x-0_80-mm-3_00-m/1762453020576_montante-de-steel-frame.png`,
  SF00012: `${BASE}/montante-steel-frame-sf-90-x-0_95-mm-3_00-m/1762453097439_montante-de-steel-frame.png`,
  SF00008: `${BASE}/montante-steel-frame-sf-140-x-095-mm-300-m/1762453185251_montante-de-steel-frame.png`,
  SF00025: `${BASE}/montante-steel-frame-sf-140-x-095-mm-300-m/1762453185251_montante-de-steel-frame.png`,
  SF00004: `${BASE}/guia-steel-frame-sf-90-x-0_80-mm-3_00-m/1762516541387_guia-steel-frame.webp`,
  SF00005: `${BASE}/guia-steel-frame-sf-90-x-0_95-mm-3_00-m/1762516503611_guia-steel-frame.webp`,
  SF00002: `${BASE}/guia-steel-frame-sf-90-x-0_80-mm-3_00-m/1762516541387_guia-steel-frame.webp`,

  // ── Manta e Membrana ─────────────────────────────────
  TE00002: `${BASE}/manta-asfaltica-adesiva-aluminizada-20-cm-x-10-m/1760469372227_manta.png`,
  TE00001: `${BASE}/manta-asfaltica-adesiva-aluminizada-10-cm-x-10-m/1760469318301_manta.png`,
  FS00028: `${BASE}/membrana-hidrofuga-tyvek-homewrap-091-m-x-305-m/1762453720778_tyvek.png`,
  FS00069: `${BASE}/membrana-hidrofuga-tyvek-homewrap-091-m-x-305-m/1762453720778_tyvek.png`,

  // ── Placas Cimentícias ───────────────────────────────
  FS00044: `${BASE}/placa-cimenticia-8-mm-1_20-x-2_40-m-brasilit-bq/1762450371135_placa-cimenticia.webp`,
  FS00036: `${BASE}/placa-cimenticia-10-mm-1_20-x-2_40-m-brasilit-bq/1762450445888_placa-cimenticia.webp`,
  FS00039: `${BASE}/placa-cimenticia-10-mm-1_20-x-2_40-m-brasilit-bq/1762450445888_placa-cimenticia.webp`,
  DW00090: `${BASE}/placa-cimenticia-10-mm-1_20-x-2_40-m-brasilit-bq/1762450445888_placa-cimenticia.webp`,
  DW00093: `${BASE}/placa-cimenticia-8-mm-1_20-x-2_40-m-brasilit-bq/1762450371135_placa-cimenticia.webp`,

  // ── Glasroc ──────────────────────────────────────────
  FS00018: `${BASE}/placa-glasroc-12_5-1_20-x-2_40-placo/1762450148459_glasroc-x.webp`,
  FS00016: `${BASE}/parafuso-glasroc-25-pb-placo-caixa-com-1_000-unidades/1762452265111_parafuso-glasroc.webp`,
  FS00019: `${BASE}/tela-cimenticia-vertex-r131-10-cm-x-50-m/1760462936208_tela-vertex-glasroc.png`,
  FS00020: `${BASE}/tela-cimenticia-vertex-r131-100-m-x-50-m/1760459898187_tela-vertex-glasroc.png`,
  AC00096: `${BASE}/tela-cimenticia-vertex-r131-10-cm-x-50-m/1760462936208_tela-vertex-glasroc.png`,

  // ── Forro Removível ──────────────────────────────────
  FR00116: `${BASE}/perfil-clicado-principal-t-24-mm/1762451621793_travessa-clicada.jpg`,
  FR00001: `${BASE}/cantoneira-removivel-branca-3_00-m/1762525844207_cantoneira-removivel.webp`,
  FR00133: `${BASE}/travessa-clicada-t24-1250-mm/1760458123415_travessa-clicada.jpg`,
  FR00135: `${BASE}/travessa-clicada-t24-625-mm/1760457899042_travessa-clicada.jpg`,
  FR00127: `${BASE}/regulador-p-perfil-t-clicado-tipo-fixado-parafuso/1762446426576_regulador-perfil-t-clicado.webp`,

  // ── Forro PVC ────────────────────────────────────────
  FR00167: `${BASE}/pvc-regua-200-x-7-mm-branca-3_50-m-07-m2/1762447205453_pvc-regua-.webp`,
  FF00034: `${BASE}/rodaforro-pvc-tipo-u-barra-de-6-metros/1760470490015_rodateto.png`,
  FR00169: `${BASE}/pvc-tubete-25-x-20-cm-600-m/1762446848286_pvc-tubete.png`,

  // ── Acústica ─────────────────────────────────────────
  SONEX: `${BASE}/forro-illtec-ecophon/1762518314849_iiitec.webp`,
  FIBERWOOD: `${BASE}/forro-fiberwood-vinho-tinto-ecophon/1762518899591_fiberwood-vermelho.webp`,
  FR00106: `${BASE}/forro-nexacustica-ecophon/1762517554619_nexacustica.webp`,
  FR00100: `${BASE}/forro-nexacustica-ecophon/1762517554619_nexacustica.webp`,
  FR00102: `${BASE}/forro-nexacustica-ecophon/1762517554619_nexacustica.webp`,
  FR00096: `${BASE}/forro-nexacustica-ecophon/1762517554619_nexacustica.webp`,
  FR00098: `${BASE}/forro-nexacustica-ecophon/1762517554619_nexacustica.webp`,

  // ── Piso Vinílico ────────────────────────────────────
  PISO: `${BASE}/piso-vinilico-abruzzo/1762450951647_abruzzo.webp`,

  // ── Impermeabilização Quartzolit ─────────────────────
  AC00232: `${BASE}/impermeabilizante-tecplus-top-quartzolit/1760465843130_impermeabilizante-tecplus-top.webp`,
  AC00211: `${BASE}/impermeabilizante-tecplus-lastic-7000-quartzolit/1760465903441_impermeabilizante-lastic-7000.webp`,
  AC00222: `${BASE}/super-manta-liquida-quartzolit-12kg/1760465172188_super-manta-liquida.png`,

  // ── Argamassas e Rejuntes Quartzolit ─────────────────
  AC00212: `${BASE}/argamassa-cimentcola-flexivel-aciii-cinza-quartzolit-20kg/1760467002864_cimentcola.png`,
  AC00213: `${BASE}/rejunte-acrilico-quartzolit/1760465589227_rejunte-acrilico.webp`,
  AC00220: `${BASE}/argamassa-cimentcola-flexivel-aciii-cinza-quartzolit-20kg/1760467002864_cimentcola.png`,
  AC00215: `${BASE}/argamassa-cimentcola-flexivel-aciii-cinza-quartzolit-20kg/1760467002864_cimentcola.png`,
  AC00218: `${BASE}/argamassa-cimentcola-flexivel-aciii-cinza-quartzolit-20kg/1760467002864_cimentcola.png`,
  AC00217: `${BASE}/argamassa-cimentcola-flexivel-aciii-cinza-quartzolit-20kg/1760467002864_cimentcola.png`,

  // ── Cleaneo / Rigitone ───────────────────────────────
  FF00019: `${BASE}/rigitone-edge-1225-q-vb-1200x2000mm/1762449786444_rigitone-edge.png`,
  FF00060: `${BASE}/rigitone-edge-1225-q-vb-1200x2000mm/1762449786444_rigitone-edge.png`,
};

/**
 * Imagens representativas para cada grupo visual da calculadora
 */
export const GROUP_HERO_IMAGES: Record<string, string> = {
  paredes: `${BASE}/placa-st-13-1_80-m-placo/1762448850197_Placa-Safeboard.png`,
  forros: `${BASE}/perfil-drywall-f530-normatizado-3_00-m/1762451448324_perfil-drywall-f530.webp`,
  "steel-frame": `${BASE}/montante-steel-frame-sf-90-x-0_80-mm-3_00-m/1762453020576_montante-de-steel-frame.png`,
  acustica: `${BASE}/forro-nexacustica-ecophon/1762517554619_nexacustica.webp`,
  pisos: `${BASE}/piso-vinilico-abruzzo/1762450951647_abruzzo.webp`,
  impermeabilizacao: `${BASE}/impermeabilizante-tecplus-top-quartzolit/1760465843130_impermeabilizante-tecplus-top.webp`,
  texturas: `${BASE}/argamassa-cimentcola-flexivel-aciii-cinza-quartzolit-20kg/1760467002864_cimentcola.png`,
};

export function getProductImage(code: string): string | null {
  return MAP[code] ?? null;
}
