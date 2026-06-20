"use client";

import { useEffect, useState } from "react";
import { sanityFetch } from "@/lib/sanity";
import { galeriaQuery } from "@/lib/queries";
import type { ZdjecieGalerii } from "@/lib/types";
import GalleryGrid from "@/components/GalleryGrid";

interface Props {
  initialPhotos: ZdjecieGalerii[];
  nazwaFirmy?: string;
}

export default function GaleriaClient({ initialPhotos, nazwaFirmy }: Props) {
  const [photos, setPhotos] = useState<ZdjecieGalerii[]>(initialPhotos);

  useEffect(() => {
    sanityFetch<ZdjecieGalerii[]>(galeriaQuery)
      .then((data) => {
        if (data && data.length > 0) setPhotos(data);
      })
      .catch(() => {/* keep build-time data */});
  }, []);

  return <GalleryGrid photos={photos} nazwaFirmy={nazwaFirmy} />;
}
