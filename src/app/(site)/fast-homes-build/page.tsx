"use client";

import PaginaEmpresa from "../_components/empresa/PaginaEmpresa";
import { FAST_HOMES } from "./conteudo";
import { FAST_HOMES_ES } from "./es";

export default function Page() {
  return <PaginaEmpresa conteudo={FAST_HOMES} dicionario={FAST_HOMES_ES} />;
}
