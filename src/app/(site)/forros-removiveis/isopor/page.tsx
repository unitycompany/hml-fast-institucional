"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { LightningIcon, PaintBrushIcon, WrenchIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "../../_components/Range";
import HeroDetailsSection from "../../_sections/details/HeroDetailsSection";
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
      companyTitle='Fast Sistemas: Referência em Construção Leve.'
      companyDescription='Oferecemos forros de EPS (isopor) com excelente acabamento e isolamento térmico.'
      colorCompany='#D21217'
      titleBefore='Leve, Versátil'
      titleImage='/textures/forro-de-isopor.webp'
      titleAfter='e Pronto pra Qualquer Ambiente'
      description="Instala fácil, personaliza como quiser e ainda resiste ao fogo com desempenho térmico e acústico real em qualquer ambiente."
      productImage="/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-1.webp"
      graficTitle="Resistência ao Fogo"
      graficDescription="Autoextinguível"
      graficPercentage={100}
      advantages={[
        {
          number: 75,
          title: 'Mais Econômico',
          description: 'Até 75% mais barato que outros forros, sem abrir mão de isolamento e versatilidade.'
        },
        {
          number: 75,
          title: 'Mais Leve',
          description: '98% da composição é ar, levíssimo por natureza e dispensa subestrutura na instalação.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-removiveis/isopor" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Forros de Isopor"
      imageProductFixed="/products/placa-de-isopor.webp"
      badgeProductFixed="Fechamento modulado"
      titleProductFixed="Placas de Forro EPS"
      descriptionProductFixed="Placas de poliestireno expandido com acabamento decorativo para forros."
      colorCompany="#D21217"
      carouselItems={[
        {
          id: 3,
          productId: 'perfil-principal-t-clicado-pvc',
          imageProduct: '/products/perfil-t-principal.webp',
          nameProduct: "Perfil Principal T Clicado",
          textBadge: 'Estrutura primária',
          descriptionProduct: 'Perfis de aço galvanizado que cruzam o ambiente e suportam o peso do sistema.'
        },
        {
          id: 1,
          productId: 'perfil-travessa-t-clicado-pvc',
          imageProduct: '/products/perfil-t-travessa.webp',
          nameProduct: 'Perfil Travessa T Clicado',
          textBadge: 'Estrutura secundária',
          descriptionProduct: 'Perfis que se encaixam nos principais onde as placas serão apoiadas.'
        },
        {
          id: 4,
          productId: 'perfil-cantoneira-l-pvc',
          imageProduct: '/products/perfil-cantoneira-l.webp',
          nameProduct: 'Perfil Cantoneira em L',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/cantoneira-removivel-branca-3.00-m',
          textBadge: 'Acabamento Lateral',
          descriptionProduct: 'Perfil de acabamento para bordas e cantos do forro de PVC.'
        },
        {
          id: 2,
          productId: 'arame-galvanizado-pvc',
          imageProduct: '/products/arame.webp',
          nameProduct: 'Arame Galvanizado',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/arame-galvanizado-18-rolo-1-kg',
          textBadge: 'Sustentação',
          descriptionProduct: 'Sistema de suspensão que prende os perfis "T" no teto.'
        },
        {
          id: 6,
          productId: 'luminaria-modular-led-pvc',
          imageProduct: '/products/painel-led.webp',
          nameProduct: 'Luminária Modular (LED)',
          textBadge: 'Iluminação Integrada',
          descriptionProduct: 'Painel de LED embutido para integração com o forro de PVC.'
        },
        {
          id: 5,
          productId: 'presilha-pvc',
          imageProduct: '/products/presilha.webp',
          nameProduct: 'Presilha para Forro de PVC',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/presilha-de-placa-removivel',
          textBadge: 'Fixação',
          descriptionProduct: 'Peça utilizada para fixar os perfis no forro de PVC.'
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
          alt: 'Forro de isopor em sala'
        },
        {
          id: 2,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-2.webp',
          alt: 'Forro de isopor em quarto'
        },
        {
          id: 3,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-4.webp',
          alt: 'Detalhe de forro isopor decorado'
        },
        {
          id: 4,
          image: '/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-6.webp',
          alt: 'Forro isopor com molduras'
        },
      ]}
      title="Descubra as vantagens dos Forros de Isopor"
      benefits={[
        {
          id: 1,
          icon: LightningIcon,
          title: 'Instale Sem Complicação',
          description: 'Sem subestrutura, sem equipamento especial e sem entulho, qualquer profissional instala em pouco tempo e você entrega o ambiente no prazo.'
        },
        {
          id: 2,
          icon: PaintBrushIcon,
          title: 'Decida o Acabamento',
          description: 'Transforme o visual do ambiente do jeito que quiser sem precisar trocar o forro. Pinte, texturize ou personalize do seu jeito.'
        },
        {
          id: 3,
          icon: WrenchIcon,
          title: 'Manutenção Sem Dor de Cabeça',
          description: 'Painéis modulares que você remove e recoloca individualmente, acesso imediato ao entreforro para reparos elétricos e hidráulicos sem retrabalho.'
        },
        {
          id: 4,
          icon: ThermometerIcon,
          title: 'Entregue Conforto Real',
          description: 'Entregue um ambiente mais fresco e silencioso sem custo extra. A composição 98% ar bloqueia o calor e reduz os ruídos.'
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
      title="Forros de Isopor"
      description="Conheça projetos com forros de isopor executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-1.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-2.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-3.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-4.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-5.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-6.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        },
        {
          image: "/products/cenario-de-forro-de-isopor-da-fast-sistemas-construtivos-7.webp",
          type: "Forro de Isopor",
          href: "/forros-removiveis/isopor"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-removiveis/isopor" />
    </>
}
