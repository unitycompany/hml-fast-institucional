import type { Dicionario } from "@/i18n/es";

/* Seção "Conheça o sistema" das páginas de produto: o que é, do que é composto, como é montado e onde usar.
   Conteúdo montado só com o que a Fast já publica (artigos do blog, perguntas frequentes e listas de
   produtos das próprias páginas) — sem número, prazo ou dado técnico novo.
   Cada texto é [português, espanhol]: o português aparece no site e vira a chave do dicionário. */

type Par = [pt: string, es: string];

type Grupo = { titulo: Par; itens: { nome: Par; texto: Par }[] };

type Sistema = {
  rotulo: Par;
  titulo: Par;
  paragrafos: Par[];
  composicao?: { titulo: Par; grupos: Grupo[] };
  montagem?: { titulo: Par; passos: Par[] };
  aplicacoes?: { titulo: Par; itens: Par[] };
};

const DADOS: Record<string, Sistema> = {
  "/drywall": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é drywall?", "¿Qué es el drywall?"],
    paragrafos: [
      [
        "Drywall é o sistema de construção a seco feito com placas de gesso acartonado parafusadas em uma estrutura de perfis de aço galvanizado. Serve para paredes, divisórias, forros e revestimentos, sem tijolo, sem argamassa e sem água na obra.",
        "El drywall es el sistema de construcción en seco hecho con placas de yeso laminado atornilladas a una estructura de perfiles de acero galvanizado. Sirve para paredes, divisorias, cielorrasos y revestimientos, sin ladrillo, sin mortero y sin agua en la obra.",
      ],
      [
        "Gesso acartonado é o nome da placa (gesso revestido por cartão). Drywall é o nome do sistema completo: a placa trabalha junto com perfis metálicos, parafusos, fitas, massa para juntas e, quando o projeto pede, lãs isolantes no miolo da parede.",
        "Yeso laminado es el nombre de la placa (yeso revestido con cartón). Drywall es el nombre del sistema completo: la placa trabaja junto con perfiles metálicos, tornillos, cintas, masilla para juntas y, cuando el proyecto lo pide, lanas aislantes en el interior de la pared.",
      ],
      [
        "Por ser leve e montado a seco, o drywall deixa a obra mais rápida e limpa, gera menos resíduos que a alvenaria e facilita mudanças de layout sem grandes demolições.",
        "Por ser liviano y armado en seco, el drywall hace la obra más rápida y limpia, genera menos residuos que la mampostería y facilita cambios de distribución sin grandes demoliciones.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Estrutura", "Estructura"],
          itens: [
            {
              nome: ["Guia", "Guía"],
              texto: [
                "Perfil horizontal fixado no piso e no teto. Recebe e alinha os montantes.",
                "Perfil horizontal fijado en el piso y en el techo. Recibe y alinea los montantes.",
              ],
            },
            {
              nome: ["Montante", "Montante"],
              texto: [
                "Perfil vertical que se encaixa nas guias e recebe as placas. As larguras mais usadas são 48, 70 e 90 mm.",
                "Perfil vertical que encaja en las guías y recibe las placas. Los anchos más usados son 48, 70 y 90 mm.",
              ],
            },
            {
              nome: ["Canaleta F530", "Canaleta F530"],
              texto: [
                "Perfil da estrutura de forros, pendurado na laje por tirantes e reguladores.",
                "Perfil de la estructura de cielorrasos, colgado de la losa con tensores y reguladores.",
              ],
            },
          ],
        },
        {
          titulo: ["Fechamento", "Cierre"],
          itens: [
            {
              nome: ["Placa Standard (ST)", "Placa Standard (ST)"],
              texto: [
                "Placa branca, base do sistema, para paredes e forros em áreas secas.",
                "Placa blanca, base del sistema, para paredes y cielorrasos en áreas secas.",
              ],
            },
            {
              nome: ["Placa RU", "Placa RU"],
              texto: [
                "Placa verde, resistente à umidade, para banheiros, cozinhas e lavanderias.",
                "Placa verde, resistente a la humedad, para baños, cocinas y lavaderos.",
              ],
            },
            {
              nome: ["Placa RF", "Placa RF"],
              texto: [
                "Placa rosa, resistente ao fogo, para áreas com exigência de proteção contra incêndio.",
                "Placa rosa, resistente al fuego, para áreas con exigencia de protección contra incendios.",
              ],
            },
          ],
        },
        {
          titulo: ["Isolamento", "Aislamiento"],
          itens: [
            {
              nome: ["Lã de vidro, lã de rocha ou lã de PET", "Lana de vidrio, lana de roca o lana de PET"],
              texto: [
                "Preenchem o miolo da parede e melhoram o isolamento acústico e térmico entre ambientes.",
                "Rellenan el interior de la pared y mejoran el aislamiento acústico y térmico entre ambientes.",
              ],
            },
            {
              nome: ["Banda acústica", "Banda acústica"],
              texto: [
                "Fita aplicada entre os perfis e o piso, o teto e as paredes. Reduz a passagem de vibração e som pela estrutura.",
                "Cinta aplicada entre los perfiles y el piso, el techo y las paredes. Reduce el paso de vibración y sonido por la estructura.",
              ],
            },
          ],
        },
        {
          titulo: ["Fixação e acabamento", "Fijación y terminación"],
          itens: [
            {
              nome: ["Parafusos", "Tornillos"],
              texto: [
                "Parafuso metal-metal para unir os perfis e parafusos próprios para fixar as placas na estrutura.",
                "Tornillo metal-metal para unir los perfiles y tornillos propios para fijar las placas a la estructura.",
              ],
            },
            {
              nome: ["Fitas", "Cintas"],
              texto: [
                "Fita de papel ou fita telada sobre as emendas, para reforçar as juntas entre placas.",
                "Cinta de papel o cinta de malla sobre las uniones, para reforzar las juntas entre placas.",
              ],
            },
            {
              nome: ["Massa para juntas", "Masilla para juntas"],
              texto: [
                "Cobre fitas e cabeças de parafuso e deixa a superfície lisa para a pintura, sem trincas.",
                "Cubre cintas y cabezas de tornillo y deja la superficie lisa para pintar, sin fisuras.",
              ],
            },
          ],
        },
      ],
    },
    montagem: {
      titulo: ["Como uma parede de drywall é montada", "Cómo se arma una pared de drywall"],
      passos: [
        [
          "As guias são fixadas no piso e no teto, com banda acústica entre o perfil e a superfície.",
          "Las guías se fijan en el piso y en el techo, con banda acústica entre el perfil y la superficie.",
        ],
        [
          "Os montantes são encaixados nas guias, formando a estrutura da parede.",
          "Los montantes se encajan en las guías y forman la estructura de la pared.",
        ],
        [
          "As instalações elétricas e hidráulicas passam por dentro da estrutura e, se o projeto pede, a lã isolante preenche o miolo. Reforços para cargas pesadas, como armários e TVs, entram nesta etapa.",
          "Las instalaciones eléctricas e hidráulicas pasan por dentro de la estructura y, si el proyecto lo pide, la lana aislante rellena el interior. Los refuerzos para cargas pesadas, como muebles y TVs, se colocan en esta etapa.",
        ],
        [
          "As placas são parafusadas nos montantes, dos dois lados da parede.",
          "Las placas se atornillan a los montantes, en ambas caras de la pared.",
        ],
        [
          "As juntas recebem fita e massa, e a parede fica lisa e pronta para pintura ou revestimento.",
          "Las juntas reciben cinta y masilla, y la pared queda lisa y lista para pintura o revestimiento.",
        ],
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Paredes e divisórias internas", "Paredes y divisorias internas"],
        ["Forros", "Cielorrasos"],
        ["Revestimento de paredes", "Revestimiento de paredes"],
        ["Nichos e estantes embutidas", "Nichos y estantes empotrados"],
        ["Residências", "Residencias"],
        ["Escritórios", "Oficinas"],
        ["Clínicas e hospitais", "Clínicas y hospitales"],
        ["Escolas", "Escuelas"],
        ["Hotéis", "Hoteles"],
      ],
    },
  },
  "/drywall/paredes": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é uma parede de drywall?", "¿Qué es una pared de drywall?"],
    paragrafos: [
      [
        "É uma parede montada a seco com placas de gesso acartonado parafusadas nos dois lados de uma estrutura de perfis de aço galvanizado (guias e montantes). Substitui a alvenaria em divisórias e paredes internas, sem tijolo e sem argamassa.",
        "Es una pared armada en seco con placas de yeso laminado atornilladas en ambas caras de una estructura de perfiles de acero galvanizado (guías y montantes). Reemplaza la mampostería en divisorias y paredes internas, sin ladrillo y sin mortero.",
      ],
      [
        "O tipo de placa muda conforme o ambiente, e o miolo pode receber lã isolante para melhorar o isolamento acústico e térmico. As medidas de placa mais comuns são 1,20 m de largura por 1,80 m ou 2,40 m de comprimento, com 12,5 mm de espessura.",
        "El tipo de placa cambia según el ambiente, y el interior puede recibir lana aislante para mejorar el aislamiento acústico y térmico. Las medidas de placa más comunes son 1,20 m de ancho por 1,80 m o 2,40 m de largo, con 12,5 mm de espesor.",
      ],
    ],
    composicao: {
      titulo: ["Tipos de placa e onde usar", "Tipos de placa y dónde usarlas"],
      grupos: [
        {
          titulo: ["Standard (ST)", "Standard (ST)"],
          itens: [
            {
              nome: ["Placa branca", "Placa blanca"],
              texto: [
                "Base do sistema, para paredes e forros em áreas secas: quartos, salas e escritórios.",
                "Base del sistema, para paredes y cielorrasos en áreas secas: dormitorios, salas y oficinas.",
              ],
            },
          ],
        },
        {
          titulo: ["Resistente à umidade (RU)", "Resistente a la humedad (RU)"],
          itens: [
            {
              nome: ["Placa verde", "Placa verde"],
              texto: [
                "Para áreas úmidas: banheiros, cozinhas e lavanderias.",
                "Para áreas húmedas: baños, cocinas y lavaderos.",
              ],
            },
          ],
        },
        {
          titulo: ["Resistente ao fogo (RF)", "Resistente al fuego (RF)"],
          itens: [
            {
              nome: ["Placa rosa", "Placa rosa"],
              texto: [
                "Para áreas com exigência de proteção contra incêndio.",
                "Para áreas con exigencia de protección contra incendios.",
              ],
            },
          ],
        },
        {
          titulo: ["Isolamento", "Aislamiento"],
          itens: [
            {
              nome: ["Lãs e banda acústica", "Lanas y banda acústica"],
              texto: [
                "Lã de vidro, lã de rocha ou lã de PET no miolo e banda acústica nos perfis melhoram o isolamento entre ambientes.",
                "Lana de vidrio, lana de roca o lana de PET en el interior y banda acústica en los perfiles mejoran el aislamiento entre ambientes.",
              ],
            },
          ],
        },
      ],
    },
    montagem: {
      titulo: ["Como uma parede de drywall é montada", "Cómo se arma una pared de drywall"],
      passos: [
        [
          "As guias são fixadas no piso e no teto, com banda acústica entre o perfil e a superfície.",
          "Las guías se fijan en el piso y en el techo, con banda acústica entre el perfil y la superficie.",
        ],
        [
          "Os montantes são encaixados nas guias, formando a estrutura da parede.",
          "Los montantes se encajan en las guías y forman la estructura de la pared.",
        ],
        [
          "As instalações elétricas e hidráulicas passam por dentro da estrutura e, se o projeto pede, a lã isolante preenche o miolo. Reforços para cargas pesadas, como armários e TVs, entram nesta etapa.",
          "Las instalaciones eléctricas e hidráulicas pasan por dentro de la estructura y, si el proyecto lo pide, la lana aislante rellena el interior. Los refuerzos para cargas pesadas, como muebles y TVs, se colocan en esta etapa.",
        ],
        [
          "As placas são parafusadas nos montantes, dos dois lados da parede.",
          "Las placas se atornillan a los montantes, en ambas caras de la pared.",
        ],
        [
          "As juntas recebem fita e massa, e a parede fica lisa e pronta para pintura ou revestimento.",
          "Las juntas reciben cinta y masilla, y la pared queda lisa y lista para pintura o revestimiento.",
        ],
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Divisórias internas", "Divisorias internas"],
        ["Quartos e salas", "Dormitorios y salas"],
        ["Banheiros e cozinhas (placa RU)", "Baños y cocinas (placa RU)"],
        ["Escritórios e salas de reunião", "Oficinas y salas de reunión"],
        ["Clínicas e hospitais", "Clínicas y hospitales"],
        ["Escolas e hotéis", "Escuelas y hoteles"],
      ],
    },
  },
  "/drywall/perfis": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["Para que servem os perfis de drywall?", "¿Para qué sirven los perfiles de drywall?"],
    paragrafos: [
      [
        "Os perfis são o esqueleto do drywall. Feitos de aço galvanizado normatizado (ABNT), formam a estrutura que recebe as placas de gesso em paredes, revestimentos e forros e garantem o alinhamento do conjunto.",
        "Los perfiles son el esqueleto del drywall. Hechos de acero galvanizado normalizado (ABNT), forman la estructura que recibe las placas de yeso en paredes, revestimientos y cielorrasos y garantizan la alineación del conjunto.",
      ],
      [
        "O perfil de drywall é mais fino que o de steel frame: serve para vedação interna e forros, sem função estrutural. Em paredes, guia e montante trabalham sempre na mesma largura.",
        "El perfil de drywall es más fino que el de steel frame: sirve para cerramiento interno y cielorrasos, sin función estructural. En paredes, guía y montante trabajan siempre en el mismo ancho.",
      ],
    ],
    composicao: {
      titulo: ["Os perfis do sistema", "Los perfiles del sistema"],
      grupos: [
        {
          titulo: ["Paredes", "Paredes"],
          itens: [
            {
              nome: ["Guia", "Guía"],
              texto: [
                "Perfil horizontal fixado no piso e no teto. Recebe e alinha os montantes.",
                "Perfil horizontal fijado en el piso y en el techo. Recibe y alinea los montantes.",
              ],
            },
            {
              nome: ["Montante", "Montante"],
              texto: [
                "Perfil vertical que se encaixa nas guias e recebe as placas. As larguras mais usadas são 48, 70 e 90 mm: quanto mais largo, mais rigidez e mais espaço para lã isolante e instalações.",
                "Perfil vertical que encaja en las guías y recibe las placas. Los anchos más usados son 48, 70 y 90 mm: cuanto más ancho, más rigidez y más espacio para lana aislante e instalaciones.",
              ],
            },
          ],
        },
        {
          titulo: ["Forros", "Cielorrasos"],
          itens: [
            {
              nome: ["Canaleta F530", "Canaleta F530"],
              texto: [
                "Perfil da estrutura de forros, pendurado na laje por tirantes e reguladores. Recebe as placas de gesso do forro.",
                "Perfil de la estructura de cielorrasos, colgado de la losa con tensores y reguladores. Recibe las placas de yeso del cielorraso.",
              ],
            },
          ],
        },
        {
          titulo: ["Fixação", "Fijación"],
          itens: [
            {
              nome: ["Parafuso metal-metal", "Tornillo metal-metal"],
              texto: [
                "Parafuso específico para unir os perfis metálicos entre si.",
                "Tornillo específico para unir los perfiles metálicos entre sí.",
              ],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Paredes e divisórias", "Paredes y divisorias"],
        ["Revestimento de paredes", "Revestimiento de paredes"],
        ["Forros e rebaixamentos", "Cielorrasos y techos bajos"],
        ["Sancas e nichos", "Gargantas y nichos"],
      ],
    },
  },
  "/drywall/complementos": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que são os complementos do drywall?", "¿Qué son los complementos del drywall?"],
    paragrafos: [
      [
        "São os itens que completam placas e perfis: fixação, tratamento de juntas, vedação e reforço. É deles que depende o acabamento final, com juntas invisíveis e superfície lisa para pintura, sem trincas.",
        "Son los elementos que completan placas y perfiles: fijación, tratamiento de juntas, sellado y refuerzo. De ellos depende la terminación final, con juntas invisibles y superficie lisa para pintar, sin fisuras.",
      ],
    ],
    composicao: {
      titulo: ["O que compõe o acabamento", "Qué compone la terminación"],
      grupos: [
        {
          titulo: ["Juntas", "Juntas"],
          itens: [
            {
              nome: ["Fita de papel ou fita telada", "Cinta de papel o cinta de malla"],
              texto: [
                "Aplicada sobre as emendas para reforçar as juntas entre placas.",
                "Aplicada sobre las uniones para reforzar las juntas entre placas.",
              ],
            },
            {
              nome: ["Massa para juntas", "Masilla para juntas"],
              texto: [
                "Massa própria para drywall, que cobre fitas e cabeças de parafuso e nivela a superfície.",
                "Masilla propia para drywall, que cubre cintas y cabezas de tornillo y nivela la superficie.",
              ],
            },
          ],
        },
        {
          titulo: ["Vedação", "Sellado"],
          itens: [
            {
              nome: ["Banda acústica", "Banda acústica"],
              texto: [
                "Fita aplicada entre os perfis e o piso, o teto e as paredes. Reduz a passagem de vibração e som pela estrutura.",
                "Cinta aplicada entre los perfiles y el piso, el techo y las paredes. Reduce el paso de vibración y sonido por la estructura.",
              ],
            },
          ],
        },
        {
          titulo: ["Fixação e reforço", "Fijación y refuerzo"],
          itens: [
            {
              nome: ["Buchas para drywall", "Tarugos para drywall"],
              texto: [
                "Para fixar objetos de carga leve e média direto na placa.",
                "Para fijar objetos de carga liviana y mediana directamente en la placa.",
              ],
            },
            {
              nome: ["Placa OSB", "Placa OSB"],
              texto: [
                "Reforço entre os montantes, previsto antes de fechar a parede, para cargas pesadas como armários e TVs.",
                "Refuerzo entre los montantes, previsto antes de cerrar la pared, para cargas pesadas como muebles y TVs.",
              ],
            },
          ],
        },
      ],
    },
  },
  "/steel-frame": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é steel frame?", "¿Qué es el steel frame?"],
    paragrafos: [
      [
        "Steel frame (ou light steel frame) é um sistema construtivo industrializado que usa perfis leves de aço galvanizado como estrutura principal. Os perfis substituem pilares, vigas e blocos de alvenaria e sustentam a construção, inclusive paredes externas e cobertura.",
        "El steel frame (o light steel frame) es un sistema constructivo industrializado que usa perfiles livianos de acero galvanizado como estructura principal. Los perfiles reemplazan pilares, vigas y bloques de mampostería y sostienen la construcción, incluso paredes externas y cubierta.",
      ],
      [
        "Sobre a estrutura são fixados painéis de fechamento, como OSB, Glasroc X ou placas cimentícias, formando paredes, pisos e coberturas. É construção a seco: sem tijolo e sem concreto nas paredes, com obra mais rápida, limpa e com menos desperdício.",
        "Sobre la estructura se fijan paneles de cerramiento, como OSB, Glasroc X o placas cementicias, que forman paredes, pisos y cubiertas. Es construcción en seco: sin ladrillo y sin hormigón en las paredes, con obra más rápida, limpia y con menos desperdicio.",
      ],
      [
        "A diferença para o drywall: o steel frame é estrutural, o drywall é de vedação interna e não sustenta a construção.",
        "La diferencia con el drywall: el steel frame es estructural; el drywall es de cerramiento interno y no sostiene la construcción.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Estrutura", "Estructura"],
          itens: [
            {
              nome: ["Montantes e guias", "Montantes y guías"],
              texto: [
                "Perfis verticais e horizontais de aço galvanizado que formam os painéis de parede.",
                "Perfiles verticales y horizontales de acero galvanizado que forman los paneles de pared.",
              ],
            },
            {
              nome: ["Perfis estruturais", "Perfiles estructurales"],
              texto: [
                "Usados em vergas, vigas e reforços. Disponíveis em barras padrão (Stick) ou sob medida (Engenheirados).",
                "Usados en dinteles, vigas y refuerzos. Disponibles en barras estándar (Stick) o a medida (Ingenierizados).",
              ],
            },
          ],
        },
        {
          titulo: ["Proteção", "Protección"],
          itens: [
            {
              nome: ["Membrana hidrófuga", "Membrana hidrófuga"],
              texto: [
                "Instalada por fora da estrutura, barra a entrada de água e vento e deixa o vapor sair.",
                "Instalada por fuera de la estructura, impide la entrada de agua y viento y deja salir el vapor.",
              ],
            },
          ],
        },
        {
          titulo: ["Fechamento", "Cierre"],
          itens: [
            {
              nome: ["Placas externas", "Placas externas"],
              texto: [
                "OSB, Glasroc X ou placas cimentícias fecham a estrutura por fora.",
                "OSB, Glasroc X o placas cementicias cierran la estructura por fuera.",
              ],
            },
            {
              nome: ["Placas internas", "Placas internas"],
              texto: [
                "Placas de gesso acartonado fazem o acabamento por dentro, como no drywall.",
                "Placas de yeso laminado hacen la terminación por dentro, como en el drywall.",
              ],
            },
          ],
        },
        {
          titulo: ["Isolamento e acabamento", "Aislamiento y terminación"],
          itens: [
            {
              nome: ["Lã isolante", "Lana aislante"],
              texto: [
                "Lã de vidro, de rocha ou de PET no miolo das paredes, para desempenho térmico e acústico.",
                "Lana de vidrio, de roca o de PET en el interior de las paredes, para desempeño térmico y acústico.",
              ],
            },
            {
              nome: ["Basecoat e malha", "Basecoat y malla"],
              texto: [
                "Tratam as juntas das placas externas e criam uma superfície contínua para textura ou pintura.",
                "Tratan las juntas de las placas externas y crean una superficie continua para textura o pintura.",
              ],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Casas e chalés", "Casas y chalés"],
        ["Ampliações", "Ampliaciones"],
        ["Fachadas e platibandas", "Fachadas y parapetos"],
        ["Obras comerciais e corporativas", "Obras comerciales y corporativas"],
      ],
    },
  },
  "/steel-frame/perfis": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que são os perfis de steel frame?", "¿Qué son los perfiles de steel frame?"],
    paragrafos: [
      [
        "São os perfis de aço galvanizado que formam a estrutura da construção em steel frame. Têm aço mais espesso que os de drywall e são dimensionados para função estrutural: sustentam paredes, pisos e cobertura.",
        "Son los perfiles de acero galvanizado que forman la estructura de la construcción en steel frame. Tienen acero más grueso que los de drywall y están dimensionados para función estructural: sostienen paredes, pisos y cubierta.",
      ],
      [
        "A galvanização é uma camada de zinco que protege o aço contra a corrosão e garante a durabilidade da estrutura ao longo da vida da construção.",
        "La galvanización es una capa de zinc que protege el acero contra la corrosión y garantiza la durabilidad de la estructura durante la vida de la construcción.",
      ],
    ],
    composicao: {
      titulo: ["Tipos de perfil", "Tipos de perfil"],
      grupos: [
        {
          titulo: ["Perfis da estrutura", "Perfiles de la estructura"],
          itens: [
            {
              nome: ["Montante", "Montante"],
              texto: ["Perfil vertical dos painéis de parede.", "Perfil vertical de los paneles de pared."],
            },
            {
              nome: ["Guia", "Guía"],
              texto: ["Perfil horizontal que recebe os montantes.", "Perfil horizontal que recibe los montantes."],
            },
            {
              nome: ["Perfis estruturais", "Perfiles estructurales"],
              texto: ["Usados em vergas, vigas e reforços.", "Usados en dinteles, vigas y refuerzos."],
            },
          ],
        },
        {
          titulo: ["Formas de fornecimento", "Formas de suministro"],
          itens: [
            {
              nome: ["Stick", "Stick"],
              texto: [
                "Barras padrão em estoque, com disponibilidade imediata, cortadas e ajustadas na obra.",
                "Barras estándar en stock, con disponibilidad inmediata, cortadas y ajustadas en la obra.",
              ],
            },
            {
              nome: ["Engenheirado", "Ingenierizado"],
              texto: [
                "Peças cortadas, furadas e identificadas sob medida para o projeto, sem sobras na obra.",
                "Piezas cortadas, perforadas e identificadas a medida para el proyecto, sin sobrantes en la obra.",
              ],
            },
          ],
        },
        {
          titulo: ["Fixação", "Fijación"],
          itens: [
            {
              nome: ["Parafuso steel frame", "Tornillo steel frame"],
              texto: ["Parafuso próprio para unir os perfis da estrutura.", "Tornillo propio para unir los perfiles de la estructura."],
            },
          ],
        },
      ],
    },
  },
  "/steel-frame/sistemas": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que compõe um sistema steel frame?", "¿Qué compone un sistema steel frame?"],
    paragrafos: [
      [
        "Além dos perfis, uma parede em steel frame recebe camadas que protegem e fecham a estrutura: membrana hidrófuga, placa externa e acabamento com basecoat e malha. Cada camada tem uma função, e é o conjunto que garante uma parede seca, resistente e pronta para textura ou pintura.",
        "Además de los perfiles, una pared en steel frame recibe capas que protegen y cierran la estructura: membrana hidrófuga, placa externa y terminación con basecoat y malla. Cada capa tiene una función, y es el conjunto lo que garantiza una pared seca, resistente y lista para textura o pintura.",
      ],
    ],
    composicao: {
      titulo: ["As camadas da parede", "Las capas de la pared"],
      grupos: [
        {
          titulo: ["Estrutura", "Estructura"],
          itens: [
            {
              nome: ["Perfis steel frame", "Perfiles steel frame"],
              texto: ["Perfis de aço galvanizado que sustentam a construção.", "Perfiles de acero galvanizado que sostienen la construcción."],
            },
          ],
        },
        {
          titulo: ["Proteção", "Protección"],
          itens: [
            {
              nome: ["Membrana hidrófuga (Tyvek)", "Membrana hidrófuga (Tyvek)"],
              texto: [
                "Instalada por fora da estrutura, antes do fechamento. Barra água e vento e deixa o vapor sair.",
                "Se instala por fuera de la estructura, antes del cerramiento. Impide el paso de agua y viento y deja salir el vapor.",
              ],
            },
          ],
        },
        {
          titulo: ["Fechamento", "Cierre"],
          itens: [
            {
              nome: ["Placa Glasroc X", "Placa Glasroc X"],
              texto: [
                "Placa de gesso reforçada com fibra de vidro, resistente à umidade, para o fechamento externo.",
                "Placa de yeso reforzada con fibra de vidrio, resistente a la humedad, para el cerramiento externo.",
              ],
            },
          ],
        },
        {
          titulo: ["Acabamento", "Terminación"],
          itens: [
            {
              nome: ["Basecoat", "Basecoat"],
              texto: [
                "Argamassa de acabamento aplicada sobre as placas externas para tratar juntas e criar uma superfície contínua.",
                "Mortero de terminación aplicado sobre las placas externas para tratar juntas y crear una superficie continua.",
              ],
            },
            {
              nome: ["Malha GRX", "Malla GRX"],
              texto: [
                "Malha de fibra de vidro aplicada com o basecoat, inclusive nas juntas.",
                "Malla de fibra de vidrio aplicada con el basecoat, incluso en las juntas.",
              ],
            },
            {
              nome: ["Primer e delimitador de juntas", "Primer y delimitador de juntas"],
              texto: [
                "Preparam a superfície e as juntas para o acabamento final.",
                "Preparan la superficie y las juntas para la terminación final.",
              ],
            },
          ],
        },
      ],
    },
  },
  "/steel-frame/fachadas": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["Como é uma fachada em steel frame?", "¿Cómo es una fachada en steel frame?"],
    paragrafos: [
      [
        "A fachada em steel frame é montada a seco sobre uma estrutura de perfis de aço galvanizado e fechada com placa externa própria para área molhada. Por ser leve, é muito usada em platibandas, ampliações e renovação de fachadas, sem sobrecarregar a estrutura existente.",
        "La fachada en steel frame se arma en seco sobre una estructura de perfiles de acero galvanizado y se cierra con placa externa propia para área mojada. Por ser liviana, se usa mucho en parapetos, ampliaciones y renovación de fachadas, sin sobrecargar la estructura existente.",
      ],
      [
        "Montada com membrana hidrófuga, placa externa e tratamento correto das juntas, a fachada resiste à chuva e permite curvas e acabamentos que a alvenaria comum não faz.",
        "Armada con membrana hidrófuga, placa externa y tratamiento correcto de las juntas, la fachada resiste la lluvia y permite curvas y terminaciones que la mampostería común no logra.",
      ],
    ],
    montagem: {
      titulo: ["Etapas da fachada", "Etapas de la fachada"],
      passos: [
        ["Montagem da estrutura de perfis de aço galvanizado.", "Montaje de la estructura de perfiles de acero galvanizado."],
        ["Instalação da membrana hidrófuga por fora da estrutura.", "Instalación de la membrana hidrófuga por fuera de la estructura."],
        ["Fechamento com placa externa, como a Glasroc X.", "Cierre con placa externa, como la Glasroc X."],
        ["Tratamento das juntas e da superfície com basecoat e malha.", "Tratamiento de las juntas y de la superficie con basecoat y malla."],
        ["Acabamento final com textura ou pintura.", "Terminación final con textura o pintura."],
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Fachadas residenciais", "Fachadas residenciales"],
        ["Fachadas comerciais", "Fachadas comerciales"],
        ["Platibandas", "Parapetos"],
        ["Ampliações", "Ampliaciones"],
        ["Renovação de fachadas", "Renovación de fachadas"],
      ],
    },
  },
  "/acustica": {
    rotulo: ["Conheça as soluções", "Conoce las soluciones"],
    titulo: ["Isolamento acústico ou tratamento acústico?", "¿Aislamiento acústico o tratamiento acústico?"],
    paragrafos: [
      [
        "São duas coisas diferentes. Isolamento acústico impede que o som passe de um ambiente para outro: é feito com paredes e forros que recebem lã isolante. Tratamento acústico controla o som dentro do próprio ambiente, reduzindo eco e reverberação com forros e painéis absorventes.",
        "Son dos cosas diferentes. El aislamiento acústico impide que el sonido pase de un ambiente a otro: se hace con paredes y cielorrasos que reciben lana aislante. El tratamiento acústico controla el sonido dentro del propio ambiente, reduciendo eco y reverberación con cielorrasos y paneles absorbentes.",
      ],
      [
        "Na construção a seco, a forma mais eficiente de isolar é a parede de drywall com lã isolante no miolo, banda acústica nos perfis e, quando preciso, placa dupla em cada face. Além do conforto, o isolamento é exigido pela norma de desempenho ABNT NBR 15575 em edificações residenciais.",
        "En construcción en seco, la forma más eficiente de aislar es la pared de drywall con lana aislante en el interior, banda acústica en los perfiles y, cuando hace falta, placa doble en cada cara. Además del confort, el aislamiento es exigido por la norma de desempeño ABNT NBR 15575 en edificaciones residenciales de Brasil.",
      ],
    ],
    composicao: {
      titulo: ["Materiais isolantes", "Materiales aislantes"],
      grupos: [
        {
          titulo: ["Lã de vidro", "Lana de vidrio"],
          itens: [
            {
              nome: ["Leve e versátil", "Liviana y versátil"],
              texto: [
                "Isola som e calor. Muito usada em paredes de drywall, forros e coberturas.",
                "Aísla sonido y calor. Muy usada en paredes de drywall, cielorrasos y cubiertas.",
              ],
            },
          ],
        },
        {
          titulo: ["Lã de rocha", "Lana de roca"],
          itens: [
            {
              nome: ["Alta densidade", "Alta densidad"],
              texto: [
                "Mais densa e incombustível, resiste a temperaturas mais altas. Indicada para projetos de alto desempenho.",
                "Más densa e incombustible, resiste temperaturas más altas. Indicada para proyectos de alto desempeño.",
              ],
            },
          ],
        },
        {
          titulo: ["Lã de PET", "Lana de PET"],
          itens: [
            {
              nome: ["Material reciclado", "Material reciclado"],
              texto: [
                "Feita de fibras de poliéster da reciclagem de garrafas PET. Não tem fibras minerais.",
                "Hecha de fibras de poliéster del reciclaje de botellas PET. No tiene fibras minerales.",
              ],
            },
          ],
        },
        {
          titulo: ["Forros acústicos", "Cielorrasos acústicos"],
          itens: [
            {
              nome: ["Tratamento do ambiente", "Tratamiento del ambiente"],
              texto: [
                "Painéis de fibra mineral ou lã de vidro no teto absorvem o som e reduzem a reverberação.",
                "Paneles de fibra mineral o lana de vidrio en el techo absorben el sonido y reducen la reverberación.",
              ],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Quartos e salas", "Dormitorios y salas"],
        ["Escritórios e salas de reunião", "Oficinas y salas de reunión"],
        ["Escolas", "Escuelas"],
        ["Hospitais", "Hospitales"],
        ["Restaurantes", "Restaurantes"],
        ["Auditórios", "Auditorios"],
      ],
    },
  },
  "/acustica/la-de-vidro": {
    rotulo: ["Conheça o material", "Conoce el material"],
    titulo: ["O que é lã de vidro?", "¿Qué es la lana de vidrio?"],
    paragrafos: [
      [
        "A lã de vidro é um isolante térmico e acústico feito de fibras minerais. Instalada dentro de paredes de drywall, sobre forros e em coberturas, reduz a passagem de ruído e de calor entre os ambientes.",
        "La lana de vidrio es un aislante térmico y acústico hecho de fibras minerales. Instalada dentro de paredes de drywall, sobre cielorrasos y en cubiertas, reduce el paso de ruido y de calor entre los ambientes.",
      ],
      [
        "É mais leve e prática de manusear que a lã de rocha, e não é combustível. Para a classificação de reação ao fogo, confira sempre a ficha técnica do produto.",
        "Es más liviana y práctica de manipular que la lana de roca, y no es combustible. Para la clasificación de reacción al fuego, revisa siempre la ficha técnica del producto.",
      ],
    ],
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Miolo de paredes de drywall", "Interior de paredes de drywall"],
        ["Sobre forros", "Sobre cielorrasos"],
        ["Coberturas", "Cubiertas"],
        ["Paredes de steel frame", "Paredes de steel frame"],
        ["Dutos", "Ductos"],
      ],
    },
  },
  "/acustica/la-de-rocha": {
    rotulo: ["Conheça o material", "Conoce el material"],
    titulo: ["O que é lã de rocha?", "¿Qué es la lana de roca?"],
    paragrafos: [
      [
        "A lã de rocha é um isolante térmico e acústico de alta densidade, feito de rocha vulcânica. É incombustível e resiste a temperaturas mais altas, por isso é muito usada onde há exigência de proteção contra incêndio.",
        "La lana de roca es un aislante térmico y acústico de alta densidad, hecho de roca volcánica. Es incombustible y resiste temperaturas más altas, por eso se usa mucho donde hay exigencia de protección contra incendios.",
      ],
      [
        "Na parede de drywall, costuma trabalhar junto com a placa RF (resistente ao fogo) quando o projeto pede mais desempenho.",
        "En la pared de drywall, suele trabajar junto con la placa RF (resistente al fuego) cuando el proyecto pide más desempeño.",
      ],
    ],
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Paredes de drywall", "Paredes de drywall"],
        ["Paredes de steel frame", "Paredes de steel frame"],
        ["Forros", "Cielorrasos"],
        ["Áreas com exigência de proteção contra incêndio", "Áreas con exigencia de protección contra incendios"],
        ["Projetos de alto desempenho acústico", "Proyectos de alto desempeño acústico"],
      ],
    },
  },
  "/acustica/la-de-pet": {
    rotulo: ["Conheça o material", "Conoce el material"],
    titulo: ["O que é lã de PET?", "¿Qué es la lana de PET?"],
    paragrafos: [
      [
        "A lã de PET é um isolante térmico e acústico feito de fibras de poliéster obtidas da reciclagem de garrafas PET. No miolo de paredes e sobre forros, reduz a passagem de ruído entre ambientes e ajuda no conforto térmico.",
        "La lana de PET es un aislante térmico y acústico hecho de fibras de poliéster obtenidas del reciclaje de botellas PET. En el interior de paredes y sobre cielorrasos, reduce el paso de ruido entre ambientes y ayuda al confort térmico.",
      ],
      [
        "Como não tem fibras minerais, é mais confortável de manusear na instalação do que as lãs minerais.",
        "Como no tiene fibras minerales, es más cómoda de manipular en la instalación que las lanas minerales.",
      ],
    ],
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Paredes de drywall", "Paredes de drywall"],
        ["Forros", "Cielorrasos"],
        ["Paredes de steel frame", "Paredes de steel frame"],
        ["Projetos com foco em sustentabilidade", "Proyectos con foco en sustentabilidad"],
      ],
    },
  },
  "/acustica/tratamento-acustico": {
    rotulo: ["Conheça a solução", "Conoce la solución"],
    titulo: ["O que é tratamento acústico?", "¿Qué es el tratamiento acústico?"],
    paragrafos: [
      [
        "Tratamento acústico é o controle do som dentro do ambiente. Ambientes com muito eco e reverberação prejudicam a compreensão da fala, aumentam a fadiga e diminuem a produtividade.",
        "El tratamiento acústico es el control del sonido dentro del ambiente. Los ambientes con mucho eco y reverberación perjudican la comprensión del habla, aumentan la fatiga y reducen la productividad.",
      ],
      [
        "Ele é feito com materiais absorventes, como forros acústicos, espumas e lãs, que absorvem as ondas sonoras que atingem sua superfície. Não confundir com isolamento acústico, que impede o som de passar de um ambiente para outro.",
        "Se hace con materiales absorbentes, como cielorrasos acústicos, espumas y lanas, que absorben las ondas sonoras que llegan a su superficie. No confundir con el aislamiento acústico, que impide que el sonido pase de un ambiente a otro.",
      ],
    ],
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Escritórios open-plan", "Oficinas abiertas"],
        ["Salas de reunião", "Salas de reunión"],
        ["Escolas", "Escuelas"],
        ["Hospitais", "Hospitales"],
        ["Restaurantes", "Restaurantes"],
        ["Auditórios", "Auditorios"],
      ],
    },
  },
  "/forros-acusticos": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro acústico?", "¿Qué es un cielorraso acústico?"],
    paragrafos: [
      [
        "É um forro que absorve parte do som do ambiente, reduzindo eco e reverberação. São painéis de fibra mineral, lã de vidro ou outros materiais absorventes instalados no teto, que melhoram a inteligibilidade da fala e o conforto.",
        "Es un cielorraso que absorbe parte del sonido del ambiente, reduciendo eco y reverberación. Son paneles de fibra mineral, lana de vidrio u otros materiales absorbentes instalados en el techo, que mejoran la inteligibilidad del habla y el confort.",
      ],
      [
        "A Fast trabalha com forros Ecophon, marca da Saint-Gobain, além de forros minerais, de lã de vidro e de drywall acústico.",
        "Fast trabaja con cielorrasos Ecophon, marca de Saint-Gobain, además de cielorrasos minerales, de lana de vidrio y de drywall acústico.",
      ],
    ],
    composicao: {
      titulo: ["Tipos de forro acústico", "Tipos de cielorraso acústico"],
      grupos: [
        {
          titulo: ["Mineral", "Mineral"],
          itens: [
            {
              nome: ["Modular", "Modular"],
              texto: [
                "Placas de fibra mineral apoiadas em perfis T. Superfície rígida, removível e com acesso fácil ao entreforro.",
                "Placas de fibra mineral apoyadas en perfiles T. Superficie rígida, desmontable y con fácil acceso al entretecho.",
              ],
            },
          ],
        },
        {
          titulo: ["Lã de vidro", "Lana de vidrio"],
          itens: [
            {
              nome: ["Modular", "Modular"],
              texto: [
                "Painéis leves com alta absorção sonora, que também ajudam no isolamento térmico.",
                "Paneles livianos con alta absorción sonora, que también ayudan al aislamiento térmico.",
              ],
            },
          ],
        },
        {
          titulo: ["Drywall", "Drywall"],
          itens: [
            {
              nome: ["Contínuo", "Continuo"],
              texto: [
                "Placas de gesso acartonado em estrutura metálica, com lã isolante. Permite curvas, sancas e iluminação embutida.",
                "Placas de yeso laminado en estructura metálica, con lana aislante. Permite curvas, gargantas e iluminación empotrada.",
              ],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Escritórios e salas de reunião", "Oficinas y salas de reunión"],
        ["Escolas", "Escuelas"],
        ["Hospitais", "Hospitales"],
        ["Restaurantes", "Restaurantes"],
        ["Lojas", "Tiendas"],
        ["Auditórios", "Auditorios"],
      ],
    },
  },
  "/forros-acusticos/mineral": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro mineral?", "¿Qué es el cielorraso mineral?"],
    paragrafos: [
      [
        "É um forro modular de placas de fibra mineral apoiadas em perfis T. Absorve som, é removível e facilita o acesso às instalações acima do forro. Tem superfície rígida e grande variedade de acabamentos.",
        "Es un cielorraso modular de placas de fibra mineral apoyadas en perfiles T. Absorbe sonido, es desmontable y facilita el acceso a las instalaciones sobre el cielorraso. Tiene superficie rígida y gran variedad de terminaciones.",
      ],
      [
        "Os formatos de placa mais comuns são 625 x 625 mm e 1250 x 625 mm. O formato define a modulação dos perfis T.",
        "Los formatos de placa más comunes son 625 x 625 mm y 1250 x 625 mm. El formato define la modulación de los perfiles T.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Suspensão", "Suspensión"],
          itens: [
            {
              nome: ["Tirantes e presilhas", "Tensores y presillas"],
              texto: ["Penduram a estrutura na laje.", "Cuelgan la estructura de la losa."],
            },
          ],
        },
        {
          titulo: ["Grelha", "Grilla"],
          itens: [
            {
              nome: ["Perfis T principais e travessas", "Perfiles T principales y travesaños"],
              texto: ["Formam a grelha onde as placas se apoiam.", "Forman la grilla donde se apoyan las placas."],
            },
          ],
        },
        {
          titulo: ["Placas", "Placas"],
          itens: [
            {
              nome: ["Placas de fibra mineral", "Placas de fibra mineral"],
              texto: [
                "Apoiadas na grelha, podem ser retiradas a qualquer momento.",
                "Apoyadas en la grilla, pueden retirarse en cualquier momento.",
              ],
            },
          ],
        },
      ],
    },
    montagem: {
      titulo: ["Como é instalado", "Cómo se instala"],
      passos: [
        ["Os tirantes e presilhas são fixados na laje.", "Los tensores y presillas se fijan en la losa."],
        ["Os perfis T são pendurados e formam uma grelha.", "Los perfiles T se cuelgan y forman una grilla."],
        ["As placas minerais são apoiadas na grelha.", "Las placas minerales se apoyan en la grilla."],
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Escritórios", "Oficinas"],
        ["Hospitais e clínicas", "Hospitales y clínicas"],
        ["Hotéis", "Hoteles"],
        ["Escolas", "Escuelas"],
        ["Grandes empreendimentos", "Grandes emprendimientos"],
      ],
    },
  },
  "/forros-acusticos/drywall": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro de drywall acústico?", "¿Qué es el cielorraso de drywall acústico?"],
    paragrafos: [
      [
        "É um forro contínuo de placas de gesso acartonado fixadas numa estrutura metálica pendurada na laje. Com lã de vidro, lã de rocha ou lã de PET sobre as placas, reduz a passagem de som entre pavimentos e melhora o conforto térmico.",
        "Es un cielorraso continuo de placas de yeso laminado fijadas a una estructura metálica colgada de la losa. Con lana de vidrio, lana de roca o lana de PET sobre las placas, reduce el paso de sonido entre pisos y mejora el confort térmico.",
      ],
      [
        "Comparado ao forro de gesso tradicional, é mais leve, mais rápido de instalar e trinca menos. Permite rebaixamento de teto, sancas abertas, fechadas ou invertidas e iluminação embutida.",
        "Comparado con el cielorraso de yeso tradicional, es más liviano, más rápido de instalar y se fisura menos. Permite bajar techos, gargantas abiertas, cerradas o invertidas e iluminación empotrada.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Suspensão", "Suspensión"],
          itens: [
            {
              nome: ["Tirantes e suporte nivelador", "Tensores y soporte nivelador"],
              texto: ["Penduram e nivelam a estrutura a partir da laje.", "Cuelgan y nivelan la estructura desde la losa."],
            },
          ],
        },
        {
          titulo: ["Estrutura", "Estructura"],
          itens: [
            {
              nome: ["Perfil canaleta (F530)", "Perfil canaleta (F530)"],
              texto: ["Recebe as placas de gesso do forro.", "Recibe las placas de yeso del cielorraso."],
            },
          ],
        },
        {
          titulo: ["Fechamento e isolamento", "Cierre y aislamiento"],
          itens: [
            {
              nome: ["Placas de gesso acartonado", "Placas de yeso laminado"],
              texto: ["Formam a superfície contínua do forro.", "Forman la superficie continua del cielorraso."],
            },
            {
              nome: ["Lã isolante", "Lana aislante"],
              texto: ["Sobre as placas, para desempenho acústico e térmico.", "Sobre las placas, para desempeño acústico y térmico."],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Residências", "Residencias"],
        ["Rebaixamento de teto", "Techos bajos"],
        ["Sancas e iluminação embutida", "Gargantas e iluminación empotrada"],
        ["Escritórios e áreas corporativas", "Oficinas y áreas corporativas"],
      ],
    },
  },
  "/forros-acusticos/la-de-vidro": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro de lã de vidro?", "¿Qué es el cielorraso de lana de vidrio?"],
    paragrafos: [
      [
        "É um forro modular de painéis de lã de vidro apoiados em perfis T. Tem alta absorção sonora, reduz o eco e diminui a troca de calor com a cobertura: por isso é considerado termoacústico.",
        "Es un cielorraso modular de paneles de lana de vidrio apoyados en perfiles T. Tiene alta absorción sonora, reduce el eco y disminuye el intercambio de calor con la cubierta: por eso se considera termoacústico.",
      ],
      [
        "É leve, removível e dá acesso fácil ao entreforro para reparos elétricos e hidráulicos.",
        "Es liviano, desmontable y da fácil acceso al entretecho para reparaciones eléctricas y sanitarias.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Suspensão", "Suspensión"],
          itens: [
            {
              nome: ["Tirantes e presilhas", "Tensores y presillas"],
              texto: ["Penduram a estrutura na laje.", "Cuelgan la estructura de la losa."],
            },
          ],
        },
        {
          titulo: ["Grelha", "Grilla"],
          itens: [
            {
              nome: ["Perfis T e travessas", "Perfiles T y travesaños"],
              texto: ["Formam a grelha onde os painéis se apoiam.", "Forman la grilla donde se apoyan los paneles."],
            },
          ],
        },
        {
          titulo: ["Painéis", "Paneles"],
          itens: [
            {
              nome: ["Painéis de lã de vidro", "Paneles de lana de vidrio"],
              texto: ["Absorvem o som e podem ser retirados individualmente.", "Absorben el sonido y pueden retirarse individualmente."],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Escritórios", "Oficinas"],
        ["Lojas", "Tiendas"],
        ["Escolas", "Escuelas"],
        ["Galpões", "Galpones"],
        ["Auditórios e cinemas", "Auditorios y cines"],
      ],
    },
  },
  "/forros-removiveis": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro removível?", "¿Qué es un cielorraso desmontable?"],
    paragrafos: [
      [
        "É um forro modular de placas apoiadas em perfis, que podem ser retiradas sem quebrar nada. Facilita a manutenção de instalações elétricas, hidráulicas e de ar-condicionado acima do forro.",
        "Es un cielorraso modular de placas apoyadas en perfiles, que se pueden retirar sin romper nada. Facilita el mantenimiento de instalaciones eléctricas, sanitarias y de aire acondicionado sobre el cielorraso.",
      ],
      [
        "É o tipo de forro mais simples de instalar: a estrutura de perfis é montada e as placas são apenas apoiadas, sem massa nem acabamento de juntas.",
        "Es el tipo de cielorraso más simple de instalar: se arma la estructura de perfiles y las placas solo se apoyan, sin masilla ni terminación de juntas.",
      ],
    ],
    composicao: {
      titulo: ["Tipos de forro removível", "Tipos de cielorraso desmontable"],
      grupos: [
        {
          titulo: ["PVC", "PVC"],
          itens: [
            {
              nome: ["Resistente à umidade", "Resistente a la humedad"],
              texto: [
                "Lavável, imune a cupins e fácil de limpar. Bom para cozinhas, banheiros e áreas de serviço.",
                "Lavable, inmune a termitas y fácil de limpiar. Bueno para cocinas, baños y lavaderos.",
              ],
            },
          ],
        },
        {
          titulo: ["Isopor (EPS)", "EPS"],
          itens: [
            {
              nome: ["Leve e térmico", "Liviano y térmico"],
              texto: ["Placas leves que ajudam no isolamento térmico.", "Placas livianas que ayudan al aislamiento térmico."],
            },
          ],
        },
        {
          titulo: ["Lã de vidro", "Lana de vidrio"],
          itens: [
            {
              nome: ["Termoacústico", "Termoacústico"],
              texto: ["Alta absorção sonora e isolamento térmico.", "Alta absorción sonora y aislamiento térmico."],
            },
          ],
        },
        {
          titulo: ["Mineral", "Mineral"],
          itens: [
            {
              nome: ["Padrão corporativo", "Estándar corporativo"],
              texto: ["Superfície rígida e acústica, para escritórios e hospitais.", "Superficie rígida y acústica, para oficinas y hospitales."],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Comércios e lojas", "Comercios y tiendas"],
        ["Escritórios", "Oficinas"],
        ["Cozinhas e banheiros", "Cocinas y baños"],
        ["Galpões", "Galpones"],
        ["Garagens", "Garajes"],
      ],
    },
  },
  "/forros-removiveis/pvc": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro de PVC removível?", "¿Qué es el cielorraso de PVC desmontable?"],
    paragrafos: [
      [
        "É um forro modular de placas de PVC apoiadas numa grelha de perfis T. O PVC é um termoplástico que não absorve água: resiste à umidade, não mofa com facilidade, é imune a cupins e se limpa com pano úmido e detergente neutro.",
        "Es un cielorraso modular de placas de PVC apoyadas en una grilla de perfiles T. El PVC es un termoplástico que no absorbe agua: resiste la humedad, no se enmohece con facilidad, es inmune a termitas y se limpia con paño húmedo y detergente neutro.",
      ],
      [
        "Também há placas de gesso com película de PVC, que têm aparência de gesso e a facilidade de limpeza do PVC.",
        "También hay placas de yeso con película de PVC, que tienen aspecto de yeso y la facilidad de limpieza del PVC.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Suspensão", "Suspensión"],
          itens: [
            {
              nome: ["Arame galvanizado", "Alambre galvanizado"],
              texto: ["Pendura a grelha na laje ou na cobertura.", "Cuelga la grilla de la losa o de la cubierta."],
            },
          ],
        },
        {
          titulo: ["Grelha", "Grilla"],
          itens: [
            {
              nome: ["Perfil principal e travessa T clicados", "Perfil principal y travesaño T encastrables"],
              texto: ["Formam a modulação onde as placas se apoiam.", "Forman la modulación donde se apoyan las placas."],
            },
            {
              nome: ["Cantoneira em L", "Ángulo en L"],
              texto: ["Faz o arremate do forro junto às paredes.", "Hace el remate del cielorraso junto a las paredes."],
            },
          ],
        },
        {
          titulo: ["Placas e acessórios", "Placas y accesorios"],
          itens: [
            {
              nome: ["Placas de PVC e presilhas", "Placas de PVC y presillas"],
              texto: ["As presilhas prendem as placas na grelha.", "Las presillas sujetan las placas a la grilla."],
            },
            {
              nome: ["Luminária modular (LED)", "Luminaria modular (LED)"],
              texto: ["Ocupa o lugar de uma placa na modulação.", "Ocupa el lugar de una placa en la modulación."],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Cozinhas", "Cocinas"],
        ["Banheiros", "Baños"],
        ["Áreas de serviço", "Lavaderos"],
        ["Garagens", "Garajes"],
        ["Comércios", "Comercios"],
      ],
    },
  },
  "/forros-removiveis/isopor": {
    rotulo: ["Conheça o sistema", "Conoce el sistema"],
    titulo: ["O que é forro de isopor (EPS)?", "¿Qué es el cielorraso de EPS?"],
    paragrafos: [
      [
        "É um forro modular feito de placas de poliestireno expandido (EPS), apoiadas em perfis. É leve, de baixa manutenção e ajuda no isolamento térmico, bloqueando o calor que vem da cobertura.",
        "Es un cielorraso modular hecho de placas de poliestireno expandido (EPS), apoyadas en perfiles. Es liviano, de bajo mantenimiento y ayuda al aislamiento térmico, bloqueando el calor que viene de la cubierta.",
      ],
      [
        "Para acústica, o isopor tem baixa absorção sonora. Quando o objetivo é reduzir ruído ou eco, prefira forros minerais, de lã de vidro ou lãs isolantes.",
        "Para acústica, el EPS tiene baja absorción sonora. Cuando el objetivo es reducir ruido o eco, prefiere cielorrasos minerales, de lana de vidrio o lanas aislantes.",
      ],
    ],
    composicao: {
      titulo: ["Como o sistema é composto", "Cómo se compone el sistema"],
      grupos: [
        {
          titulo: ["Suspensão", "Suspensión"],
          itens: [
            {
              nome: ["Arame galvanizado", "Alambre galvanizado"],
              texto: ["Pendura a grelha na laje ou na cobertura.", "Cuelga la grilla de la losa o de la cubierta."],
            },
          ],
        },
        {
          titulo: ["Grelha", "Grilla"],
          itens: [
            {
              nome: ["Perfil principal e travessa T clicados", "Perfil principal y travesaño T encastrables"],
              texto: ["Formam a modulação onde as placas se apoiam.", "Forman la modulación donde se apoyan las placas."],
            },
            {
              nome: ["Cantoneira em L", "Ángulo en L"],
              texto: ["Faz o arremate do forro junto às paredes.", "Hace el remate del cielorraso junto a las paredes."],
            },
          ],
        },
        {
          titulo: ["Placas e acessórios", "Placas y accesorios"],
          itens: [
            {
              nome: ["Placas de EPS", "Placas de EPS"],
              texto: ["Apoiadas na grelha, removíveis uma a uma.", "Apoyadas en la grilla, desmontables una a una."],
            },
            {
              nome: ["Luminária modular (LED)", "Luminaria modular (LED)"],
              texto: ["Ocupa o lugar de uma placa na modulação.", "Ocupa el lugar de una placa en la modulación."],
            },
          ],
        },
      ],
    },
    aplicacoes: {
      titulo: ["Onde usar", "Dónde usarlo"],
      itens: [
        ["Comércios", "Comercios"],
        ["Escritórios", "Oficinas"],
        ["Galpões", "Galpones"],
        ["Residências", "Residencias"],
      ],
    },
  },
};

/** Conteúdo em português de cada rota (sem o /es). */
export const SISTEMAS_EXPLICADOS = DADOS;

/** Dicionário em espanhol: chave = frase exata em português. */
export const SISTEMAS_ES: Dicionario = Object.fromEntries(
  Object.values(DADOS).flatMap((s) => {
    const pares: Par[] = [s.rotulo, s.titulo, ...s.paragrafos];
    if (s.composicao) {
      pares.push(s.composicao.titulo);
      s.composicao.grupos.forEach((g) => {
        pares.push(g.titulo);
        g.itens.forEach((i) => pares.push(i.nome, i.texto));
      });
    }
    if (s.montagem) pares.push(s.montagem.titulo, ...s.montagem.passos);
    if (s.aplicacoes) pares.push(s.aplicacoes.titulo, ...s.aplicacoes.itens);
    return pares;
  }),
);
