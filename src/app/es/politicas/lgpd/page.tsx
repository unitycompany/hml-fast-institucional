"use client";

import { useState } from "react";
import styled from "@emotion/styled";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import { PolicyArticle } from "@/app/(site)/politicas/_components/PolicyContent";

/* ── Constantes ────────────────────────────────────────── */

const LGPD_WEBHOOK_URL =
	"https://n8n.unitycompany.com.br/webhook/email-politica-lgpd";

const LOADING_MIN_MS = 2000;

// Valores enviados ao webhook continuam em português (iguais à versão /politicas/lgpd).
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
		title: "Confirmación de recepción",
		desc: "Recibirá un correo electrónico que confirma que su solicitud fue registrada correctamente.",
	},
	{
		title: "Verificación de identidad",
		desc: "Por su seguridad, podemos comunicarnos con usted para confirmar su identidad antes de continuar.",
	},
	{
		title: "Respuesta en hasta 15 días",
		desc: "Nuestro equipo analizará y responderá su solicitud dentro del plazo legal, al correo electrónico informado.",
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

export default function LgpdPageEs() {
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
			setErrorMsg("Complete todos los campos correctamente (nombre, correo electrónico y detalles con al menos 10 caracteres).");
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
			setErrorMsg("No fue posible enviar su solicitud. Inténtelo nuevamente o comuníquese con nosotros por correo electrónico a privacidade@fastsistemasconstrutivos.com.br.");
			setFormState("error");
		}
	}

	return (
		<PolicyArticle className="legal-text">
			<h1>Central de Privacidad (LGPD)</h1>
			<p className="policy-updated">Última actualización: 16/01/2026</p>
			<p className="policy-lead">
				Este es el canal para que usted ejerza sus derechos como titular de datos personales, en los términos de la LGPD.
				Si lo prefiere, también puede presentar su solicitud directamente al correo electrónico del Encargado (DPO):
				<strong> privacidade@fastsistemasconstrutivos.com.br</strong>.
			</p>

			<section className="policy-section" aria-labelledby="lgpd-direitos">
				<h2 id="lgpd-direitos">1. Qué derechos puede ejercer</h2>
				<ul>
					<li>
						<strong>Confirmación y acceso:</strong> confirmar si tratamos sus datos y acceder a una copia/informe.
					</li>
					<li>
						<strong>Rectificación:</strong> corregir datos incompletos, inexactos o desactualizados.
					</li>
					<li>
						<strong>Anonimización, bloqueo o eliminación:</strong> de datos innecesarios, excesivos o tratados
						en disconformidad con la ley.
					</li>
					<li>
						<strong>Portabilidad:</strong> cuando corresponda, recibir los datos en un formato interoperable.
					</li>
					<li>
						<strong>Información sobre el intercambio de datos:</strong> con quién los compartimos y con qué finalidades.
					</li>
					<li>
						<strong>Revocación del consentimiento y exclusión voluntaria (opt-out):</strong> para comunicaciones de marketing y cookies no
						esenciales (cuando corresponda).
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-form">
				<h2 id="lgpd-form">2. Envíe su solicitud</h2>
				<p>
					Complete el siguiente formulario para registrar su solicitud. Por su seguridad, podemos solicitar
					la comprobación de su identidad antes de atender el pedido.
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
									<label htmlFor="lgpd-name">Nombre completo</label>
									<input
										id="lgpd-name"
										name="name"
										type="text"
										autoComplete="name"
										placeholder="Su nombre completo"
										required
										value={name}
										onChange={(e) => setName(e.target.value)}
									/>
								</div>

								<div className="field">
									<label htmlFor="lgpd-email">Correo electrónico</label>
									<input
										id="lgpd-email"
										name="email"
										type="email"
										autoComplete="email"
										placeholder="sucorreo@ejemplo.com"
										required
										value={email}
										onChange={(e) => setEmail(e.target.value)}
									/>
								</div>

								<div className="field">
									<label htmlFor="lgpd-type">Tipo de solicitud</label>
									<select
										id="lgpd-type"
										name="requestType"
										value={requestType}
										onChange={(e) => setRequestType(e.target.value)}
										required
									>
										<option value="acesso">Acceso / Confirmación</option>
										<option value="retificacao">Rectificación</option>
										<option value="exclusao">Supresión / Eliminación</option>
										<option value="portabilidade">Portabilidad</option>
										<option value="revogacao">Revocación del consentimiento / Opt-out</option>
										<option value="informacoes">Información e intercambio de datos</option>
									</select>
								</div>

								<div className="field">
									<label htmlFor="lgpd-message">Detalles de la solicitud</label>
									<textarea
										id="lgpd-message"
										name="message"
										placeholder="Describa su solicitud y, si es posible, indique el correo electrónico/teléfono que utilizó en el contacto o en el boletín."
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
										Enviar solicitud
									</Button>
									<p className="hint">
										Plazo: responderemos dentro del plazo legal aplicable. Por regla general, procuramos concluir en hasta
										<strong> 15 días</strong>, conforme a las orientaciones habituales de la legislación brasileña.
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
								<p className="feedback__title">Procesando su solicitud…</p>
								<p className="feedback__text">
									Estamos validando y registrando su información.<br />
									Esto solo toma unos segundos.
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
									¡Solicitud enviada correctamente!
								</motion.p>

								<motion.p
									className="feedback__text"
									initial={{ opacity: 0, y: 6 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.22, duration: 0.3 }}
								>
									Su solicitud fue registrada y será analizada por nuestro equipo de Privacidad. Esto es lo que sucede ahora:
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
										Enviar nueva solicitud
									</Button>
								</motion.div>
							</FeedbackBox>
						</motion.div>
					) : null}
				</AnimatePresence>

				<div className="policy-note">
					<strong>Por su seguridad,</strong> podemos solicitar la comprobación de su identidad antes de atender la
					solicitud.
				</div>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-mkt">
				<h2 id="lgpd-mkt">3. Información sobre marketing, UTM y medición</h2>
				<p>
					Para medir y optimizar campañas, podemos registrar parámetros de URL (como <code>utm_*</code>,
					<code>gclid</code>, <code>fbclid</code>) y utilizar herramientas de terceros (p. ej.: Meta y Google) para el análisis de
					conversiones y la atribución. Cuando corresponda, usted puede gestionar sus preferencias de cookies y optar por no
					recibir comunicaciones de marketing.
				</p>
			</section>
		</PolicyArticle>
	);
}


