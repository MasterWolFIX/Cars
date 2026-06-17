"use client";

import { useState } from "react";
import type { ZdjecieGalerii } from "@/lib/types";
import { urlFor } from "@/lib/sanity";
import GalleryLightbox from "./GalleryLightbox";

interface GalleryGridProps {
  photos: ZdjecieGalerii[];
  preview?: boolean;
}

export default function GalleryGrid({ photos, preview = false }: GalleryGridProps) {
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

  // Determine grid columns based on count
  const gridCols =
    displayedPhotos.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : displayedPhotos.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div
        className={`grid ${gridCols} gap-0.5`}
        role="list"
        aria-label="Galeria samochodów"
      >
        {displayedPhotos.map((photo, index) => {
          const thumbSrc = photo.obraz
            ? urlFor(photo.obraz)
                .width(600)
                .height(480)
                .fit("crop")
                .auto("format")
                .url()
            : "";

          return (
            <div key={photo._id} className="gallery-item aspect-[4/3]" role="listitem">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="w-full h-full focus-visible:outline-2 focus-visible:outline-wedding-black focus-visible:outline-offset-[-2px]"
                aria-label={`Otwórz zdjęcie: ${photo.altText}`}
              >
                {thumbSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumbSrc}
                    alt={photo.altText}
                    loading="lazy"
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

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          photos={displayedPhotos}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
