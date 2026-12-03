"use client";

import { useState } from "react";
import styled from "@emotion/styled";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import { PolicyArticle } from "../_components/PolicyContent";

/* ── Constantes ────────────────────────────────────────── */

const LGPD_WEBHOOK_URL =
	"https://n8n.unitycompany.com.br/webhook/email-politica-lgpd";

const LOADING_MIN_MS = 2000;

const REQUEST_TYPE_LABELS: Record<string, string> = {
	acesso: "Acesso / Confirmação de Dados",
	retificacao: "Retificação de Dados",
	exclusao: "Exclusão / Eliminação de Dados",
	portabilidade: "Portabilidade de Dados",
	revogacao: "Revogação de Consentimento / Opt-out",
	informacoes: "Informações sobre Compartilhamento de Dados",
};

type FormState = "idle" | "loading" | "success" | "error";

/* ── Feedback container ─────────────────────────────── */

const FeedbackBox = styled.div`
	margin-top: 14px;
	max-width: 720px;
	min-height: 260px;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 14px;
	text-align: center;
	border: 1px solid color-mix(in oklab, var(--color-border), transparent 30%);
	border-radius: var(--radius-md);
	background: color-mix(in oklab, var(--color-gray-surface), transparent 35%);
	padding: 36px 28px;

	/* ── Icon / Spinner ── */

	.feedback__icon {
		width: 52px;
		height: 52px;
		border-radius: 999px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: color-mix(in oklab, var(--color-dark), transparent 92%);

		svg {
			width: 28px;
			height: 28px;
			color: var(--color-dark);
		}
	}

	.feedback__spinner {
		width: 26px;
		height: 26px;
		border-radius: 999px;
		border: 5px solid color-mix(in oklab, var(--color-border), transparent 20%);
		border-top-color: var(--color-dark);
		animation: lgpd-spin 0.9s linear infinite;
	}

	/* ── Typography ── */

	.feedback__title {
		font-family: var(--font-display);
		font-size: 20px;
		letter-spacing: -0.6px;
		color: var(--color-dark);
		font-weight: 600;
		line-height: 1.15;
	}

	.feedback__text {
		font-family: var(--font-body);
		font-size: 15px;
		line-height: 1.55;
		color: var(--color-muted);
		max-width: 52ch;
	}

	/* ── Timeline steps ── */

	.feedback__steps {
		margin-top: 12px;
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0;
		text-align: left;
		width: 100%;
		max-width: 480px;
		/* Left space reserved for the dot column (dot 28px + gap 14px) */
		padding-left: 42px;
	}

	/*
	 * Vertical track line.
	 * Dot = 28px → center at 14px. Line = 2px → left = 14 − 1 = 13px.
	 * Starts at center of first dot, ends at center of last dot.
	 * Each step is 52px tall (min-height) → last-dot center = bottom − 26px.
	 * We set top/bottom relative to steps container, using the padding of the
	 * first/last child (8px) + half the dot (14px) = 22px.
	 */
	.feedback__steps::before {
		content: "";
		position: absolute;
		left: 13px;
		top: 22px;
		bottom: 22px;
		width: 2px;
		background: #E8E8E8;
		border-radius: 2px;
	}

	/* No separate progress fill; the dot states show progress */
	.feedback__progress-fill {
		display: none;
	}

	/* ── Individual step ── */

	.feedback__step {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: 0px 0;
		margin-top: 18px;
		min-height: 44px;
	}

	/* ── Dot ── */

	.feedback__step-dot {
		position: absolute;
		left: -42px;
		top: 8px;
		z-index: 2;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--color-bg);
		border: 2px solid #E8E8E8;
		box-shadow: 0 0 0 4px var(--color-bg);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;

		&.is-reached {
			background: var(--color-dark);
			border-color: var(--color-dark);
			box-shadow: 0 0 0 4px color-mix(in oklab, var(--color-dark), transparent 88%);
		}

		svg {
			width: 14px;
			height: 14px;
			color: var(--color-bg);
		}
	}

	/* Pending dot mini-spinner */
	.feedback__dot-spinner {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		border: 2px solid #E8E8E8;
		border-top-color: var(--color-muted);
		animation: lgpd-spin 1.1s linear infinite;
	}

	/* ── Step text ── */

	.feedback__step-body {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.feedback__step-title {
		font-family: var(--font-body);
		font-size: 14px;
		font-weight: 600;
		color: var(--color-dark);
		letter-spacing: -0.2px;
		line-height: 1.3;
	}

	.feedback__step-desc {
		margin-top: 2px;
		font-family: var(--font-body);
		font-size: 13px;
		line-height: 1.5;
		color: var(--color-muted);
	}

	/* Pending steps: muted look */
	.feedback__step.is-pending .feedback__step-title {
		color: var(--color-muted);
		font-weight: 500;
	}

	.feedback__step.is-pending .feedback__step-desc {
		color: color-mix(in oklab, var(--color-muted), transparent 35%);
	}

	/* ── Actions ── */

	.feedback__actions {
		margin-top: 12px;
		display: flex;
		gap: 12px;
		align-items: center;
	}

	/* ── Keyframes ── */

	@keyframes lgpd-spin {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}

	@media (prefers-reduced-motion: reduce) {
		.feedback__spinner { animation: none; }
		.feedback__dot-spinner { animation: none; }
		.feedback__step-dot { transition: none; }
	}
`;

