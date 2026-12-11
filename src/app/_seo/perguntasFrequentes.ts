import type { Dicionario } from "@/i18n/es";

/* Perguntas frequentes das páginas de produto.
   Escritas a partir das buscas mais feitas sobre cada tema (drywall, steel frame, lãs, forros),
   com respostas técnicas gerais — sem preço, prazo ou número que a Fast não tenha publicado.
   Cada item é [português, espanhol]: o português aparece no site e vira a chave do dicionário. */

type Par = [pt: string, es: string];
type Item = { pergunta: Par; resposta: Par };

const DADOS: Record<string, Item[]> = {
  "/drywall": [
    {
      pergunta: ["O que é drywall?", "¿Qué es el drywall?"],
      resposta: [
        "Drywall é o sistema de construção a seco feito com placas de gesso acartonado parafusadas em uma estrutura de perfis de aço galvanizado. Serve para paredes, divisórias, forros e revestimentos, sem tijolo, sem massa e com obra limpa.",
        "El drywall es el sistema de construcción en seco hecho con placas de yeso laminado atornilladas a una estructura de perfiles de acero galvanizado. Sirve para paredes, divisorias, cielorrasos y revestimientos, sin ladrillo, sin mezcla y con obra limpia.",
      ],
    },
    {
      pergunta: ["Drywall e gesso acartonado são a mesma coisa?", "¿Drywall y yeso laminado son lo mismo?"],
      resposta: [
        "Sim. Gesso acartonado é o nome da placa (gesso revestido por cartão) e drywall é o nome do sistema que usa essa placa com perfis metálicos, parafusos, fitas e massa para juntas.",
        "Sí. Yeso laminado es el nombre de la placa (yeso revestido con cartón) y drywall es el nombre del sistema que usa esa placa con perfiles metálicos, tornillos, cintas y masilla para juntas.",
      ],
    },
    {
      pergunta: ["Onde comprar material para drywall perto de mim?", "¿Dónde comprar material para drywall cerca de mí?"],
      resposta: [
        "Nas lojas Fast você encontra placas de drywall, perfis (montantes e guias), massa, fitas, parafusos e lãs isolantes. Use a página Lojas para ver a unidade mais próxima pelo seu CEP ou compre pela loja online.",
        "En las tiendas Fast encuentras placas de drywall, perfiles (montantes y guías), masilla, cintas, tornillos y lanas aislantes. Usa la página Tiendas para ver la unidad más cercana o compra en la tienda online.",
      ],
    },
  ],
  "/drywall/paredes": [
    {
      pergunta: ["Quais são os tipos de placa de drywall?", "¿Cuáles son los tipos de placa de drywall?"],
      resposta: [
        "As três principais são a placa Standard (ST, branca), para áreas secas; a placa RU (verde), resistente à umidade, para banheiros, cozinhas e lavanderias; e a placa RF (rosa), resistente ao fogo, para áreas com exigência de proteção contra incêndio.",
        "Las tres principales son la placa Standard (ST, blanca), para áreas secas; la placa RU (verde), resistente a la humedad, para baños, cocinas y lavaderos; y la placa RF (rosa), resistente al fuego, para áreas con exigencia de protección contra incendios.",
      ],
    },
    {
      pergunta: ["Qual a medida da placa de drywall?", "¿Cuál es la medida de la placa de drywall?"],
      resposta: [
        "As medidas mais comuns são 1,20 m de largura por 1,80 m ou 2,40 m de comprimento, com 12,5 mm de espessura. A espessura final da parede depende do montante usado e do número de placas em cada face.",
        "Las medidas más comunes son 1,20 m de ancho por 1,80 m o 2,40 m de largo, con 12,5 mm de espesor. El espesor final de la pared depende del montante usado y de la cantidad de placas en cada cara.",
      ],
    },
    {
      pergunta: ["Parede de drywall tem isolamento acústico?", "¿La pared de drywall tiene aislamiento acústico?"],
      resposta: [
        "Tem, quando montada com lã de vidro, lã de rocha ou lã de PET no miolo e banda acústica nos perfis. Esse conjunto melhora o isolamento entre ambientes, como quartos, escritórios e salas de reunião.",
        "Sí, cuando se arma con lana de vidrio, lana de roca o lana de PET en el interior y banda acústica en los perfiles. Ese conjunto mejora el aislamiento entre ambientes, como dormitorios, oficinas y salas de reunión.",
      ],
    },
  ],
  "/drywall/perfis": [
    {
      pergunta: ["Qual a diferença entre guia e montante de drywall?", "¿Cuál es la diferencia entre guía y montante de drywall?"],
      resposta: [
        "A guia é o perfil horizontal fixado no piso e no teto. O montante é o perfil vertical que se encaixa nas guias e recebe as placas. Juntos, formam a estrutura da parede de drywall.",
        "La guía es el perfil horizontal fijado en el piso y en el techo. El montante es el perfil vertical que encaja en las guías y recibe las placas. Juntos forman la estructura de la pared de drywall.",
      ],
    },
    {
      pergunta: ["Quais as medidas dos montantes de drywall?", "¿Cuáles son las medidas de los montantes de drywall?"],
      resposta: [
        "As larguras mais usadas são 48 mm, 70 mm e 90 mm, sempre combinadas com a guia de mesma largura. Montantes mais largos dão mais rigidez à parede e mais espaço para lã isolante e instalações.",
        "Los anchos más usados son 48 mm, 70 mm y 90 mm, siempre combinados con la guía del mismo ancho. Los montantes más anchos dan más rigidez a la pared y más espacio para lana aislante e instalaciones.",
      ],
    },
    {
      pergunta: ["Para que serve o perfil F530 (canaleta)?", "¿Para qué sirve el perfil F530 (canaleta)?"],
      resposta: [
        "O F530 é o perfil usado na estrutura de forros de drywall. Ele fica pendurado na laje por tirantes e reguladores e recebe as placas de gesso do forro.",
        "El F530 es el perfil usado en la estructura de cielorrasos de drywall. Queda colgado de la losa con tensores y reguladores y recibe las placas de yeso del cielorraso.",
      ],
    },
  ],
  "/drywall/complementos": [
    {
      pergunta: ["Qual massa usar no drywall?", "¿Qué masilla usar en el drywall?"],
      resposta: [
        "Use massa própria para juntas de drywall, aplicada com fita de papel ou fita telada sobre as emendas e cabeças de parafuso. Ela dá o acabamento liso para pintura, sem trincas nas juntas.",
        "Usa masilla propia para juntas de drywall, aplicada con cinta de papel o cinta de malla sobre las uniones y cabezas de tornillo. Da el acabado liso para pintar, sin fisuras en las juntas.",
      ],
    },
    {
      pergunta: ["Para que serve a banda acústica?", "¿Para qué sirve la banda acústica?"],
      resposta: [
        "A banda acústica é uma fita aplicada entre os perfis e o piso, o teto e as paredes. Ela reduz a passagem de vibração e som pela estrutura e ajuda na vedação.",
        "La banda acústica es una cinta aplicada entre los perfiles y el piso, el techo y las paredes. Reduce el paso de vibración y sonido por la estructura y ayuda al sellado.",
      ],
    },
    {
      pergunta: ["Como fixar objetos em parede de drywall?", "¿Cómo fijar objetos en una pared de drywall?"],
      resposta: [
        "Para cargas leves e médias, use buchas próprias para drywall. Para cargas pesadas, como armários e TVs, o ideal é prever reforço na estrutura (madeira ou OSB entre os montantes) antes de fechar a parede.",
        "Para cargas livianas y medianas, usa tarugos propios para drywall. Para cargas pesadas, como muebles y TVs, lo ideal es prever un refuerzo en la estructura (madera u OSB entre los montantes) antes de cerrar la pared.",
      ],
    },
  ],
  "/steel-frame": [
    {
      pergunta: ["O que é steel frame?", "¿Qué es el steel frame?"],
      resposta: [
        "Steel frame (ou light steel frame) é o sistema construtivo com estrutura de perfis leves de aço galvanizado, fechada com placas como OSB, Glasroc X ou placas cimentícias. É usado em casas, ampliações, fachadas e obras comerciais.",
        "El steel frame (o light steel frame) es el sistema constructivo con estructura de perfiles livianos de acero galvanizado, cerrada con placas como OSB, Glasroc X o placas cementicias. Se usa en casas, ampliaciones, fachadas y obras comerciales.",
      ],
    },
    {
      pergunta: ["Qual a diferença entre steel frame e drywall?", "¿Cuál es la diferencia entre steel frame y drywall?"],
      resposta: [
        "O steel frame é estrutural: os perfis sustentam a construção, inclusive paredes externas e cobertura. O drywall é de vedação interna: divide ambientes e faz forros, sem função estrutural.",
        "El steel frame es estructural: los perfiles sostienen la construcción, incluso paredes externas y cubierta. El drywall es de cerramiento interno: divide ambientes y hace cielorrasos, sin función estructural.",
      ],
    },
    {
      pergunta: ["Quais as vantagens da construção em steel frame?", "¿Cuáles son las ventajas de construir en steel frame?"],
      resposta: [
        "Obra mais rápida e limpa, menos desperdício, estrutura leve e precisa, e bom desempenho térmico e acústico quando a parede recebe lã isolante. É construção a seco, sem tijolo e sem concreto nas paredes.",
        "Obra más rápida y limpia, menos desperdicio, estructura liviana y precisa, y buen desempeño térmico y acústico cuando la pared recibe lana aislante. Es construcción en seco, sin ladrillo y sin hormigón en las paredes.",
      ],
    },
  ],
  "/steel-frame/perfis": [
    {
      pergunta: ["Quais perfis são usados no steel frame?", "¿Qué perfiles se usan en el steel frame?"],
      resposta: [
        "Os principais são o montante (perfil vertical), a guia (perfil horizontal que recebe os montantes) e os perfis estruturais usados em vergas, vigas e reforços. Todos em aço galvanizado.",
        "Los principales son el montante (perfil vertical), la guía (perfil horizontal que recibe los montantes) y los perfiles estructurales usados en dinteles, vigas y refuerzos. Todos de acero galvanizado.",
      ],
    },
    {
      pergunta: ["Perfil de steel frame é o mesmo de drywall?", "¿El perfil de steel frame es el mismo que el de drywall?"],
      resposta: [
        "Não. O perfil de steel frame tem aço mais espesso e é dimensionado para função estrutural. O perfil de drywall é mais fino e serve só para vedação interna e forros.",
        "No. El perfil de steel frame tiene acero más grueso y está dimensionado para función estructural. El perfil de drywall es más fino y sirve solo para cerramiento interno y cielorrasos.",
      ],
    },
    {
      pergunta: ["Por que o perfil de steel frame é galvanizado?", "¿Por qué el perfil de steel frame es galvanizado?"],
      resposta: [
        "A galvanização é uma camada de zinco que protege o aço contra a corrosão, garantindo a durabilidade da estrutura ao longo da vida da construção.",
        "La galvanización es una capa de zinc que protege el acero contra la corrosión y garantiza la durabilidad de la estructura durante la vida de la construcción.",
      ],
    },
  ],
  "/steel-frame/sistemas": [
    {
      pergunta: ["O que é a placa Glasroc X?", "¿Qué es la placa Glasroc X?"],
      resposta: [
        "É uma placa de gesso reforçada com fibra de vidro, resistente à umidade, usada no fechamento externo de fachadas e paredes em steel frame, com acabamento de basecoat e malha.",
        "Es una placa de yeso reforzada con fibra de vidrio, resistente a la humedad, usada en el cerramiento externo de fachadas y paredes en steel frame, con acabado de basecoat y malla.",
      ],
    },
    {
      pergunta: ["Para que serve a membrana hidrófuga (Tyvek)?", "¿Para qué sirve la membrana hidrófuga (Tyvek)?"],
      resposta: [
        "A membrana hidrófuga é instalada por fora da estrutura, antes do fechamento. Ela barra a entrada de água e vento e deixa o vapor sair, protegendo a parede contra umidade.",
        "La membrana hidrófuga se instala por fuera de la estructura, antes del cerramiento. Impide la entrada de agua y viento y deja salir el vapor, protegiendo la pared contra la humedad.",
      ],
    },
    {
      pergunta: ["O que é basecoat?", "¿Qué es el basecoat?"],
      resposta: [
        "Basecoat é a argamassa de acabamento aplicada sobre as placas externas, junto com a malha de fibra de vidro, para tratar juntas e criar uma superfície contínua pronta para receber textura ou pintura.",
        "El basecoat es el mortero de acabado aplicado sobre las placas externas, junto con la malla de fibra de vidrio, para tratar juntas y crear una superficie continua lista para textura o pintura.",
      ],
    },
  ],
  "/steel-frame/fachadas": [
    {
      pergunta: ["Como é feita uma fachada em steel frame?", "¿Cómo se hace una fachada en steel frame?"],
      resposta: [
        "A fachada recebe estrutura de perfis de aço galvanizado, membrana hidrófuga, placa externa (como a Glasroc X) e acabamento com basecoat e malha. Depois, recebe textura ou pintura.",
        "La fachada recibe estructura de perfiles de acero galvanizado, membrana hidrófuga, placa externa (como la Glasroc X) y acabado con basecoat y malla. Después recibe textura o pintura.",
      ],
    },
    {
      pergunta: ["Steel frame serve para platibanda e reformas de fachada?", "¿El steel frame sirve para parapetos y reformas de fachada?"],
      resposta: [
        "Sim. Por ser leve, o steel frame é muito usado em platibandas, ampliações e renovação de fachadas, sem sobrecarregar a estrutura existente.",
        "Sí. Por ser liviano, el steel frame se usa mucho en parapetos, ampliaciones y renovación de fachadas, sin sobrecargar la estructura existente.",
      ],
    },
    {
      pergunta: ["Fachada em steel frame resiste à chuva?", "¿La fachada en steel frame resiste la lluvia?"],
      resposta: [
        "Resiste, desde que montada com membrana hidrófuga, placa externa própria para área molhada e tratamento correto das juntas com basecoat e malha.",
        "Sí, siempre que se arme con membrana hidrófuga, placa externa propia para área mojada y tratamiento correcto de las juntas con basecoat y malla.",
      ],
    },
  ],
  "/acustica": [
    {
      pergunta: ["Qual a diferença entre isolamento acústico e tratamento acústico?", "¿Cuál es la diferencia entre aislamiento acústico y tratamiento acústico?"],
      resposta: [
        "Isolamento acústico impede que o som passe de um ambiente para outro (paredes e forros com lã isolante). Tratamento acústico controla o som dentro do ambiente, reduzindo eco e reverberação (forros e painéis absorventes).",
        "El aislamiento acústico impide que el sonido pase de un ambiente a otro (paredes y cielorrasos con lana aislante). El tratamiento acústico controla el sonido dentro del ambiente, reduciendo eco y reverberación (cielorrasos y paneles absorbentes).",
      ],
    },
    {
      pergunta: ["Lã de vidro ou lã de rocha: qual escolher?", "¿Lana de vidrio o lana de roca: cuál elegir?"],
      resposta: [
        "As duas isolam som e calor. A lã de vidro é mais leve e muito usada em paredes de drywall e forros. A lã de rocha é mais densa e resiste a temperaturas mais altas. A lã de PET é feita de material reciclado.",
        "Las dos aíslan sonido y calor. La lana de vidrio es más liviana y muy usada en paredes de drywall y cielorrasos. La lana de roca es más densa y resiste temperaturas más altas. La lana de PET se hace con material reciclado.",
      ],
    },
    {
      pergunta: ["Como fazer isolamento acústico em parede?", "¿Cómo hacer aislamiento acústico en una pared?"],
      resposta: [
        "A forma mais eficiente na construção a seco é a parede de drywall com lã isolante no miolo, banda acústica nos perfis e, quando preciso, placa dupla em cada face.",
        "La forma más eficiente en construcción en seco es la pared de drywall con lana aislante en el interior, banda acústica en los perfiles y, cuando hace falta, placa doble en cada cara.",
      ],
    },
  ],
  "/acustica/la-de-vidro": [
    {
      pergunta: ["Para que serve a lã de vidro?", "¿Para qué sirve la lana de vidrio?"],
      resposta: [
        "A lã de vidro é um isolante térmico e acústico usado dentro de paredes de drywall, sobre forros e em coberturas, reduzindo a passagem de ruído e de calor.",
        "La lana de vidrio es un aislante térmico y acústico usado dentro de paredes de drywall, sobre cielorrasos y en cubiertas, reduciendo el paso de ruido y de calor.",
      ],
    },
    {
      pergunta: ["Lã de vidro pega fogo?", "¿La lana de vidrio se prende fuego?"],
      resposta: [
        "A lã de vidro é feita de fibras minerais e não é combustível. Confira sempre a ficha técnica do produto para a classificação de reação ao fogo.",
        "La lana de vidrio está hecha de fibras minerales y no es combustible. Revisa siempre la ficha técnica del producto para la clasificación de reacción al fuego.",
      ],
    },
    {
      pergunta: ["Lã de vidro ou lã de rocha?", "¿Lana de vidrio o lana de roca?"],
      resposta: [
        "A lã de vidro é mais leve e prática para paredes e forros. A lã de rocha é mais densa e indicada quando há exigência maior de desempenho ou de resistência a altas temperaturas.",
        "La lana de vidrio es más liviana y práctica para paredes y cielorrasos. La lana de roca es más densa e indicada cuando hay mayor exigencia de desempeño o de resistencia a altas temperaturas.",
      ],
    },
  ],
  "/acustica/la-de-rocha": [
    {
      pergunta: ["Para que serve a lã de rocha?", "¿Para qué sirve la lana de roca?"],
      resposta: [
        "A lã de rocha é um isolante térmico e acústico de alta densidade, usado em paredes de drywall e steel frame, forros e projetos que pedem alto desempenho.",
        "La lana de roca es un aislante térmico y acústico de alta densidad, usado en paredes de drywall y steel frame, cielorrasos y proyectos que piden alto desempeño.",
      ],
    },
    {
      pergunta: ["Lã de rocha é inflamável?", "¿La lana de roca es inflamable?"],
      resposta: [
        "Não. A lã de rocha é feita de rocha vulcânica e é incombustível, por isso é muito usada onde há exigência de proteção contra incêndio.",
        "No. La lana de roca está hecha de roca volcánica y es incombustible, por eso se usa mucho donde hay exigencia de protección contra incendios.",
      ],
    },
    {
      pergunta: ["Lã de rocha ou lã de vidro?", "¿Lana de roca o lana de vidrio?"],
      resposta: [
        "As duas isolam bem. A lã de rocha é mais densa e resiste a temperaturas mais altas; a lã de vidro é mais leve e fácil de manusear. A escolha depende do desempenho exigido no projeto.",
        "Las dos aíslan bien. La lana de roca es más densa y resiste temperaturas más altas; la lana de vidrio es más liviana y fácil de manipular. La elección depende del desempeño exigido en el proyecto.",
      ],
    },
  ],
  "/acustica/la-de-pet": [
    {
      pergunta: ["O que é lã de PET?", "¿Qué es la lana de PET?"],
      resposta: [
        "É um isolante térmico e acústico feito de fibras de poliéster obtidas da reciclagem de garrafas PET. É usada dentro de paredes de drywall, forros e steel frame.",
        "Es un aislante térmico y acústico hecho de fibras de poliéster obtenidas del reciclaje de botellas PET. Se usa dentro de paredes de drywall, cielorrasos y steel frame.",
      ],
    },
    {
      pergunta: ["Lã de PET coça?", "¿La lana de PET pica?"],
      resposta: [
        "A lã de PET não tem fibras minerais, por isso é mais confortável de manusear na instalação do que as lãs minerais.",
        "La lana de PET no tiene fibras minerales, por eso es más cómoda de manipular en la instalación que las lanas minerales.",
      ],
    },
    {
      pergunta: ["Lã de PET serve para isolamento acústico?", "¿La lana de PET sirve para aislamiento acústico?"],
      resposta: [
        "Sim. No miolo de paredes de drywall e sobre forros, ela reduz a passagem de ruído entre ambientes, além de ajudar no conforto térmico.",
        "Sí. En el interior de paredes de drywall y sobre cielorrasos, reduce el paso de ruido entre ambientes, además de ayudar al confort térmico.",
      ],
    },
  ],
  "/forros-acusticos": [
    {
      pergunta: ["O que é forro acústico?", "¿Qué es un cielorraso acústico?"],
      resposta: [
        "É um forro que absorve parte do som do ambiente, reduzindo eco e reverberação. Os mais usados são o forro mineral, o forro de lã de vidro e o forro de drywall acústico.",
        "Es un cielorraso que absorbe parte del sonido del ambiente, reduciendo eco y reverberación. Los más usados son el cielorraso mineral, el de lana de vidrio y el de drywall acústico.",
      ],
    },
    {
      pergunta: ["Quais são os tipos de forro?", "¿Cuáles son los tipos de cielorraso?"],
      resposta: [
        "Na construção a seco, os principais são o forro de drywall (contínuo), os forros modulares removíveis (mineral, lã de vidro, PVC e isopor) e os forros acústicos para escritórios e áreas comerciais.",
        "En construcción en seco, los principales son el cielorraso de drywall (continuo), los cielorrasos modulares desmontables (mineral, lana de vidrio, PVC y EPS) y los cielorrasos acústicos para oficinas y áreas comerciales.",
      ],
    },
    {
      pergunta: ["Onde usar forro acústico?", "¿Dónde usar cielorraso acústico?"],
      resposta: [
        "Em escritórios, salas de reunião, escolas, restaurantes, lojas e salas de casa onde o eco atrapalha a conversa. Ele melhora a inteligibilidade da fala e o conforto do ambiente.",
        "En oficinas, salas de reunión, escuelas, restaurantes, tiendas y salas de casa donde el eco molesta la conversación. Mejora la inteligibilidad del habla y el confort del ambiente.",
      ],
    },
  ],
  "/forros-acusticos/mineral": [
    {
      pergunta: ["O que é forro mineral?", "¿Qué es el cielorraso mineral?"],
      resposta: [
        "É um forro modular de placas de fibra mineral apoiadas em perfis T. Absorve som, é removível e facilita o acesso às instalações acima do forro.",
        "Es un cielorraso modular de placas de fibra mineral apoyadas en perfiles T. Absorbe sonido, es desmontable y facilita el acceso a las instalaciones sobre el cielorraso.",
      ],
    },
    {
      pergunta: ["Qual o tamanho da placa de forro mineral?", "¿Cuál es el tamaño de la placa de cielorraso mineral?"],
      resposta: [
        "Os formatos mais comuns são 625 x 625 mm e 1250 x 625 mm. O formato define a modulação dos perfis T (travessas e principais).",
        "Los formatos más comunes son 625 x 625 mm y 1250 x 625 mm. El formato define la modulación de los perfiles T (travesaños y principales).",
      ],
    },
    {
      pergunta: ["Como é instalado o forro mineral?", "¿Cómo se instala el cielorraso mineral?"],
      resposta: [
        "Os perfis T são pendurados na laje por tirantes e presilhas, formando uma grelha. As placas minerais são apoiadas nessa grelha e podem ser retiradas a qualquer momento.",
        "Los perfiles T se cuelgan de la losa con tensores y presillas, formando una grilla. Las placas minerales se apoyan en esa grilla y pueden retirarse en cualquier momento.",
      ],
    },
  ],
  "/forros-acusticos/drywall": [
    {
      pergunta: ["Forro de drywall ou forro de gesso?", "¿Cielorraso de drywall o de yeso?"],
      resposta: [
        "O forro de drywall usa placas de gesso acartonado em estrutura metálica: é mais leve, mais rápido de instalar e trinca menos que o forro de gesso tradicional, além de aceitar lã isolante.",
        "El cielorraso de drywall usa placas de yeso laminado en estructura metálica: es más liviano, más rápido de instalar y se fisura menos que el de yeso tradicional, además de aceptar lana aislante.",
      ],
    },
    {
      pergunta: ["Dá para fazer rebaixamento de teto e sanca com drywall?", "¿Se puede bajar el techo y hacer gargantas con drywall?"],
      resposta: [
        "Sim. O drywall é muito usado em rebaixamento de teto, sancas abertas, fechadas ou invertidas e em forros com iluminação embutida.",
        "Sí. El drywall se usa mucho para bajar techos, hacer gargantas abiertas, cerradas o invertidas y cielorrasos con iluminación empotrada.",
      ],
    },
    {
      pergunta: ["Forro de drywall pode ser acústico?", "¿El cielorraso de drywall puede ser acústico?"],
      resposta: [
        "Pode. Com lã de vidro, lã de rocha ou lã de PET sobre as placas, o forro de drywall reduz a passagem de som entre pavimentos e melhora o conforto térmico.",
        "Sí. Con lana de vidrio, lana de roca o lana de PET sobre las placas, el cielorraso de drywall reduce el paso de sonido entre pisos y mejora el confort térmico.",
      ],
    },
  ],
  "/forros-acusticos/la-de-vidro": [
    {
      pergunta: ["Para que serve o forro de lã de vidro?", "¿Para qué sirve el cielorraso de lana de vidrio?"],
      resposta: [
        "É um forro modular que absorve som e ajuda no isolamento térmico. É leve, removível e muito usado em escritórios, lojas, escolas e galpões.",
        "Es un cielorraso modular que absorbe sonido y ayuda al aislamiento térmico. Es liviano, desmontable y muy usado en oficinas, tiendas, escuelas y galpones.",
      ],
    },
    {
      pergunta: ["Forro de lã de vidro ou forro mineral?", "¿Cielorraso de lana de vidrio o mineral?"],
      resposta: [
        "Os dois são modulares e acústicos. O forro de lã de vidro costuma ser mais leve e com alta absorção sonora; o forro mineral tem superfície mais rígida e grande variedade de acabamentos.",
        "Los dos son modulares y acústicos. El de lana de vidrio suele ser más liviano y con alta absorción sonora; el mineral tiene una superficie más rígida y gran variedad de acabados.",
      ],
    },
    {
      pergunta: ["Forro de lã de vidro é termoacústico?", "¿El cielorraso de lana de vidrio es termoacústico?"],
      resposta: [
        "Sim. Além de reduzir o eco, a lã de vidro diminui a troca de calor com a cobertura, deixando o ambiente mais confortável.",
        "Sí. Además de reducir el eco, la lana de vidrio disminuye el intercambio de calor con la cubierta y deja el ambiente más confortable.",
      ],
    },
  ],
  "/forros-removiveis": [
    {
      pergunta: ["O que é forro removível?", "¿Qué es un cielorraso desmontable?"],
      resposta: [
        "É um forro modular de placas apoiadas em perfis, que podem ser retiradas sem quebrar nada. Facilita a manutenção de instalações elétricas, hidráulicas e de ar-condicionado.",
        "Es un cielorraso modular de placas apoyadas en perfiles, que se pueden retirar sin romper nada. Facilita el mantenimiento de instalaciones eléctricas, sanitarias y de aire acondicionado.",
      ],
    },
    {
      pergunta: ["Forro de PVC ou de isopor?", "¿Cielorraso de PVC o de EPS?"],
      resposta: [
        "O forro de PVC resiste à umidade e é fácil de limpar, bom para cozinhas, banheiros e áreas de serviço. O forro de isopor (EPS) é leve e ajuda no isolamento térmico.",
        "El cielorraso de PVC resiste la humedad y es fácil de limpiar, bueno para cocinas, baños y lavaderos. El de EPS es liviano y ayuda al aislamiento térmico.",
      ],
    },
    {
      pergunta: ["Qual forro é mais fácil de instalar?", "¿Qué cielorraso es más fácil de instalar?"],
      resposta: [
        "Os forros removíveis são os mais simples: a estrutura de perfis é montada e as placas são apenas apoiadas, sem massa nem acabamento de juntas.",
        "Los cielorrasos desmontables son los más simples: se arma la estructura de perfiles y las placas solo se apoyan, sin masilla ni acabado de juntas.",
      ],
    },
  ],
  "/forros-removiveis/pvc": [
    {
      pergunta: ["Onde usar forro de PVC?", "¿Dónde usar cielorraso de PVC?"],
      resposta: [
        "Em cozinhas, banheiros, áreas de serviço, garagens e comércios, porque o PVC resiste à umidade, não mofa com facilidade e é fácil de limpar.",
        "En cocinas, baños, lavaderos, garajes y comercios, porque el PVC resiste la humedad, no se enmohece con facilidad y es fácil de limpiar.",
      ],
    },
    {
      pergunta: ["Existe forro de PVC que imita gesso?", "¿Existe cielorraso de PVC que imita yeso?"],
      resposta: [
        "Sim. Há placas de gesso com película de PVC, que têm aparência de gesso e a facilidade de limpeza do PVC.",
        "Sí. Hay placas de yeso con película de PVC, que tienen aspecto de yeso y la facilidad de limpieza del PVC.",
      ],
    },
    {
      pergunta: ["Como limpar forro de PVC?", "¿Cómo limpiar el cielorraso de PVC?"],
      resposta: [
        "Use pano úmido com água e detergente neutro. Evite produtos abrasivos e solventes, que podem manchar a superfície.",
        "Usa un paño húmedo con agua y detergente neutro. Evita productos abrasivos y solventes, que pueden manchar la superficie.",
      ],
    },
  ],
  "/steel-conecta": [
    {
      pergunta: ["O que é a Steel Conecta?", "¿Qué es Steel Conecta?"],
      resposta: [
        "É a rede do Grupo Fast que conecta clientes a profissionais franqueados com formação técnica para executar obras e reformas em construção a seco: Steel Frame, Drywall e fachadas.",
        "Es la red del Grupo Fast que conecta a los clientes con profesionales franquiciados con formación técnica para ejecutar obras y reformas en construcción en seco: Steel Frame, Drywall y fachadas.",
      ],
    },
    {
      pergunta: ["Os profissionais da Steel Conecta são treinados?", "¿Los profesionales de Steel Conecta están capacitados?"],
      resposta: [
        "Sim. Todos passam pela formação do Grupo Fast: mais de 24 módulos na Fast Academy, imersão presencial com montagem real de estruturas, acompanhamento nas primeiras obras e certificação como Steel Conecta Profissional, com reciclagem técnica anual.",
        "Sí. Todos pasan por la formación del Grupo Fast: más de 24 módulos en Fast Academy, inmersión presencial con montaje real de estructuras, acompañamiento en las primeras obras y certificación como Steel Conecta Profesional, con actualización técnica anual.",
      ],
    },
    {
      pergunta: ["Que serviços a Steel Conecta faz?", "¿Qué servicios hace Steel Conecta?"],
      resposta: [
        "Obras novas e ampliações em Steel Frame, reformas, paredes e divisórias em Drywall, fachadas, consultoria técnica (vistoria e análise de projeto), manutenção de estruturas em Steel Frame e retrofit de edificações.",
        "Obras nuevas y ampliaciones en Steel Frame, reformas, paredes y divisorias en Drywall, fachadas, consultoría técnica (inspección y análisis de proyecto), mantenimiento de estructuras en Steel Frame y retrofit de edificaciones.",
      ],
    },
    {
      pergunta: ["Como contratar um profissional Steel Conecta?", "¿Cómo contratar a un profesional Steel Conecta?"],
      resposta: [
        "Use o botão Falar sobre minha obra e conte sobre o seu projeto. A equipe Fast entra em contato para entender a obra e conectar você a um profissional da rede.",
        "Usa el botón Hablar sobre mi obra y cuéntanos sobre tu proyecto. El equipo Fast se pone en contacto para entender la obra y conectarte con un profesional de la red.",
      ],
    },
  ],
  "/fast-sistemas-construtivos": [
    {
      pergunta: ["O que a Fast Sistemas Construtivos vende?", "¿Qué vende Fast Sistemas Construtivos?"],
      resposta: [
        "Materiais para construção a seco: Drywall, Steel Frame, isolamento acústico e térmico, forros acústicos e removíveis, além de acabamentos como pisos vinílicos, esquadrias de PVC e produtos Quartzolit.",
        "Materiales para construcción en seco: Drywall, Steel Frame, aislamiento acústico y térmico, cielorrasos acústicos y desmontables, además de acabados como pisos vinílicos, aberturas de PVC y productos Quartzolit.",
      ],
    },
    {
      pergunta: ["Onde ficam as lojas Fast?", "¿Dónde están las tiendas Fast?"],
      resposta: [
        "São mais de 45 unidades em 16 estados. Na página Nossas Lojas você encontra endereço, horário e contato de cada uma.",
        "Son más de 45 unidades en 16 estados de Brasil. En la página Nuestras Tiendas encontrarás dirección, horario y contacto de cada una.",
      ],
    },
    {
      pergunta: ["Posso comprar pela internet?", "¿Puedo comprar por internet?"],
      resposta: [
        "Sim. A loja online da Fast reúne o catálogo para você comprar sem ir até uma loja.",
        "Sí. La tienda en línea de Fast reúne el catálogo para que compres sin ir a una tienda.",
      ],
    },
    {
      pergunta: ["A Fast vende no atacado?", "¿Fast vende al por mayor?"],
      resposta: [
        "Sim. O Fast Atacado atende compras em grande volume, com condições especiais para construtoras e revendas.",
        "Sí. Fast Mayorista atiende compras en gran volumen, con condiciones especiales para constructoras y revendedores.",
      ],
    },
    {
      pergunta: ["Como saber quanto material comprar?", "¿Cómo saber cuánto material comprar?"],
      resposta: [
        "Use a Calculadora Fast: ela estima a quantidade de material de drywall, steel frame, forros e acústica para a sua obra.",
        "Usa la Calculadora Fast: estima la cantidad de material de drywall, steel frame, cielorrasos y acústica para tu obra.",
      ],
    },
  ],
  "/max-steel": [
    {
      pergunta: ["O que a Max Steel fabrica?", "¿Qué fabrica Max Steel?"],
      resposta: [
        "Perfis de aço para os sistemas Drywall e Steel Frame. É a indústria de aço leve do Grupo Fast e a primeira fábrica de perfis para Steel Frame e Drywall do Rio de Janeiro.",
        "Perfiles de acero para los sistemas Drywall y Steel Frame. Es la industria de acero liviano del Grupo Fast y la primera fábrica de perfiles para Steel Frame y Drywall de Río de Janeiro.",
      ],
    },
    {
      pergunta: ["Onde fica a fábrica da Max Steel?", "¿Dónde está la fábrica de Max Steel?"],
      resposta: ["Em Japeri, no estado do Rio de Janeiro.", "En Japeri, en el estado de Río de Janeiro, Brasil."],
    },
    {
      pergunta: ["Que aço a Max Steel usa?", "¿Qué acero usa Max Steel?"],
      resposta: [
        "Aço 100% nacional, fornecido pela CSN e pela ArcelorMittal. Cada lote chega com o certificado da usina e o ensaio técnico.",
        "Acero 100% brasileño, suministrado por CSN y ArcelorMittal. Cada lote llega con el certificado de la acería y el ensayo técnico.",
      ],
    },
    {
      pergunta: ["A Max Steel faz cálculo estrutural?", "¿Max Steel hace cálculo estructural?"],
      resposta: [
        "Sim, para Steel Frame. Basta enviar o projeto de arquitetura pelo site da Max Steel.",
        "Sí, para Steel Frame. Basta enviar el proyecto de arquitectura a través del sitio de Max Steel.",
      ],
    },
    {
      pergunta: ["Onde comprar perfis para Drywall e Steel Frame?", "¿Dónde comprar perfiles para Drywall y Steel Frame?"],
      resposta: [
        "Peça um orçamento no site da Max Steel ou procure uma das lojas Fast, que vendem perfis para Drywall e Steel Frame.",
        "Pide un presupuesto en el sitio de Max Steel o busca una de las tiendas Fast, que venden perfiles para Drywall y Steel Frame.",
      ],
    },
  ],
  "/fast-homes-build": [
    {
      pergunta: ["Como funciona a compra de uma casa em Steel Frame?", "¿Cómo funciona la compra de una casa en Steel Frame?"],
      resposta: [
        "Você escolhe um modelo pronto do catálogo ou traz o seu projeto. Depois são alinhadas as necessidades, as condições de pagamento e os prazos, e a obra segue com acompanhamento especializado.",
        "Eliges un modelo listo del catálogo o traes tu proyecto. Luego se definen las necesidades, las condiciones de pago y los plazos, y la obra sigue con acompañamiento especializado.",
      ],
    },
    {
      pergunta: ["Quanto tempo leva para a casa ficar pronta?", "¿Cuánto tiempo tarda la casa en estar lista?"],
      resposta: [
        "O prazo médio é de até 150 dias, da fundação à finalização. Pode variar conforme o porte do projeto e as condições da obra.",
        "El plazo promedio es de hasta 150 días, desde la fundación hasta la terminación. Puede variar según el tamaño del proyecto y las condiciones de la obra.",
      ],
    },
    {
      pergunta: ["Já tenho um projeto. A Fast Homes consegue adaptar?", "Ya tengo un proyecto. ¿Fast Homes puede adaptarlo?"],
      resposta: [
        "Sim. A equipe técnica adapta o projeto para Steel Frame mantendo o conceito arquitetônico original.",
        "Sí. El equipo técnico adapta el proyecto a Steel Frame manteniendo el concepto arquitectónico original.",
      ],
    },
    {
      pergunta: ["Quais as vantagens de uma casa em Steel Frame?", "¿Cuáles son las ventajas de una casa en Steel Frame?"],
      resposta: [
        "Obra mais rápida, limpa e previsível, com menos desperdício, melhor eficiência térmica e padrão construtivo controlado.",
        "Obra más rápida, limpia y previsible, con menos desperdicio, mejor eficiencia térmica y un estándar constructivo controlado.",
      ],
    },
    {
      pergunta: ["O Grupo Fast faz obras corporativas?", "¿El Grupo Fast hace obras corporativas?"],
      resposta: [
        "Sim, pela Fast Obras, que fornece material completo ou material com mão de obra para obras comerciais e corporativas.",
        "Sí, a través de Fast Obras, que suministra material completo o material con mano de obra para obras comerciales y corporativas.",
      ],
    },
  ],
  "/forros-removiveis/isopor": [
    {
      pergunta: ["O que é forro de isopor (EPS)?", "¿Qué es el cielorraso de EPS?"],
      resposta: [
        "É um forro modular feito de placas de poliestireno expandido (EPS), apoiadas em perfis. É leve, barato de manter e ajuda no isolamento térmico.",
        "Es un cielorraso modular hecho de placas de poliestireno expandido (EPS), apoyadas en perfiles. Es liviano, de bajo mantenimiento y ayuda al aislamiento térmico.",
      ],
    },
    {
      pergunta: ["Isopor serve como isolamento acústico?", "¿El EPS sirve como aislamiento acústico?"],
      resposta: [
        "Pouco. O isopor isola bem o calor, mas tem baixa absorção sonora. Para acústica, prefira forros minerais, de lã de vidro ou lãs isolantes.",
        "Poco. El EPS aísla bien el calor, pero tiene baja absorción sonora. Para acústica, prefiere cielorrasos minerales, de lana de vidrio o lanas aislantes.",
      ],
    },
    {
      pergunta: ["Onde usar forro de isopor?", "¿Dónde usar cielorraso de EPS?"],
      resposta: [
        "Em comércios, escritórios, galpões e residências que precisam de um forro leve, removível e com conforto térmico.",
        "En comercios, oficinas, galpones y residencias que necesitan un cielorraso liviano, desmontable y con confort térmico.",
      ],
    },
  ],
};

/** Perguntas em português de cada rota (sem o /es). */
export const PERGUNTAS_FREQUENTES: Record<string, { pergunta: string; resposta: string }[]> =
  Object.fromEntries(
    Object.entries(DADOS).map(([rota, itens]) => [
      rota,
      itens.map((i) => ({ pergunta: i.pergunta[0], resposta: i.resposta[0] })),
    ]),
  );

/** Dicionário em espanhol: chave = frase exata em português. */
export const PERGUNTAS_ES: Dicionario = {
  "Perguntas frequentes": "Preguntas frecuentes",
  ...Object.fromEntries(
    Object.values(DADOS).flatMap((itens) => itens.flatMap((i) => [i.pergunta, i.resposta])),
  ),
};
