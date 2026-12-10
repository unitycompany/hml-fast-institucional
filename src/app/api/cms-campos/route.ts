/* Lista de campos editáveis que o CMS FAST lê ao clicar em "Atualizar campos do site".
   Gerada na publicação como arquivo estático em /api/cms-campos. */
import { CAMPOS } from "@/content/editavel";

export const dynamic = "force-static";

export function GET() {
  return Response.json(CAMPOS);
}