const transition = { duration: 0.22, ease: [0.22, 0, 0, 1] as [number, number, number, number] };

const STEPS = [
	{
		title: "Confirmação de recebimento",
		desc: "Você receberá um e-mail confirmando que sua solicitação foi registrada com sucesso.",
	},
	{
		title: "Verificação de identidade",
		desc: "Para sua segurança, podemos entrar em contato para confirmar sua identidade antes de prosseguir.",
	},
	{
		title: "Resposta em até 15 dias",
		desc: "Nossa equipe analisará e responderá sua solicitação dentro do prazo legal, pelo e-mail informado.",
	},
];

const stepVariants = {
	hidden: { opacity: 0, x: -12 },
	visible: (i: number) => ({
		opacity: 1,
		x: 0,
		transition: { delay: 0.35 + i * 0.28, duration: 0.4, ease: [0.22, 0, 0, 1] as [number, number, number, number] },
	}),
};

/* ── Helpers ───────────────────────────────────────────── */

function nowBrazil(): { iso: string; br: string } {
	const now = new Date();
	const iso = now.toISOString();
	const options: Intl.DateTimeFormatOptions = {
		timeZone: "America/Sao_Paulo",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
	};
	const parts = new Intl.DateTimeFormat("pt-BR", options).formatToParts(now);
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
	const br = `${get("day")}/${get("month")}/${get("year")} - ${get("hour")}:${get("minute")}:${get("second")}`;
	return { iso, br };
}

/* ── Componente ────────────────────────────────────────── */

