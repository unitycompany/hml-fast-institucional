"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { LightningIcon, PaintBrushIcon, WrenchIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosIsoporPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Fast Sistemas: Referente en Construcción Liviana.'
      companyDescription='Ofrecemos cielorrasos de EPS (telgopor) con excelente terminación y aislamiento térmico.'
      colorCompany='#D21217'
      titleBefore='Liviano, versátil'
      titleImage='/textures/forro-de-isopor.webp'
      titleAfter='y listo para cualquier ambiente'
      description="Se instala fácil, se personaliza como quieras y además resiste al fuego, con desempeño térmico y acústico real en cualquier ambiente."
      productImage="/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-1.webp"
      graficTitle="Resistencia al fuego"
      graficDescription="Autoextinguible"
      graficPercentage={100}
      advantages={[
        {
          number: 75,
          title: 'Más económico',
          description: 'Hasta 75% más barato que otros cielorrasos, sin renunciar al aislamiento ni a la versatilidad.'
        },
        {
          number: 75,
          title: 'Más liviano',
          description: 'El 98% de su composición es aire: livianísimo por naturaleza y no requiere subestructura en la instalación.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-removiveis/isopor" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para cielorrasos de EPS"
      imageProductFixed="/products/placa-de-isopor.webp"
      badgeProductFixed="Cierre modulado"
      titleProductFixed="Placas de cielorraso EPS"
      descriptionProductFixed="Placas de poliestireno expandido con terminación decorativa para cielorrasos."
      colorCompany="#D21217"
      carouselItems={[
        {
          id: 3,
          productId: 'perfil-principal-t-clicado-pvc',
          imageProduct: '/products/perfil-t-principal.webp',
          nameProduct: "Perfil principal T de encastre",
          textBadge: 'Estructura primaria',
          descriptionProduct: 'Perfiles de acero galvanizado que cruzan el ambiente y soportan el peso del sistema.'
        },
        {
          id: 1,
          productId: 'perfil-travessa-t-clicado-pvc',
          imageProduct: '/products/perfil-t-travessa.webp',
          nameProduct: 'Perfil travesaño T de encastre',
          textBadge: 'Estructura secundaria',
          descriptionProduct: 'Perfiles que encajan en los principales, donde se apoyarán las placas.'
        },
        {
          id: 4,
          productId: 'perfil-cantoneira-l-pvc',
          imageProduct: '/products/perfil-cantoneira-l.webp',
          nameProduct: 'Perfil cantonera en L',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/cantoneira-removivel-branca-3.00-m',
          textBadge: 'Terminación lateral',
          descriptionProduct: 'Perfil de terminación para bordes y esquinas del cielorraso de PVC.'
        },
        {
          id: 2,
          productId: 'arame-galvanizado-pvc',
          imageProduct: '/products/arame.webp',
          nameProduct: 'Alambre galvanizado',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/arame-galvanizado-18-rolo-1-kg',
          textBadge: 'Sustentación',
          descriptionProduct: 'Sistema de suspensión que sujeta los perfiles "T" al techo.'
        },
        {
          id: 6,
          productId: 'luminaria-modular-led-pvc',
          imageProduct: '/products/painel-led.webp',
          nameProduct: 'Luminaria modular (LED)',
          textBadge: 'Iluminación integrada',
          descriptionProduct: 'Panel LED empotrado para integrar con el cielorraso de PVC.'
        },
        {
          id: 5,
          productId: 'presilha-pvc',
          imageProduct: '/products/presilha.webp',
          nameProduct: 'Presilla para cielorraso de PVC',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/presilha-de-placa-removivel',
          textBadge: 'Fijación',
          descriptionProduct: 'Pieza utilizada para fijar los perfiles en el cielorraso de PVC.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="ceilings" slot="after-products" />
    <LibraryHighlight topic="ceilings" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/placa-de-isopor.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-3.webp',
          alt: 'Cielorraso de EPS en sala'
        },
        {
          id: 2,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-2.webp',
          alt: 'Cielorraso de EPS en dormitorio'
        },
        {
          id: 3,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-4.webp',
          alt: 'Detalle de cielorraso de EPS decorado'
        },
        {
          id: 4,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-6.webp',
          alt: 'Cielorraso de EPS con molduras'
        },
      ]}
      title="Descubre las ventajas de los cielorrasos de EPS"
      benefits={[
        {
          id: 1,
          icon: LightningIcon,
          title: 'Instala sin complicaciones',
          description: 'Sin subestructura, sin equipo especial y sin escombros, cualquier profesional lo instala en poco tiempo y entregas el ambiente en plazo.'
        },
        {
          id: 2,
          icon: PaintBrushIcon,
          title: 'Decide la terminación',
          description: 'Transforma el aspecto del ambiente como quieras sin cambiar el cielorraso. Pinta, texturiza o personaliza a tu manera.'
        },
        {
          id: 3,
          icon: WrenchIcon,
          title: 'Mantenimiento sin dolores de cabeza',
          description: 'Paneles modulares que retiras y recolocas individualmente, con acceso inmediato al plenum para reparaciones eléctricas e hidráulicas sin retrabajo.'
        },
        {
          id: 4,
          icon: ThermometerIcon,
          title: 'Entrega confort real',
          description: 'Entrega un ambiente más fresco y silencioso sin costo extra. La composición de 98% aire bloquea el calor y reduce los ruidos.'
        },
      ]}
      colorCompany="#64748b"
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
    <LazySection minHeight="400px">
    <LazyCasesServicePage 
      gallery
      title="Cielorrasos de EPS"
      description="Conoce proyectos con cielorrasos de EPS ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-1.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-2.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-3.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-4.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-5.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-6.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-7.webp",
          type: "Cielorraso de EPS",
          href: "/es/cielorrasos-desmontables/eps"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-removiveis/isopor" />
    </>
}
