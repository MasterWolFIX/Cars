"use client";

import { useState } from "react";
import type { ZdjecieGalerii } from "@/lib/types";
import { urlFor } from "@/lib/sanity";
import GalleryLightbox from "./GalleryLightbox";

interface GalleryGridProps {
  photos: ZdjecieGalerii[];
  preview?: boolean;
  nazwaFirmy?: string;
}

export default function GalleryGrid({ photos, preview = false, nazwaFirmy }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const displayedPhotos = preview ? photos.slice(0, 6) : photos;

  if (displayedPhotos.length === 0) {
    return (
      <div className="text-center py-20 bg-wedding-off-white">
        <div className="max-w-sm mx-auto px-4">
          {/* Car icon placeholder */}
          <svg
            className="mx-auto mb-6 text-wedding-light"
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 36l6-16h36l6 16M8 36v10h48V36M8 36H4v8h4M56 36h4v8h-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="46" r="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="46" cy="46" r="4" stroke="currentColor" strokeWidth="2" />
          </svg>
          <p className="text-label text-wedding-mid mb-3">Wkrótce dostępne</p>
          <p
            className="text-display-sm text-wedding-charcoal mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Galeria jest uzupełniana
          </p>
          <p className="text-body-md text-wedding-dark">
            Zdjęcia naszych aut pojawią się tu wkrótce.
          </p>
        </div>
      </div>
    );
  }

  // Grid columns: 1 (mobile) → 2 (sm/tablet) → 3 (md/laptop) → 4 for larger sets on xl
  const gridCols =
    displayedPhotos.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : displayedPhotos.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : displayedPhotos.length <= 4
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4";

  return (
    <>
      <div
        className={`grid ${gridCols} gap-2 sm:gap-3 md:gap-4`}
        role="list"
        aria-label="Galeria samochodów"
      >
        {displayedPhotos.map((photo, index) => {
          // Responsive thumbnail sizes:
          // - mobile (1 col, max ~414px wide, minus ~24px padding) → 390px wide
          // - tablet (2 cols, ~768px, minus gaps ~16px) → 376px
          // - desktop (3 cols, ~1200px, minus gaps) → 380px
          // Sanity CDN will handle the correct size per srcset
          const thumbSrc = photo.obraz
            ? urlFor(photo.obraz)
                .width(800)
                .height(640)
                .fit("crop")
                .auto("format")
                .quality(85)
                .url()
            : "";

          // Smaller version for mobile
          const thumbSrcMobile = photo.obraz
            ? urlFor(photo.obraz)
                .width(400)
                .height(320)
                .fit("crop")
                .auto("format")
                .quality(82)
                .url()
            : "";

          return (
            <div key={photo._id} className="gallery-item aspect-[4/3]" role="listitem">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="w-full h-full focus-visible:outline-2 focus-visible:outline-wedding-black focus-visible:outline-offset-[-2px]"
                aria-label={`Otwórz zdjęcie: ${photo.altText || photo.podpis || "zdjęcie auta"}`}
              >
                {thumbSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumbSrc}
                    srcSet={thumbSrcMobile ? `${thumbSrcMobile} 400w, ${thumbSrc} 800w` : undefined}
                    sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) calc(50vw - 2rem), calc(33vw - 2rem)"
                    alt={photo.altText || photo.podpis || "Samochód ślubny"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-wedding-light flex items-center justify-center">
                    <span className="text-wedding-mid text-body-sm">Brak zdjęcia</span>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="gallery-item-overlay" aria-hidden="true">
                  {photo.podpis && (
                    <p className="text-white font-medium text-body-sm leading-tight">
                      {photo.podpis}
                    </p>
                  )}
                  {photo.modelAuta && (
                    <p className="text-wedding-light text-body-sm opacity-80 mt-0.5">
                      {photo.modelAuta}
                    </p>
                  )}
                  {photo.pakietPowiazany && (
                    <span className="inline-block mt-2 text-[0.7rem] font-medium tracking-wider uppercase text-white/70">
                      Zobacz ofertę →
                    </span>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Lightbox — single instance guaranteed by conditional render */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          photos={displayedPhotos}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          nazwaFirmy={nazwaFirmy}
        />
      )}
    </>
  );
}
