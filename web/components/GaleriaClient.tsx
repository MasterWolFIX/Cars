"use client";

import { useEffect, useState } from "react";
import { sanityFetch } from "@/lib/sanity";
import { galeriaQuery } from "@/lib/queries";
import type { ZdjecieGalerii } from "@/lib/types";
import GalleryGrid from "@/components/GalleryGrid";

interface Props {
  initialPhotos: ZdjecieGalerii[];
}

export default function GaleriaClient({ initialPhotos }: Props) {
  const [photos, setPhotos] = useState<ZdjecieGalerii[]>(initialPhotos);

  useEffect(() => {
    sanityFetch<ZdjecieGalerii[]>(galeriaQuery)
      .then((data) => {
        if (data && data.length > 0) setPhotos(data);
      })
      .catch(() => {/* keep build-time data */});
  }, []);

  return <GalleryGrid photos={photos} />;
}
