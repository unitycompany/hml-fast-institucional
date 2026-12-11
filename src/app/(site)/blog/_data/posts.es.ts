/* ────────────────────────────────────────────────────────
   Blog — artigos em espanhol (/es/blog/<slug>)
   Mesmo slug do artigo em português. Artigo novo: acrescente aqui a versão em espanhol
   (regra do CLAUDE.md). Artigo sem tradução aparece em português, marcado com lang="pt-BR".
   ──────────────────────────────────────────────────────── */

import type { BlogPost } from "./posts";

import { ARTIGOS_FAST_ES } from "./artigos-fast/lista.es";

/** Tradução de um artigo. Sem `content`: só os metadados (o texto vem da página do artigo, ver artigos-fast/servidor.ts). */
export type ArtigoEs = Pick<BlogPost, "title" | "excerpt" | "summary" | "category" | "coverAlt" | "tags"> & Partial<Pick<BlogPost, "content">>;

const POSTS_ES_DO_CODIGO: Record<string, ArtigoEs> = {
  "drywall-vantagens-na-construcao-moderna": {
    title: "Drywall: ventajas en la construcción moderna",
    excerpt:
      "Descubre por qué el drywall se convirtió en el sistema constructivo más utilizado en obras comerciales y residenciales en Brasil.",
    summary:
      "El drywall utiliza placas de yeso fijadas a perfiles de acero galvanizado para montar divisiones, cielorrasos y revestimientos interiores. Es un sistema liviano que agiliza la obra y genera menos residuos que la mampostería. Con el relleno adecuado, puede mejorar el aislamiento acústico.",
    category: "Drywall",
    coverAlt: "Ambiente moderno con paredes de drywall",
    tags: ["drywall", "construcción", "innovación"],
    content: [
      {
        type: "paragraph",
        text: "El drywall revolucionó la construcción civil brasileña en las últimas décadas. Con rapidez de ejecución, limpieza en la obra y un excelente desempeño acústico y térmico, el sistema de placas de yeso laminado se consolidó como la primera opción para divisiones internas, cielorrasos y revestimientos.",
      },
      { type: "heading", text: "¿Qué es el drywall?", level: 2 },
      {
        type: "paragraph",
        text: "El drywall es un sistema de construcción en seco compuesto por placas de yeso fijadas a estructuras de perfiles metálicos (acero galvanizado). A diferencia de la mampostería tradicional, no usa mortero, ladrillos ni agua, lo que hace la obra mucho más limpia y rápida.",
      },
      { type: "heading", text: "Principales ventajas", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Rapidez:</strong> una pared de drywall puede ejecutarse en hasta 3 veces menos tiempo que la mampostería convencional.",
          "<strong>Liviandad:</strong> el sistema pesa hasta 5 veces menos que las paredes tradicionales, lo que genera ahorro estructural.",
          "<strong>Acústica:</strong> con el relleno adecuado (lana de vidrio o lana de roca), el drywall ofrece un aislamiento acústico superior.",
          "<strong>Flexibilidad:</strong> facilita reformas y cambios de layout sin grandes demoliciones.",
          "<strong>Sostenibilidad:</strong> genera hasta un 80 % menos de residuos en comparación con la mampostería.",
        ],
      },
      { type: "heading", text: "¿Dónde utilizarlo?", level: 2 },
      {
        type: "paragraph",
        text: "El drywall está indicado para oficinas, clínicas, escuelas, viviendas, hoteles y hospitales. Puede usarse en paredes divisorias, cielorrasos, revestimientos de paredes e incluso en nichos y estantes empotrados.",
      },
      {
        type: "quote",
        text: "El drywall no es solo una pared: es una plataforma de soluciones constructivas que combina desempeño, estética y economía.",
        cite: "Equipo Técnico de Fast Sistemas Construtivos",
      },
      { type: "heading", text: "Cuenta con Fast", level: 2 },
      {
        type: "paragraph",
        text: "Con más de 26 años en el mercado y la mayor red de tiendas especializadas de Brasil, Fast Sistemas Construtivos ofrece todo el portafolio de productos y asistencia técnica para tu proyecto en drywall. Contáctanos y solicita un presupuesto.",
      },
    ],
  },

  "steel-frame-a-revolucao-da-construcao-industrializada": {
    title: "Steel frame: la revolución de la construcción industrializada",
    excerpt:
      "Conoce el sistema steel frame y entiende cómo está transformando la forma de construir casas y edificios en Brasil.",
    summary:
      "El steel frame utiliza perfiles livianos de acero galvanizado como estructura y paneles de cierre, como placas cementicias y OSB, para formar paredes, pisos y cubiertas. La fabricación industrial agiliza el montaje y reduce el desperdicio, mientras que las capas aislantes mejoran el confort térmico y acústico.",
    category: "Steel Frame",
    coverAlt: "Casa construida con steel frame",
    tags: ["steel frame", "construcción industrializada", "innovación"],
    content: [
      {
        type: "paragraph",
        text: "El steel frame (o light steel frame) es un sistema constructivo industrializado que utiliza perfiles de acero galvanizado como estructura principal. Ampliamente utilizado en Estados Unidos, Japón y Europa, el sistema llegó con fuerza a Brasil y ya está presente en miles de obras.",
      },
      { type: "heading", text: "¿Cómo funciona el steel frame?", level: 2 },
      {
        type: "paragraph",
        text: "La estructura está formada por perfiles livianos de acero galvanizado que sustituyen pilares, vigas y bloques de mampostería. Sobre esa estructura se fijan paneles de cierre (como placas cementicias y OSB), que forman paredes, pisos y cubiertas de alto desempeño.",
      },
      { type: "heading", text: "Ventajas del sistema", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Velocidad:</strong> una casa de steel frame puede estar lista en hasta 1/3 del tiempo de la mampostería.",
          "<strong>Precisión milimétrica:</strong> la fabricación industrial garantiza encajes perfectos y menos desperdicio.",
          "<strong>Confort térmico y acústico:</strong> las capas aislantes ofrecen un desempeño superior al exigido por las normas.",
          "<strong>Durabilidad:</strong> el acero galvanizado resiste la corrosión y tiene una vida útil superior a 50 años.",
          "<strong>Sostenibilidad:</strong> hasta el 90 % de los materiales es reciclable y la obra genera un desperdicio mínimo.",
        ],
      },
      { type: "heading", text: "Steel frame en Fast", level: 2 },
      {
        type: "paragraph",
        text: "Fast Sistemas Construtivos es referencia nacional en steel frame y ofrece desde los perfiles estructurales hasta el acompañamiento técnico completo. Ya sea para construir o reformar, cuenta con quien más sabe del tema.",
      },
    ],
  },

  "isolamento-acustico-conforto-e-privacidade": {
    title: "Aislamiento acústico: confort y privacidad en tus ambientes",
    excerpt:
      "Entiende cómo las soluciones de aislamiento acústico pueden transformar la calidad de vida en viviendas y espacios comerciales.",
    summary:
      "El aislamiento acústico reduce la transmisión de ruidos aéreos y de impacto entre ambientes. Las lanas de vidrio, roca y PET son opciones para componer el sistema. Los cielorrasos acústicos absorben parte del sonido en el propio ambiente y reducen la reverberación.",
    category: "Acústica",
    coverAlt: "Ambiente con tratamiento acústico profesional",
    tags: ["acústica", "aislamiento", "confort"],
    content: [
      {
        type: "paragraph",
        text: "El ruido excesivo es uno de los mayores enemigos de la calidad de vida en los centros urbanos. El tránsito, los vecinos, las obras y los equipos mecánicos pueden perjudicar el sueño, la concentración e incluso la salud.",
      },
      { type: "heading", text: "¿Por qué invertir en aislamiento acústico?", level: 2 },
      {
        type: "paragraph",
        text: "Un aislamiento acústico adecuado crea una barrera eficiente contra los ruidos aéreos y de impacto. Además de mejorar el confort, lo exige la norma brasileña ABNT NBR 15575 (Norma de Desempeño), que establece índices mínimos de aislamiento para edificaciones residenciales.",
      },
      { type: "heading", text: "Soluciones disponibles", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Lana de vidrio:</strong> excelente absorción acústica y liviandad. Ideal para paredes, cielorrasos y conductos.",
          "<strong>Lana de roca:</strong> alto desempeño acústico y térmico, resistente a altas temperaturas.",
          "<strong>Lana de PET:</strong> producida a partir de botellas PET recicladas, sostenible y eficiente.",
          "<strong>Cielorrasos acústicos:</strong> paneles como Ecophon absorben el sonido del ambiente y reducen la reverberación.",
        ],
      },
      {
        type: "quote",
        text: "Un buen proyecto acústico no es un lujo: es una necesidad. La norma de desempeño lo exige y el confort lo agradece.",
        cite: "Equipo Técnico de Fast",
      },
      { type: "heading", text: "Habla con Fast", level: 2 },
      {
        type: "paragraph",
        text: "Ofrecemos toda la línea de productos para aislamiento acústico de las marcas Isover, Ecophon y muchas más. Solicita un presupuesto y descubre la solución ideal para tu proyecto.",
      },
    ],
  },

  "pisos-vinilicos-praticidade-e-elegancia": {
    title: "Pisos vinílicos: practicidad y elegancia para todos los ambientes",
    excerpt:
      "Descubre cómo los pisos vinílicos combinan belleza, confort y facilidad de mantenimiento en un único revestimiento.",
    summary:
      "Los pisos vinílicos ofrecen una sensación agradable al tacto y son fáciles de limpiar. Se venden en tablas, rollos y losetas, con opciones para distintos ambientes e intensidades de tránsito. Los modelos con sistema de encaje se instalan sin adhesivo.",
    category: "Pisos",
    coverAlt: "Ambiente con piso vinílico instalado",
    tags: ["pisos", "vinílico", "diseño"],
    content: [
      {
        type: "paragraph",
        text: "Los pisos vinílicos se convirtieron en una de las opciones más populares para revestir pisos en viviendas, oficinas, clínicas y tiendas. Con una variedad increíble de texturas y colores, reproducen fielmente la apariencia de la madera, la piedra y otros materiales naturales.",
      },
      { type: "heading", text: "Ventajas de los pisos vinílicos", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Instalación rápida:</strong> el sistema click permite instalar sin suciedad ni pegamento.",
          "<strong>Confort térmico:</strong> agradable al tacto, incluso en días fríos.",
          "<strong>Resistencia a la humedad:</strong> ideal para cocinas, baños y áreas húmedas.",
          "<strong>Mantenimiento sencillo:</strong> se limpia con un paño húmedo.",
          "<strong>Durabilidad:</strong> capa de protección contra rayones y desgaste.",
        ],
      },
      { type: "heading", text: "Tipos de pisos vinílicos", level: 2 },
      {
        type: "paragraph",
        text: "Existen tres formatos principales: vinílico en tablas (imita madera), vinílico en rollo (aplicación continua) y vinílico en baldosas (imita porcelanato o piedra). Cada uno está indicado para un tipo de ambiente y de tránsito.",
      },
      { type: "heading", text: "Encuéntralo en Fast", level: 2 },
      {
        type: "paragraph",
        text: "Fast trabaja con las mejores marcas de pisos vinílicos del mercado, incluida Ruffino. Visita una de nuestras tiendas y conoce de cerca las opciones disponibles.",
      },
    ],
  },

  "forros-acusticos-ambiente-produtivo-e-silencioso": {
    title: "Cielorrasos acústicos: cómo crear ambientes productivos y silenciosos",
    excerpt:
      "Descubre cómo los cielorrasos acústicos mejoran la claridad del sonido y reducen la reverberación en oficinas, escuelas y hospitales.",
    summary:
      "Los cielorrasos acústicos son paneles absorbentes instalados en el techo que reducen la reverberación y mejoran la claridad de la voz. Pueden fabricarse con fibra mineral o lana de vidrio y son adecuados para oficinas, escuelas, hospitales, restaurantes y auditorios.",
    category: "Acústica",
    coverAlt: "Cielorraso acústico en un ambiente corporativo",
    tags: ["cielorrasos", "acústica", "oficina"],
    content: [
      {
        type: "paragraph",
        text: "Los ambientes con mucho eco y reverberación dificultan la comprensión del habla, aumentan la fatiga y reducen la productividad. La instalación de cielorrasos acústicos es la solución más eficiente para controlar el sonido dentro de espacios cerrados.",
      },
      { type: "heading", text: "¿Cómo funcionan?", level: 2 },
      {
        type: "paragraph",
        text: "Los cielorrasos acústicos son paneles de fibra mineral, lana de vidrio u otros materiales absorbentes instalados en el techo. Absorben las ondas sonoras que llegan a su superficie y reducen el tiempo de reverberación del ambiente.",
      },
      { type: "heading", text: "¿Dónde se recomiendan?", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Oficinas abiertas:</strong> reducen el ruido ambiente y mejoran la concentración.",
          "<strong>Escuelas:</strong> facilitan la comprensión del docente en el aula.",
          "<strong>Hospitales:</strong> crean ambientes más tranquilos para pacientes y profesionales.",
          "<strong>Restaurantes:</strong> mejoran la experiencia gastronómica con conversaciones más claras.",
          "<strong>Auditorios:</strong> garantizan la inteligibilidad en eventos y presentaciones.",
        ],
      },
      { type: "heading", text: "Ecophon: referencia mundial", level: 3 },
      {
        type: "paragraph",
        text: "Fast trabaja con cielorrasos Ecophon, marca de Saint-Gobain reconocida mundialmente por su excelente absorción sonora y su diseño sofisticado. Son paneles modulares, fáciles de instalar y con opciones para distintos tipos de ambientes.",
      },
      {
        type: "paragraph",
        text: "Contáctanos y solicita un análisis técnico para tu proyecto.",
      },
    ],
  },

  "esquadrias-de-pvc-durabilidade-e-eficiencia": {
    title: "Aberturas de PVC: durabilidad y eficiencia energética",
    excerpt:
      "Conoce las ventajas de las aberturas de PVC en hermeticidad y aislamiento térmico y acústico para construcciones modernas.",
    summary:
      "Las aberturas de PVC ofrecen un buen sellado y ayudan a reducir el intercambio de calor. Con doble vidrio, pueden mejorar el aislamiento acústico. Como resisten la corrosión y el ambiente marino, también son una opción de bajo mantenimiento para construcciones costeras.",
    category: "Esquadrias",
    coverAlt: "Ventana de PVC en un ambiente residencial",
    tags: ["aberturas", "PVC", "eficiencia energética"],
    content: [
      {
        type: "paragraph",
        text: "Las aberturas de PVC ganan cada vez más espacio en el mercado brasileño. Ya consolidadas en Europa y América del Norte, ofrecen un nivel de hermeticidad, aislamiento y durabilidad incomparable con los sistemas tradicionales de aluminio o madera.",
      },
      { type: "heading", text: "¿Por qué elegir PVC?", level: 2 },
      {
        type: "list",
        items: [
          "<strong>Aislamiento térmico:</strong> el PVC tiene una conductividad térmica muy baja y reduce las ganancias y pérdidas de calor.",
          "<strong>Aislamiento acústico:</strong> combinadas con doble vidriado hermético, bloquean hasta 45 dB de ruido exterior.",
          "<strong>Durabilidad:</strong> resisten la brisa marina, la lluvia y el sol, y no sufren corrosión; vida útil superior a 50 años.",
          "<strong>Bajo mantenimiento:</strong> no necesitan pintura ni barniz. Se limpian con agua y jabón neutro.",
          "<strong>Estética:</strong> disponibles en diversos colores y terminaciones (incluso símil madera).",
        ],
      },
      { type: "heading", text: "Aplicaciones ideales", level: 2 },
      {
        type: "paragraph",
        text: "Las aberturas de PVC son ideales para viviendas de alto nivel, hospitales, hoteles, escuelas y edificaciones que deben cumplir la norma de desempeño. También son la mejor opción para regiones costeras, porque resisten mejor la brisa marina.",
      },
      { type: "heading", text: "Fast: tu aliada en aberturas", level: 2 },
      {
        type: "paragraph",
        text: "Fast Sistemas Construtivos ofrece aberturas de PVC con proyecto a medida, instalación profesional y garantía. Contáctanos y descubre el modelo ideal para tu obra.",
      },
    ],
  },
};

/** Devolve o artigo em espanhol quando houver tradução; senão, o próprio artigo em português. */
export const POSTS_ES: Record<string, ArtigoEs> = { ...POSTS_ES_DO_CODIGO, ...ARTIGOS_FAST_ES };

export function artigoEmEspanhol(post: BlogPost): BlogPost & { traduzido: boolean } {
  const es = POSTS_ES[post.slug];
  if (!es) return { ...post, traduzido: false };
  return { ...post, ...es, summary: es.summary, content: es.content ?? post.content, traduzido: true };
}

/** Data por extenso em espanhol (ex.: "20 de febrero de 2026"). */
export function formatDateES(iso: string): string {
  const date = new Date(iso + "T12:00:00");
  return date.toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
}
