"use client";

import PaginaEmpresa from "../_components/empresa/PaginaEmpresa";
import { MAX_STEEL } from "./conteudo";
import { MAX_STEEL_ES } from "./es";

export default function Page() {
  return <PaginaEmpresa conteudo={MAX_STEEL} dicionario={MAX_STEEL_ES} />;
}
