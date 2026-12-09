"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { DropSlashIcon, BroomIcon, ShieldCheckIcon, ClockIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosPvcPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/novaforma.svg'
      companyTitle='Novaforma: Parceira Oficial Fast.'
      companyDescription='Trabalhamos com os melhores fabricantes de forros de PVC do mercado.'
      colorCompany='#002D63'
      titleBefore='O Forro que Não Mancha,'
      titleImage='/textures/forro-de-pvc.webp'
      titleAfter='Não Apodrece e Não Dá Trabalho.'
      description="Versátil e sem complicação: não absorve umidade, não cria mofo, resiste ao fogo e ainda é imune a insetos. Do residencial ao industrial."
      productImage="/others/forro-pvc-banner-fast-sistemas-construtivos.webp"
      graficTitle="Praticidade"
      graficDescription="Sem Pintura ou Tratamento"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'À Prova de Umidade',
          description: 'Termoplástico não poroso que bloqueia a umidade e impede a proliferação de fungos.'
        },
        {
          number: 100,
          title: 'Livre de Pragas',
          description: 'Sem celulose na composição, não há substrato para cupins e o	outras pragas se instalarem.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-removiveis/pvc" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Forros de PVC"
      imageProductFixed="/products/forro-de-pvc.webp"
      badgeProductFixed="Fechamento modulado"
      titleProductFixed="Réguas de Forro PVC"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/pvc-regua-200-x-7-mm-branca-3.50-m-07-m2"
      descriptionProductFixed="Réguas de PVC com encaixe macho-fêmea para instalação prática e acabamento perfeito."
      colorCompany="#002D63"
      colorContrastCompany="#ffffff"
      carouselItems={[
        {
          id: 1,
          productId: 'perfil-principal-t-clicado-pvc',
          imageProduct: '/products/perfil-t-principal.webp',
          nameProduct: "Perfil Principal T Clicado",
          textBadge: 'Estrutura primária',
          descriptionProduct: 'Perfis de aço galvanizado que cruzam o ambiente e suportam o peso do sistema.'
        },
        {
          id: 2,
          productId: 'perfil-travessa-t-clicado-pvc',
          imageProduct: '/products/perfil-t-travessa.webp',
          nameProduct: 'Perfil Travessa T Clicado',
          textBadge: 'Estrutura secundária',
          descriptionProduct: 'Perfis que se encaixam nos principais onde as placas serão apoiadas.'
        },
        {
          id: 3,
          productId: 'perfil-cantoneira-l-pvc',
          imageProduct: '/products/perfil-cantoneira-l.webp',
          nameProduct: 'Perfil Cantoneira em L',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/cantoneira-removivel-branca-3.00-m',
          textBadge: 'Acabamento Lateral',
          descriptionProduct: 'Perfil de acabamento para bordas e cantos do forro de PVC.'
        },
        {
          id: 4,
          productId: 'arame-galvanizado-pvc',
          imageProduct: '/products/arame.webp',
          nameProduct: 'Arame Galvanizado',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/arame-galvanizado-18-rolo-1-kg',
          textBadge: 'Sustentação',
          descriptionProduct: 'Sistema de suspensão que prende os perfis "T" no teto.'
        },
        {
          id: 5,
          productId: 'luminaria-modular-led-pvc',
          imageProduct: '/products/painel-led.webp',
          nameProduct: 'Luminária Modular (LED)',
          textBadge: 'Iluminação Integrada',
          descriptionProduct: 'Painel de LED embutido para integração com o forro de PVC.'
        },
        {
          id: 6,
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
      imageProductFixed="/products/forro-de-pvc.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-1.webp',
          alt: 'Forro de PVC em banheiro'
        },
        {
          id: 2,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-2.webp',
          alt: 'Forro de PVC em cozinha'
        },
        {
          id: 3,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-3.webp',
          alt: 'Forro de PVC em área de serviço'
        },
        {
          id: 4,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-4.webp',
          alt: 'Forro de PVC em varanda'
        },
      ]}
      title="Descubra as vantagens dos Forros de PVC"
      benefits={[
        {
          id: 1,
          icon: DropSlashIcon,
          title: 'Imune à Água e ao Bolor',
          description: 'Material termoplástico que não absorve água: sem umidade penetrando, sem condição para mofo ou deterioração, mesmo em área molhada.'
        },
        {
          id: 2,
          icon: BroomIcon,
          title: 'Limpeza em Segundos',
          description: 'Superfície lisa que não deixa sujeira penetrar, gordura, poeira e fuligem saem com um pano úmido, sem produto e sem esforço.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Zero Pragas, Zero Problema',
          description: 'Sem fibra orgânica na composição, não tem nada que cupins e outras pragas possam atacar, o problema simplesmente não existe.'
        },
        {
          id: 4,
          icon: ClockIcon,
          title: 'Instala Rápido, Troca Fácil',
          description: 'Sistema macho-fêmea sem adesivo ou argamassa: painéis removíveis de forma independente sem comprometer a estrutura do conjunto.'
        },
      ]}
      colorCompany="#002D63"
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
      title="Forros de PVC"
      description="Conheça projetos com forros de PVC."
      items={[
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-1.webp",
          type: "Forro de PVC",
          href: "/forros-removiveis/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-2.webp",
          type: "Forro de PVC",
          href: "/forros-removiveis/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-3.webp",
          type: "Forro de PVC",
          href: "/forros-removiveis/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-4.webp",
          type: "Forro de PVC",
          href: "/forros-removiveis/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-5.webp",
          type: "Forro de PVC",
          href: "/forros-removiveis/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-6.webp",
          type: "Forro de PVC",
          href: "/forros-removiveis/pvc"
        },
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-removiveis/pvc" />
    </>
}
