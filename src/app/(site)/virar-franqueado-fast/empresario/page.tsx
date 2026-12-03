"use client";

/* Franquia Fast — perfil "Já sou empresário" (textos da LP oficial /empresario). */

import PaginaPerfilFranquia, { type PerfilFranquia } from "../_components/PaginaPerfilFranquia";

const PERFIL: PerfilFranquia = {
  slug: "empresario",
  eyebrow: "Para quem já opera um negócio",
  titulo: "Obtenha um retorno rápido para o seu investimento a partir de 6 meses com as Franquias Fast",
  destaque: "a partir de 6 meses",
  lead: "Payback médio estimado em 15 meses, com casos específicos de retorno em 6 meses, conforme praça, gestão, volume de vendas e execução da operação.",
  ctaHero: "Quero ser um franqueado",
  investimentoTitulo: "R$ 300.000, aberto linha por linha",
  investimentoTexto: "Sem “a partir de” que esconde surpresa na reunião. Estas são as 4 parcelas que a própria Fast publica e o que cada uma compra.",
  totalTexto: "Você já sabe que o número que quebra franquia não é a taxa: é o capital de giro que ninguém provisionou. Por isso ele está na conta, com valor aberto — R$ 45.000 para sustentar a operação nos 4 primeiros meses, com equipe a partir de 3 pessoas. O que fica de fora é só o ponto comercial: aluguel, luvas, caução e reforma estrutural variam demais por cidade para entrar em um número único.",
  formTitulo: "Veja se sua cidade ainda está disponível",
  formTexto: "Preencha e um consultor de expansão retorna em até 1 dia útil com a disponibilidade de território e a apresentação completa com números abertos.",
  variante: "empresario",
  publico: "Empresário com operação ativa avaliando nova unidade de negócio",
};

export default function FranquiaEmpresarioPage() {
  return <PaginaPerfilFranquia perfil={PERFIL} />;
}
