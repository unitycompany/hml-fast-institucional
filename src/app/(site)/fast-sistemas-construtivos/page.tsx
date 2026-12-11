"use client";

import PaginaEmpresa from "../_components/empresa/PaginaEmpresa";
import { FAST_SISTEMAS } from "./conteudo";
import { FAST_SISTEMAS_ES } from "./es";

export default function Page() {
  return <PaginaEmpresa conteudo={FAST_SISTEMAS} dicionario={FAST_SISTEMAS_ES} />;
}
