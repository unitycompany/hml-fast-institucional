"use client";

import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { OBRIGADO_ES } from "./es";

export default function ObrigadoPage() {
  const { t } = useIdioma(OBRIGADO_ES);
  return (
    <Wrapper>
      <Card>
        <Eyebrow>{t("Cadastro recebido")}</Eyebrow>
        <Title>{t("Obrigado!")}</Title>
        <Message>{t("Em breve nosso time entrará em contato.")}</Message>

        <Divider aria-hidden="true" />

        <HoursBlock aria-label={t("Horário de atendimento")}>
          <HoursLabel>{t("Horário de atendimento")}</HoursLabel>
          <HoursList>
            <li>
              <span>{t("Seg a Sex")}</span>
              <strong>{t("08h às 18h")}</strong>
            </li>
            <li>
              <span>{t("Sáb")}</span>
              <strong>{t("08h às 12h")}</strong>
            </li>
          </HoursList>
        </HoursBlock>
      </Card>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  min-height: 100svh;
  width: 100%;
  display: grid;
  place-items: center;
  padding: 32px 24px;
  background: var(--color-bg);
  color: var(--color-fg);
`;

const Card = styled.div`
  width: 100%;
  max-width: 560px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const Eyebrow = styled.span`
  font-family: var(--font-alt);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-brand);
`;

const Title = styled.h1`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(40px, 6vw, 64px);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--color-dark);
  margin: 0;
`;

const Message = styled.p`
  font-family: var(--font-body);
  font-size: clamp(16px, 1.6vw, 18px);
  line-height: 1.5;
  color: var(--color-fg);
  margin: 0;
  max-width: 440px;
`;

const Divider = styled.span`
  display: block;
  width: 56px;
  height: 1px;
  background: var(--color-border);
  margin: 8px 0;
`;

const HoursBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const HoursLabel = styled.span`
  font-family: var(--font-alt);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-muted);
`;

const HoursList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 320px;

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 18px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    font-family: var(--font-body);
    font-size: 15px;
  }

  span {
    color: var(--color-muted);
  }

  strong {
    color: var(--color-dark);
    font-weight: 600;
  }
`;
