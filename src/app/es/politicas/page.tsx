"use client";

import { PolicyArticle } from "@/app/(site)/politicas/_components/PolicyContent";

export default function PolicyPage() {
  return (
    <PolicyArticle className="legal-text">
      <h1>Políticas y Cumplimiento</h1>
      <p className="policy-lead">
        Seleccione una política en el menú lateral para visualizar su contenido. Esta área reúne documentos de
        cumplimiento, privacidad, cookies y seguridad.
      </p>
      <div className="policy-note">
        <strong>Consejo:</strong> si desea ejercer los derechos previstos en la LGPD (acceso, corrección, eliminación), abra la
        página <a href="/es/politicas/lgpd">Central de Privacidad</a>.
      </div>
    </PolicyArticle>
  );
}