export default function LgpdPage() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [requestType, setRequestType] = useState("acesso");
	const [message, setMessage] = useState("");
	const [formState, setFormState] = useState<FormState>("idle");
	const [errorMsg, setErrorMsg] = useState("");

	const isValid = name.trim().length >= 2 && email.trim().includes("@") && message.trim().length >= 10;

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (formState === "loading") return;

		if (!isValid) {
			setErrorMsg("Preencha todos os campos corretamente (nome, e-mail e detalhes com pelo menos 10 caracteres).");
			setFormState("error");
			return;
		}

		setFormState("loading");
		setErrorMsg("");
		const startedAt = performance.now();

		const { iso, br } = nowBrazil();
		const subjectLabel = REQUEST_TYPE_LABELS[requestType] ?? requestType;

		/* ── Payload padronizado como e-mail formal ── */
		const payload = {
			assunto: `Solicitação LGPD — ${subjectLabel}`,
			nome: name.trim(),
			email: email.trim(),
			tipo_solicitacao: subjectLabel,
			mensagem: message.trim(),
			email_formatado: [
				`Assunto: Solicitação LGPD — ${subjectLabel}`,
				``,
				`Prezada equipe de Privacidade,`,
				``,
				`Venho por meio deste canal exercer meu direito como titular de dados pessoais, conforme previsto na Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).`,
				``,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				`DADOS DO SOLICITANTE`,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				`Nome completo: ${name.trim()}`,
				`E-mail: ${email.trim()}`,
				``,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				`TIPO DE SOLICITAÇÃO`,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				`${subjectLabel}`,
				``,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				`DETALHES DA SOLICITAÇÃO`,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				`${message.trim()}`,
				``,
				`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
				``,
				`Aguardo retorno dentro do prazo legal.`,
				``,
				`Atenciosamente,`,
				`${name.trim()}`,
				`${email.trim()}`,
			].join("\n"),
			site: "fastsistemasconstrutivos.com.br",
			pagina: typeof window !== "undefined" ? window.location.href : "",
			enviado_em_iso: iso,
			enviado_em_br: br,
		};

		try {
			const res = await fetch(LGPD_WEBHOOK_URL, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});

			if (!res.ok) throw new Error(`Erro ${res.status}`);

			/* Garante tempo mínimo de loading para o feedback visual */
			const elapsed = performance.now() - startedAt;
			const remaining = Math.max(0, LOADING_MIN_MS - elapsed);
			if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));

			setFormState("success");
			setName("");
			setEmail("");
			setRequestType("acesso");
			setMessage("");
		} catch {
			setErrorMsg("Não foi possível enviar sua solicitação. Tente novamente ou entre em contato pelo e-mail privacidade@fastsistemasconstrutivos.com.br.");
			setFormState("error");
		}
	}

	return (
		<PolicyArticle className="legal-text">
			<h1>Central de Privacidade (LGPD)</h1>
			<p className="policy-updated">Última atualização: 16/01/2026</p>
			<p className="policy-lead">
				Este é o canal para você exercer seus direitos como titular de dados pessoais, nos termos da LGPD.
				Se preferir, você também pode solicitar diretamente pelo e-mail do Encarregado (DPO):
				<strong> privacidade@fastsistemasconstrutivos.com.br</strong>.
			</p>

			<section className="policy-section" aria-labelledby="lgpd-direitos">
				<h2 id="lgpd-direitos">1. Quais direitos você pode exercer</h2>
				<ul>
					<li>
						<strong>Confirmação e acesso:</strong> confirmar se tratamos seus dados e acessar cópia/relatório.
					</li>
					<li>
						<strong>Retificação:</strong> corrigir dados incompletos, inexatos ou desatualizados.
					</li>
					<li>
						<strong>Anonimização, bloqueio ou eliminação:</strong> para dados desnecessários, excessivos ou tratados
						em desconformidade.
					</li>
					<li>
						<strong>Portabilidade:</strong> quando aplicável, receber dados em formato interoperável.
					</li>
					<li>
						<strong>Informações sobre compartilhamento:</strong> com quem compartilhamos e para quais finalidades.
					</li>
					<li>
						<strong>Revogação de consentimento e opt-out:</strong> para comunicações de marketing e cookies não
						essenciais (quando aplicável).
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-form">
				<h2 id="lgpd-form">2. Envie sua solicitação</h2>
				<p>
					Preencha o formulário abaixo para registrar sua solicitação. Para sua segurança, podemos solicitar
					comprovação de identidade antes de atender ao pedido.
				</p>

				<AnimatePresence mode="wait" initial={false}>
					{/* ── Estado: FORMULÁRIO ─────────────────────── */}
					{formState === "idle" || formState === "error" ? (
						<motion.div
							key="form"
							initial={{ opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={transition}
						>
							<form className="policy-form" onSubmit={handleSubmit} noValidate>
								<div className="field">
									<label htmlFor="lgpd-name">Nome completo</label>
									<input
										id="lgpd-name"
										name="name"
										type="text"
										autoComplete="name"
										placeholder="Seu nome completo"
										required
										value={name}
										onChange={(e) => setName(e.target.value)}
									/>
								</div>

								<div className="field">
									<label htmlFor="lgpd-email">E-mail</label>
									<input
										id="lgpd-email"
										name="email"
										type="email"
										autoComplete="email"
										placeholder="seuemail@exemplo.com"
										required
										value={email}
										onChange={(e) => setEmail(e.target.value)}
									/>
								</div>

								<div className="field">
									<label htmlFor="lgpd-type">Tipo de solicitação</label>
									<select
										id="lgpd-type"
										name="requestType"
										value={requestType}
										onChange={(e) => setRequestType(e.target.value)}
										required
									>
										<option value="acesso">Acesso / Confirmação</option>
										<option value="retificacao">Retificação</option>
										<option value="exclusao">Exclusão / Eliminação</option>
										<option value="portabilidade">Portabilidade</option>
										<option value="revogacao">Revogação de consentimento / Opt-out</option>
										<option value="informacoes">Informações e compartilhamentos</option>
									</select>
								</div>

								<div className="field">
									<label htmlFor="lgpd-message">Detalhes da solicitação</label>
									<textarea
										id="lgpd-message"
										name="message"
										placeholder="Descreva sua solicitação e, se possível, indique o e-mail/telefone que você utilizou no contato ou newsletter."
										required
										value={message}
										onChange={(e) => setMessage(e.target.value)}
									/>
								</div>

								{formState === "error" && errorMsg && (
									<p style={{ color: "var(--color-error, #c0392b)", fontSize: 14, fontFamily: "var(--font-body)", margin: 0 }}>
										{errorMsg}
									</p>
								)}

								<div className="actions">
									<Button type="submit" variant="solid">
										Enviar solicitação
									</Button>
									<p className="hint">
										Prazo: responderemos no prazo legal aplicável. Em regra, buscamos concluir em até
										<strong> 15 dias</strong>, conforme orientações usuais na legislação brasileira.
									</p>
								</div>
							</form>
						</motion.div>
					) : null}

					{/* ── Estado: CARREGANDO ─────────────────────── */}
					{formState === "loading" ? (
						<motion.div
							key="loading"
							initial={{ opacity: 0, scale: 0.98 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.98 }}
							transition={transition}
						>
							<FeedbackBox role="status" aria-live="polite">
								<div className="feedback__icon" aria-hidden="true">
									<span className="feedback__spinner" />
								</div>
								<p className="feedback__title">Processando sua solicitação…</p>
								<p className="feedback__text">
									Estamos validando e registrando suas informações.<br />
									Isso leva apenas alguns segundos.
								</p>
							</FeedbackBox>
						</motion.div>
					) : null}

					{/* ── Estado: SUCESSO ────────────────────────── */}
					{formState === "success" ? (
						<motion.div
							key="success"
							initial={{ opacity: 0, scale: 0.98 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.98 }}
							transition={transition}
						>
							<FeedbackBox role="status" aria-live="polite">
								<motion.div
									className="feedback__icon"
									aria-hidden="true"
									initial={{ scale: 0 }}
									animate={{ scale: 1 }}
									transition={{ type: "spring", stiffness: 350, damping: 18, delay: 0.05 }}
								>
									<CheckIcon weight="bold" />
								</motion.div>

								<motion.p
									className="feedback__title"
									initial={{ opacity: 0, y: 6 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.12, duration: 0.3 }}
								>
									Solicitação enviada com sucesso!
								</motion.p>

								<motion.p
									className="feedback__text"
									initial={{ opacity: 0, y: 6 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.22, duration: 0.3 }}
								>
									Sua solicitação foi registrada e será analisada pela nossa equipe de Privacidade. Veja o que acontece agora:
								</motion.p>

								<div className="feedback__steps">
									{STEPS.map((step, i) => {
										const isDone = i === 0;
										return (
											<motion.div
												key={i}
												className={`feedback__step${isDone ? "" : " is-pending"}`}
												variants={stepVariants}
												initial="hidden"
												animate="visible"
												custom={i}
											>
												<motion.span
													className={`feedback__step-dot${isDone ? " is-reached" : ""}`}
													initial={{ scale: 0 }}
													animate={{ scale: 1 }}
													transition={{ delay: 0.5 + i * 0.28, type: "spring", stiffness: 400, damping: 16 }}
												>
													{isDone ? (
														<CheckIcon weight="bold" />
													) : (
														<span className="feedback__dot-spinner" />
													)}
												</motion.span>
												<div className="feedback__step-body">
													<p className="feedback__step-title">{step.title}</p>
													<p className="feedback__step-desc">{step.desc}</p>
												</div>
											</motion.div>
										);
									})}
								</div>

								<motion.div
									className="feedback__actions"
									initial={{ opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 1.3, duration: 0.35 }}
								>
									<Button type="button" variant="outline" onClick={() => setFormState("idle")}>
										Enviar nova solicitação
									</Button>
								</motion.div>
							</FeedbackBox>
						</motion.div>
					) : null}
				</AnimatePresence>

				<div className="policy-note">
					<strong>Para sua segurança,</strong> podemos solicitar comprovação de identidade antes de atender à
					solicitação.
				</div>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-mkt">
				<h2 id="lgpd-mkt">3. Informações sobre marketing, UTMs e mensuração</h2>
				<p>
					Para mensurar e otimizar campanhas, podemos registrar parâmetros de URL (como <code>utm_*</code>,
					<code>gclid</code>, <code>fbclid</code>) e utilizar ferramentas de terceiros (ex.: Meta e Google) para análise de
					conversões e atribuição. Quando aplicável, você pode gerenciar preferências de cookies e optar por não
					receber comunicações de marketing.
				</p>
			</section>
		</PolicyArticle>
	);
}


