"use client";

/* Franquia Fast — perfil "Sou do setor" (textos da LP oficial /do-setor). */

import PaginaPerfilFranquia, { type PerfilFranquia } from "../_components/PaginaPerfilFranquia";

const PERFIL: PerfilFranquia = {
  slug: "do_setor",
  eyebrow: "Para quem já é do ramo",
  titulo: "Você já conhece o mercado. Agora pode transformar essa experiência em uma operação própria.",
  lead: "Com marca, suporte, fornecedores, modelo estruturado e treinamento de gestão e de produto incluso na taxa de franquia. Você também não precisa de mão de obra própria: a rede forma montadores e gesseiros parceiros na sua região.",
  ctaHero: "Quero meu próprio negócio",
  investimentoTitulo: "Quanto custa, sem enrolação",
  investimentoTexto: "São R$ 300.000, e abaixo está para onde vai cada real. Se você já comprou material de obra, vai reconhecer o estoque inicial: é metade do investimento, e vira mercadoria na sua prateleira.",
  totalTexto: "Repare que o capital de giro ESTÁ nesta conta: R$ 45.000 para segurar a operação nos 4 primeiros meses, com equipe a partir de 3 pessoas. É a parte que quem abre negócio pela primeira vez costuma esquecer de separar, e é a que mais quebra loja nova — por isso não fica escondida. O que corre por fora é só o ponto: aluguel, luvas, caução e reforma estrutural variam demais de cidade para cidade.",
  formTitulo: "Comece descobrindo se sua cidade está livre",
  formTexto: "Preencha e um consultor de expansão retorna em até 1 dia útil. Sem compromisso: a conversa serve para você entender os números antes de decidir qualquer coisa, e para saber se ainda há território na sua região.",
  variante: "do-setor",
  publico: "Profissional do setor de construção abrindo o primeiro negócio próprio",
};

export default function FranquiaDoSetorPage() {
  return <PaginaPerfilFranquia perfil={PERFIL} />;
}
