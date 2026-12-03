"use client";

/* ────────────────────────────────────────────────────────
   Admin — Banner Upload Mockup
   Realistic MacBook + iPhone CSS frames with drag & drop
   upload built into each screen.
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useRef, useState } from "react";
import { uploadImage } from "../_services/storageService";
import { sileo } from "sileo";

interface BannerPreviewMockupProps {
  desktopSrc: string;
  mobileSrc: string;
  onDesktopChange: (url: string) => void;
  onMobileChange: (url: string) => void;
  alt?: string;
}

function resolveSrc(src: string): string {
  if (!src) return "";
  if (src.startsWith("http")) return src;
  return src.startsWith("/") ? src : `/${src}`;
}

/* ── Upload Zone (shared logic) ───────────────────────── */
function UploadZone({
  src,
  onChange,
  alt,
  children,
}: {
  src: string;
  onChange: (url: string) => void;
  alt: string;
  children: (props: {
    resolved: string;
    uploading: boolean;
    dragOver: boolean;
    triggerUpload: () => void;
    onDrop: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: () => void;
    onRemove: () => void;
    alt: string;
  }) => React.ReactNode;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) { sileo.warning({ title: "Selecione um arquivo de imagem." }); return; }
      if (file.size > 10 * 1024 * 1024) { sileo.warning({ title: "Tamanho máximo: 10 MB." }); return; }
      setUploading(true);
      try {
        const url = await uploadImage(file, "banners");
        onChange(url);
        sileo.success({ title: "Imagem enviada!" });
      } catch (err) {
        sileo.error({ title: "Erro no upload", description: String(err instanceof Error ? err.message : err) });
      } finally { setUploading(false); }
    },
    [onChange],
  );

  return (
    <>
      <input ref={inputRef} type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f); e.target.value = ""; }} style={{ display: "none" }} />
      {children({
        resolved: resolveSrc(src),
        uploading,
        dragOver,
        triggerUpload: () => inputRef.current?.click(),
        onDrop: (e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files?.[0]; if (f) handleUpload(f); },
        onDragOver: (e) => { e.preventDefault(); setDragOver(true); },
        onDragLeave: () => setDragOver(false),
        onRemove: () => onChange(""),
        alt,
      })}
    </>
  );
}

/* ── Screen content (shared) ──────────────────────────── */
function ScreenContent({ resolved, uploading, alt, hint }: { resolved: string; uploading: boolean; alt: string; hint: string }) {
  if (uploading) return <div className="device-mockup__loading"><div className="device-mockup__spinner" />Enviando…</div>;
  if (resolved) return (
    <>
      <img src={resolved} alt={alt} />
      <div className="device-mockup__overlay">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
        <span>Trocar imagem</span>
      </div>
    </>
  );
  return (
    <div className="device-mockup__empty">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
      <span>Clique ou arraste</span>
      <span className="device-mockup__empty-hint">{hint}</span>
    </div>
  );
}

export default function BannerPreviewMockup({ desktopSrc, mobileSrc, onDesktopChange, onMobileChange, alt = "Banner" }: BannerPreviewMockupProps) {
  return (
    <div className="device-mockup-row">
      {/* ═══ MacBook ═══ */}
      <UploadZone src={desktopSrc} onChange={onDesktopChange} alt={alt}>
        {({ resolved, uploading, dragOver, triggerUpload, onDrop, onDragOver, onDragLeave, onRemove, alt: a }) => (
          <div className="device-mockup device-mockup--macbook">
            <span className="device-mockup__tag">Desktop · 1920×680</span>
            <div className="macbook">
              <div className="macbook__screen">
                <div className="macbook__topbar">
                  <div className="macbook__dots"><i /><i /><i /></div>
                  <div className="macbook__address">fastsistemasconstrutivos.com.br</div>
                </div>
                <div
                  className={`macbook__viewport${dragOver ? " macbook__viewport--drag" : ""}`}
                  onClick={() => !uploading && triggerUpload()}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                >
                  <ScreenContent resolved={resolved} uploading={uploading} alt={a} hint="1920 × 680px" />
                </div>
              </div>
              <div className="macbook__base">
                <div className="macbook__notch" />
              </div>
              <div className="macbook__bottom" />
            </div>
            {resolved && <button type="button" className="device-mockup__remove" onClick={onRemove}>Remover</button>}
          </div>
        )}
      </UploadZone>

      {/* ═══ iPhone ═══ */}
      <UploadZone src={mobileSrc} onChange={onMobileChange} alt={alt}>
        {({ resolved, uploading, dragOver, triggerUpload, onDrop, onDragOver, onDragLeave, onRemove, alt: a }) => (
          <div className="device-mockup device-mockup--iphone">
            <span className="device-mockup__tag">Mobile · 768×960</span>
            <div className="iphone">
              <div className="iphone__frame">
                <div className="iphone__notch">
                  <div className="iphone__speaker" />
                  <div className="iphone__camera" />
                </div>
                <div
                  className={`iphone__viewport${dragOver ? " iphone__viewport--drag" : ""}`}
                  onClick={() => !uploading && triggerUpload()}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                >
                  <ScreenContent resolved={resolved} uploading={uploading} alt={a} hint="768 × 960px" />
                </div>
                <div className="iphone__homebar" />
              </div>
            </div>
            {resolved && <button type="button" className="device-mockup__remove" onClick={onRemove}>Remover</button>}
          </div>
        )}
      </UploadZone>
    </div>
  );
}
