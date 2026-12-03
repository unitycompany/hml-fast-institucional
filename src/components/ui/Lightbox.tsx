"use client";

import { useCallback, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { AnimatePresence, motion } from "framer-motion";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { useIdioma } from "@/i18n/useIdioma";

/* ── API pública ─────────────────────────────────────── */

interface LightboxPayload {
	src: string;
	alt?: string;
}

/** Abre o lightbox global com a imagem fornecida. */
export function openLightbox(src: string, alt?: string) {
	window.dispatchEvent(
		new CustomEvent<LightboxPayload>("open-lightbox", {
			detail: { src, alt },
		}),
	);
}

/* ── Styled ──────────────────────────────────────────── */

const Overlay = styled(motion.div)`
	position: fixed;
	inset: 0;
	z-index: 9990;
	background: rgba(0, 0, 0, 0.82);
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24px;
	cursor: zoom-out;

	@media (max-width: 768px) {
		padding: 16px;
	}
`;

const CloseButton = styled.button`
	position: absolute;
	top: 18px;
	right: 18px;
	z-index: 2;
	width: 40px;
	height: 40px;
	border-radius: 999px;
	border: none;
	background: rgba(255, 255, 255, 0.12);
	backdrop-filter: blur(8px);
	-webkit-backdrop-filter: blur(8px);
	color: #fff;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	transition: background 0.2s ease, transform 0.2s ease;

	&:hover {
		background: rgba(255, 255, 255, 0.22);
		transform: scale(1.06);
	}

	&:active {
		transform: scale(0.95);
	}

	svg {
		width: 18px;
		height: 18px;
	}
`;

const ImageWrapper = styled(motion.figure)`
	position: relative;
	margin: 0;
	cursor: default;
	display: flex;
	align-items: center;
	justify-content: center;

	img {
		max-width: min(90vw, 1200px);
		max-height: 85vh;
		width: auto;
		height: auto;
		object-fit: contain;
		border-radius: var(--radius-md, 10px);
		box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
		user-select: none;
		-webkit-user-drag: none;
	}

	figcaption {
		position: absolute;
		bottom: -36px;
		left: 50%;
		transform: translateX(-50%);
		font-family: var(--font-body, sans-serif);
		font-size: 13px;
		color: rgba(255, 255, 255, 0.6);
		white-space: nowrap;
		max-width: 80vw;
		overflow: hidden;
		text-overflow: ellipsis;
	}
`;

/* ── Componente ──────────────────────────────────────── */

export default function Lightbox() {
	const { t } = useIdioma();
	const [data, setData] = useState<LightboxPayload | null>(null);

	/* Ouvir evento global */
	useEffect(() => {
		function handleOpen(e: Event) {
			const detail = (e as CustomEvent<LightboxPayload>).detail;
			if (detail?.src) {
				setData(detail);
				document.body.style.overflow = "hidden";
			}
		}

		window.addEventListener("open-lightbox", handleOpen);
		return () => window.removeEventListener("open-lightbox", handleOpen);
	}, []);

	const close = useCallback(() => {
		setData(null);
		document.body.style.overflow = "";
	}, []);

	/* ESC para fechar */
	useEffect(() => {
		if (!data) return;

		function handleKey(e: KeyboardEvent) {
			if (e.key === "Escape") close();
		}

		document.addEventListener("keydown", handleKey);
		return () => document.removeEventListener("keydown", handleKey);
	}, [data, close]);

	return (
		<AnimatePresence>
			{data ? (
				<Overlay
					key="lightbox-overlay"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
					onClick={(e) => {
						if (e.target === e.currentTarget) close();
					}}
					role="dialog"
					aria-modal="true"
					aria-label={data.alt || t("Imagem ampliada")}
				>
					<CloseButton
						onClick={close}
						aria-label={t("Fechar lightbox")}
						type="button"
					>
						<XIcon weight="bold" />
					</CloseButton>

					<ImageWrapper
						initial={{ opacity: 0, scale: 0.92 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.92 }}
						transition={{ duration: 0.28, ease: [0.22, 0, 0, 1] as [number, number, number, number] }}
						onClick={(e) => e.stopPropagation()}
					>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={data.src}
							alt={data.alt || ""}
							draggable={false}
						/>
						{data.alt ? <figcaption>{data.alt}</figcaption> : null}
					</ImageWrapper>
				</Overlay>
			) : null}
		</AnimatePresence>
	);
}
