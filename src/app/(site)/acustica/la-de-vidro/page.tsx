"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, FireIcon, ThermometerIcon, DropSlashIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function LaDeVidroPage() {
  return <>
    <HeroDetailsSection 
      companyImage = '/brands/isover.svg'
      companyTitle = 'Isover: Parceira Oficial Fast.'
      companyDescription = 'A Isover Saint Gobain é líder mundial em soluções de isolamento térmico e acústico.'
      colorCompany = '#ffce16'
      titleBefore = 'Ambientes Impecáveis:'
      titleImage = '/textures/la-de-vidro.webp'
      titleAfter = 'a Tecnologia que Blinda o seu Conforto'
      description= "Proteja sua casa com a barreira invisível que impede a entrada do calor e do barulho, entregando a paz e a temperatura ideal que sua obra exige."
      productImage="/others/la-de-vidro-banner-fast-sistemas-construtivos.webp"
      graficTitle="Blindagem Térmica"
      graficDescription="Proteção"
      graficPercentage={100}
      advantages={
        [
          {
            number: 99,
            title: 'Mais Absorção',
            description: 'Absorva até 99% da energia sonora indesejada, criando uma barreira de silêncio absoluta e profissional em qualquer ambiente.'
          },
          {
            number: 45,
            title: 'Mais Rentabilidade',
            description: 'Reduza o uso de ar-condicionado quase pela metade e recupere o investimento da obra direto na sua conta de luz.'
          }
        ]
      }
    />
    <SistemaExplicado rota="/acustica/la-de-vidro" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Lã de Vidro"
      imageProductFixed="/products/la-de-vidro.webp"
      badgeProductFixed="Produto principal"
      titleProductFixed="Lã de Vidro"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m"
      descriptionProductFixed="A lã de vidro é feito a partir de fibras de vidro entrelaçadas, oferecendo um desempenho termoacústico."
      colorCompany="#ffce16"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-osb-home-plus-mdi',
          imageProduct: '/products/placa-osb.webp',
          nameProduct: 'Placa OSB Home plus MDI',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/osb-home-plus-95-mm-lp-1.20-x-2.40-m',
          textBadge: 'Base estrutural',
          descriptionProduct: 'Placa de madeira orientada, ideal para revestimentos estruturais e pisos em construções a seco.'
        },
        {
          id: 2,
          productId: 'parafuso-aco-osb',
          imageProduct: '/products/parafuso-para-osb.webp',
          nameProduct: 'Parafuso de aço para OSB',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-masterboard-com-aba-55-x-76-mm-ponta-broca-com-asas',
          textBadge: 'Fixação',
          descriptionProduct: 'Parafuso especialmente desenvolvido para fixação de placas OSB em estruturas de madeira.'
        },
        {
          id: 3,
          productId: 'placa-gesso-drywall-ru',
          imageProduct: '/products/placa-ru.webp',
          nameProduct: 'Placa de Gesso Drywall RU',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-ru-13-1.80-m-placo',
          textBadge: 'Acabamento úmido',
          descriptionProduct: 'Placa de gesso resistente à umidade, ideal para áreas úmidas como banheiros e cozinhas em construções a seco.'
        },
        {
          id: 4,
          productId: 'placa-gesso-perfoma',
          imageProduct: '/products/placa-performa.webp',
          nameProduct: 'Placa de Gesso Perfoma',
          textBadge: 'Absorção acústica',
          descriptionProduct: 'Placa de gesso com perfurações para melhorar o desempenho acústico em ambientes internos.'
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
          alt: 'Imagem de um ambiente com isolamento acústico utilizando lã de vidro'
        },
        {
          id: 2,
          image: '/products/la-de-vidro-aplicacao-2.webp',
          alt: 'Imagem de um ambiente com isolamento acústico utilizando lã de vidro'
        },
        {
          id: 3,
          image: '/products/la-de-vidro-aplicacao-3.webp',
          alt: 'Imagem de um ambiente com isolamento acústico utilizando lã de vidro'
        },
        {
          id: 4,
          image: '/products/la-de-vidro-aplicacao-4.webp',
          alt: 'Imagem de um ambiente com isolamento acústico utilizando lã de vidro'
        },
      ]}
      title="Entenda as diversas vantagens de utilizar a Lã de Vidro"
      benefits={[
        {
          id: 1,
          icon: ThermometerIcon,
          title: 'Clima Perfeito o Ano Todo.',
          description: 'Chega de passar calor ou frio. Mantenha sua casa na temperatura ideal o ano todo e reduza drasticamente o uso do ar-condicionado.'
        },
        {
          id: 2,
          icon: SpeakerSimpleSlashIcon,
          title: 'Silêncio de Verdade',
          description: 'Bloqueie o barulho da rua e dos vizinhos. Garanta ambientes tranquilos e a privacidade total que sua família merece em cada cômodo.'
        },
        {
          id: 3,
          icon: FireIcon,
          title: 'Proteção Contra Incêndio.',
          description: 'Segurança não se negocia. Material que não queima nem espalha chamas, agindo como um escudo invisível para proteger sua família e seu patrimônio.'
        },
        {
          id: 4,
          icon: DropSlashIcon,
          title: 'Livre de Mofo e Umidade.',
          description: 'Acabe com manchas e mofo. Nossa tecnologia não absorve água, garantindo paredes sempre novas e um ambiente muito mais saudável por décadas.'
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
      title="Acústica com lã de vidro"
      description="Conheça alguns cases de sucesso onde a lã de vidro foi aplicada para melhorar o conforto acústico e térmico."
      items={[
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-1.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-2.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-3.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-4.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-5.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-6.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-7.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-8.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          }
        ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/acustica/la-de-vidro" />
    </>
}
