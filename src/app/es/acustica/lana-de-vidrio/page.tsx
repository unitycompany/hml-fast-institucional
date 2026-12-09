"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, FireIcon, ThermometerIcon, DropSlashIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "@/app/(site)/_components/Range";
import HeroDetailsSection from "@/app/(site)/_sections/details/HeroDetailsSection";
import {
  LazyProductDetailsSection,
  LazyBenefitsDetailsSection,
  LazyPartnershipsSection,
  LazyAboutSection,
  LazyCasesServicePage,
} from "@/components/ui/LazySections";
import LazySection from "@/components/ui/LazySection";

export default function LaDeVidroPage() {
  return <>
    <HeroDetailsSection 
      companyImage = '/brands/isover.svg'
      companyTitle = 'Isover: Socia Oficial de Fast.'
      companyDescription = 'Isover Saint Gobain es líder mundial en soluciones de aislamiento térmico y acústico.'
      colorCompany = '#ffce16'
      titleBefore = 'Ambientes impecables:'
      titleImage = '/textures/la-de-vidro.webp'
      titleAfter = 'la tecnología que blinda tu confort'
      description= "Protege tu casa con la barrera invisible que impide la entrada del calor y del ruido, y brinda la paz y la temperatura ideal que tu obra exige."
      productImage="/others/la-de-vidro-banner-fast-sistemas-construtivos.webp"
      graficTitle="Blindaje térmico"
      graficDescription="Protección"
      graficPercentage={100}
      advantages={
        [
          {
            number: 99,
            title: 'Más absorción',
            description: 'Absorbe hasta el 99% de la energía sonora no deseada y crea una barrera de silencio absoluta y profesional en cualquier ambiente.'
          },
          {
            number: 45,
            title: 'Más rentabilidad',
            description: 'Reduce el uso de aire acondicionado casi a la mitad y recupera la inversión de la obra directamente en tu factura de luz.'
          }
        ]
      }
    />
    <SistemaExplicado rota="/acustica/la-de-vidro" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para lana de vidrio"
      imageProductFixed="/products/la-de-vidro.webp"
      badgeProductFixed="Producto principal"
      titleProductFixed="Lana de vidrio"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m"
      descriptionProductFixed="La lana de vidrio está hecha de fibras de vidrio entrelazadas, que ofrecen un desempeño termoacústico."
      colorCompany="#ffce16"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-osb-home-plus-mdi',
          imageProduct: '/products/placa-osb.webp',
          nameProduct: 'Placa OSB Home plus MDI',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/osb-home-plus-95-mm-lp-1.20-x-2.40-m',
          textBadge: 'Base estructural',
          descriptionProduct: 'Placa de madera orientada, ideal para revestimientos estructurales y pisos en construcciones en seco.'
        },
        {
          id: 2,
          productId: 'parafuso-aco-osb',
          imageProduct: '/products/parafuso-para-osb.webp',
          nameProduct: 'Tornillo de acero para OSB',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-masterboard-com-aba-55-x-76-mm-ponta-broca-com-asas',
          textBadge: 'Fijación',
          descriptionProduct: 'Tornillo especialmente desarrollado para fijar placas OSB en estructuras de madera.'
        },
        {
          id: 3,
          productId: 'placa-gesso-drywall-ru',
          imageProduct: '/products/placa-ru.webp',
          nameProduct: 'Placa de yeso Drywall RU',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-ru-13-1.80-m-placo',
          textBadge: 'Terminación húmeda',
          descriptionProduct: 'Placa de yeso resistente a la humedad, ideal para áreas húmedas como baños y cocinas en construcciones en seco.'
        },
        {
          id: 4,
          productId: 'placa-gesso-perfoma',
          imageProduct: '/products/placa-performa.webp',
          nameProduct: 'Placa de yeso Performa',
          textBadge: 'Absorción acústica',
          descriptionProduct: 'Placa de yeso con perforaciones para mejorar el desempeño acústico en ambientes interiores.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/la-de-vidro.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/la-de-vidro-aplicacao-1.webp',
          alt: 'Imagen de un ambiente con aislamiento acústico que utiliza lana de vidrio'
        },
        {
          id: 2,
          image: '/products/la-de-vidro-aplicacao-2.webp',
          alt: 'Imagen de un ambiente con aislamiento acústico que utiliza lana de vidrio'
        },
        {
          id: 3,
          image: '/products/la-de-vidro-aplicacao-3.webp',
          alt: 'Imagen de un ambiente con aislamiento acústico que utiliza lana de vidrio'
        },
        {
          id: 4,
          image: '/products/la-de-vidro-aplicacao-4.webp',
          alt: 'Imagen de un ambiente con aislamiento acústico que utiliza lana de vidrio'
        },
      ]}
      title="Entiende las diversas ventajas de utilizar lana de vidrio"
      benefits={[
        {
          id: 1,
          icon: ThermometerIcon,
          title: 'Clima perfecto todo el año.',
          description: 'Basta de pasar calor o frío. Mantén tu casa a la temperatura ideal todo el año y reduce drásticamente el uso del aire acondicionado.'
        },
        {
          id: 2,
          icon: SpeakerSimpleSlashIcon,
          title: 'Silencio de verdad',
          description: 'Bloquea el ruido de la calle y de los vecinos. Garantiza ambientes tranquilos y la privacidad total que tu familia merece en cada habitación.'
        },
        {
          id: 3,
          icon: FireIcon,
          title: 'Protección contra incendios.',
          description: 'La seguridad no se negocia. Material que no se quema ni propaga llamas, y actúa como un escudo invisible para proteger a tu familia y tu patrimonio.'
        },
        {
          id: 4,
          icon: DropSlashIcon,
          title: 'Libre de moho y humedad.',
          description: 'Termina con las manchas y el moho. Nuestra tecnología no absorbe agua, lo que garantiza paredes siempre nuevas y un ambiente mucho más saludable por décadas.'
        },
      ]}
      colorCompany="#ffce16"
    />
    </LazySection>
    <Range />
    <LazySection minHeight="300px">
      <LazyPartnershipsSection />
    </LazySection>
    <div style={{marginBottom: '-38px'}}></div>
    <LazySection minHeight="400px">
      <LazyAboutSection />
    </LazySection>
    {/* <div style={{marginBottom: '24px'}}></div> */}
    <LazySection minHeight="400px">
    <LazyCasesServicePage 
      gallery
      title="Acústica con lana de vidrio"
      description="Conoce algunos casos de éxito donde se aplicó lana de vidrio para mejorar el confort acústico y térmico."
      items={[
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-1.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-2.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-3.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-4.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-5.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-6.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-7.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-8.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          }
        ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/acustica/la-de-vidro" />
    </>
}
