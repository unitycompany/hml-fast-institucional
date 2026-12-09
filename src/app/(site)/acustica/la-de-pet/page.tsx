"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, RecycleIcon, LeafIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function LaDePetPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecofiber-icon.webp'
      companyTitle='EcoFiber: Fornecedor Oficial Fast.'
      companyDescription='Trabalhamos com os melhores fabricantes de soluções acústicas sustentáveis.'
      colorCompany='#76B82A'
      titleBefore='Eficiência Sustentável:'
      titleImage='/textures/la-de-pet.webp'
      titleAfter='O Futuro do Isolamento em Alta Performance.'
      description="Saia do comum com a lã que não pinica nem agride sua saúde. Praticidade máxima e 100% de consciência ambiental para o seu projeto."
      productImage="/others/parede-de-la-de-pet-fast-sistemas-construtivos.webp"
      graficTitle="Obra Inteligente"
      graficDescription="Reciclável"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'Mais Sustentabilidade',
          description: 'Transforme garrafas PET em tecnologia de elite. Um isolamento 100% reciclado que valoriza sua obra com consciência e inovação real.'
        },
        {
          number: 70,
          title: 'Mais Silêncio',
          description: 'Bloqueie ruídos com inteligência. A fibra tecnológica garante 70% de absorção sonora para um ambiente mais calmo e produtivo.'
        }
      ]}
    />
    <SistemaExplicado rota="/acustica/la-de-pet" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Lã de PET"
      imageProductFixed="/products/la-de-pet.webp"
      badgeProductFixed="Produto sustentável"
      titleProductFixed="Lã de PET"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/la-de-pet-m48-120-x-250-m-060-c2-30-m"
      descriptionProductFixed="Isolante acústico ecológico fabricado com fibras de PET reciclado."
      colorCompany="#76B82A"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-performa-pet',
          imageProduct: '/products/placa-performa.webp',
          nameProduct: 'Placa Performa',
          textBadge: 'Acabamento',
          descriptionProduct: 'Placa perfurada para acabamento de sistemas com lã de PET.'
        },
        {
          id: 2,
          productId: 'montante-drywall-pet',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico para estruturação de paredes com lã de PET.'
        },
        {
          id: 3,
          productId: 'placa-standard-pet',
          imageProduct: '/products/placa-de-drywall.webp',
          nameProduct: 'Placa Standard',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-st-13-0.60-m-x-2.00-m-placo',
          textBadge: 'Fechamento',
          descriptionProduct: 'Placa de gesso para fechamento do sistema acústico.'
        },
        {
          id: 4,
          productId: 'massa-de-drywall-pet',
          imageProduct: '/products/massa-de-drywall.webp',
          nameProduct: 'Massa de Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
          textBadge: 'Acabamento',
          descriptionProduct: 'Massa para acabamento de sistemas com lã de PET.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/la-de-pet.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-1.webp',
          alt: 'Lã de PET em parede acústica'
        },
        {
          id: 2,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-2.webp',
          alt: 'Painel de PET decorativo'
        },
        {
          id: 3,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-3.webp',
          alt: 'Instalação de lã de PET'
        },
        {
          id: 4,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-4.webp',
          alt: 'Ambiente com tratamento em lã de PET'
        },
      ]}
      title="Descubra as vantagens da Lã de PET"
      benefits={[
        {
          id: 1,
          icon: RecycleIcon,
          title: 'Investimento Sustentável.',
          description: 'Blinde seu projeto com inovação. Transforme garrafas PET na mais alta tecnologia, que valoriza seu patrimônio e respeita o planeta de verdade.'
        },
        {
          id: 2,
          icon: SpeakerSimpleSlashIcon,
          title: 'Sossego Absoluto.',
          description: 'O barulho da rua não entra aqui. A fibra tecnológica absorve ruídos com inteligência e entrega a tranquilidade que sua casa merece.'
        },
        {
          id: 3,
          icon: LeafIcon,
          title: 'Manuseio Limpo.',
          description: 'Instalação rápida e sem sofrimento. O material que não pinica é leve e prático de aplicar, garantindo agilidade no canteiro e uma obra sem sujeira.'
        },
        {
          id: 4,
          icon: ThermometerIcon,
          title: 'Clima Inteligente',
          description: 'Domine a temperatura sem queimar dinheiro. A blindagem térmica de alta performance mantém a casa fresca e garante economia real na conta de luz.'
        },
      ]}
      colorCompany="#76B82A"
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
      title="Acústica com Lã de PET"
      description="Conheça projetos sustentáveis com lã de PET executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-1.webp",
          type: "Lã de PET",
          href: "/acustica/la-de-pet"
        },
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-2.webp",
          type: "Lã de PET",
          href: "/acustica/la-de-pet"
        },
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-3.webp",
          type: "Lã de PET",
          href: "/acustica/la-de-pet"
        },
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-4.webp",
          type: "Lã de PET",
          href: "/acustica/la-de-pet"
        },
        {
          image: "/others/parede-de-la-de-pet-fast-sistemas-construtivos.webp",
          type: "Lã de PET",
          href: "/acustica/la-de-pet"
        },
        {
          image: "/others/parede-de-la-de-pet-fast-sistemas-construtivos-2.webp",
          type: "Lã de PET",
          href: "/acustica/la-de-pet"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/acustica/la-de-pet" />
    </>
}
