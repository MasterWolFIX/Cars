"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import type { ZdjecieGalerii } from "@/lib/types";
import { urlFor } from "@/lib/sanity";
import Link from "next/link";

interface GalleryLightboxProps {
  photos: ZdjecieGalerii[];
  initialIndex: number;
  onClose: () => void;
  nazwaFirmy?: string;
}

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1.5 1.5l13 13M14.5 1.5l-13 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M13 4L7 10l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function GalleryLightbox({ photos, initialIndex, onClose, nazwaFirmy = "AutoŚlub" }: GalleryLightboxProps) {
  const [current, setCurrent] = useState(initialIndex);
  const [mounted, setMounted] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const navigate = useCallback((dir: 1 | -1) => {
    if (transitioning) return;
    setTransitioning(true);
    setImgLoaded(false);
    setTimeout(() => {
      setCurrent((c) => (c + dir + photos.length) % photos.length);
      setTransitioning(false);
    }, 120);
  }, [photos.length, transitioning]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, navigate]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const photo = photos[current];

  // Responsive image: 1200px on desktop, 800px on tablet/mobile (saves bandwidth)
  const imgSrc = photo.obraz
    ? urlFor(photo.obraz).width(1200).auto("format").quality(88).url()
    : "";

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Zdjęcie ${current + 1} z ${photos.length}`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        background: "#0a0a08",
        animation: "fadeIn 0.22s ease",
      }}
    >
      {/* ── TOP BAR ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.875rem 1rem",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          flexShrink: 0,
          zIndex: 10,
          minHeight: "52px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Brand / counter */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", minWidth: 0 }}>
          <span style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.9375rem, 3vw, 1.125rem)",
            fontWeight: 400,
            color: "rgba(255,255,255,0.85)",
            letterSpacing: "0.01em",
            flexShrink: 0,
          }}>
            {nazwaFirmy}
          </span>
          {photos.length > 1 && (
            <span style={{
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              color: "rgba(255,255,255,0.3)",
              fontVariantNumeric: "tabular-nums",
              textTransform: "uppercase",
              flexShrink: 0,
            }}>
              {String(current + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
          )}
        </div>

        {/* Close — 44×44 touch target */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Zamknij (Escape)"
          style={{
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(255,255,255,0.12)",
            background: "transparent",
            cursor: "pointer",
            transition: "all 0.15s ease",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            const b = e.currentTarget;
            b.style.color = "#fff";
            b.style.borderColor = "rgba(255,255,255,0.3)";
            b.style.background = "rgba(255,255,255,0.06)";
          }}
          onMouseLeave={(e) => {
            const b = e.currentTarget;
            b.style.color = "rgba(255,255,255,0.6)";
            b.style.borderColor = "rgba(255,255,255,0.12)";
            b.style.background = "transparent";
          }}
        >
          <CloseIcon />
        </button>
      </div>

      {/* ── IMAGE AREA ── */}
      {/* Relative container — nav arrows positioned inside, padding shrinks on small screens */}
      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          /* Enough horizontal padding so the 48px arrow buttons don't overlap the image edge.
             On very small screens we reduce padding to 56px (button 48px + 4px gap each side). */
          padding: "1rem 60px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prev */}
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Poprzednie zdjęcie (←)"
            disabled={transitioning}
            style={{
              position: "absolute",
              left: "6px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 5,
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(10,10,8,0.7)",
              cursor: "pointer",
              transition: "all 0.15s ease",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget;
              b.style.color = "#fff";
              b.style.borderColor = "rgba(255,255,255,0.25)";
              b.style.background = "rgba(10,10,8,0.9)";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget;
              b.style.color = "rgba(255,255,255,0.5)";
              b.style.borderColor = "rgba(255,255,255,0.1)";
              b.style.background = "rgba(10,10,8,0.7)";
            }}
          >
            <ArrowLeft />
          </button>
        )}

        {/* Photo */}
        {imgSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={current}
            src={imgSrc}
            alt={photo.altText}
            onLoad={() => setImgLoaded(true)}
            style={{
              maxHeight: "100%",
              maxWidth: "100%",
              width: "auto",
              height: "auto",
              objectFit: "contain",
              display: "block",
              opacity: imgLoaded && !transitioning ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          />
        ) : (
          <div style={{ width: "min(400px, 100%)", height: "min(300px, 60vh)", background: "rgba(255,255,255,0.04)" }} />
        )}

        {/* Next */}
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => navigate(1)}
            aria-label="Następne zdjęcie (→)"
            disabled={transitioning}
            style={{
              position: "absolute",
              right: "6px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 5,
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(10,10,8,0.7)",
              cursor: "pointer",
              transition: "all 0.15s ease",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget;
              b.style.color = "#fff";
              b.style.borderColor = "rgba(255,255,255,0.25)";
              b.style.background = "rgba(10,10,8,0.9)";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget;
              b.style.color = "rgba(255,255,255,0.5)";
              b.style.borderColor = "rgba(255,255,255,0.1)";
              b.style.background = "rgba(10,10,8,0.7)";
            }}
          >
            <ArrowRight />
          </button>
        )}
      </div>

      {/* ── BOTTOM BAR ── */}
      <div
        style={{
          flexShrink: 0,
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "0.875rem 1rem",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "0.75rem",
          zIndex: 10,
          flexWrap: "wrap",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Caption — wraps instead of nowrap to prevent overflow */}
        <div style={{ minWidth: 0, flex: "1 1 auto" }}>
          {photo.podpis ? (
            <p style={{
              margin: 0,
              color: "rgba(255,255,255,0.85)",
              fontSize: "clamp(0.875rem, 2.5vw, 0.9375rem)",
              fontWeight: 500,
              wordBreak: "break-word",
              overflowWrap: "break-word",
            }}>
              {photo.podpis}
            </p>
          ) : null}
          {photo.modelAuta ? (
            <p style={{
              margin: "0.2rem 0 0",
              color: "rgba(255,255,255,0.35)",
              fontSize: "0.8125rem",
              letterSpacing: "0.04em",
            }}>
              {photo.modelAuta}
            </p>
          ) : null}
        </div>

        {/* Package link */}
        {photo.pakietPowiazany?.slug ? (
          <Link
            href={`/cennik#pakiet-${photo.pakietPowiazany.slug}`}
            onClick={onClose}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              flexShrink: 0,
              padding: "0.5rem 1rem",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.7)",
              background: "transparent",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "all 0.15s ease",
              whiteSpace: "nowrap",
              minHeight: "44px",
            }}
            onMouseEnter={(e) => {
              const a = e.currentTarget;
              a.style.color = "#fff";
              a.style.borderColor = "rgba(255,255,255,0.45)";
              a.style.background = "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={(e) => {
              const a = e.currentTarget;
              a.style.color = "rgba(255,255,255,0.7)";
              a.style.borderColor = "rgba(255,255,255,0.2)";
              a.style.background = "transparent";
            }}
          >
            {photo.pakietPowiazany.nazwa}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        ) : null}
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(modal, document.body);
}
