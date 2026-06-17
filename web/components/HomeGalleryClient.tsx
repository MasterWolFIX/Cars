"use client";

import { useEffect, useState } from "react";
import { sanityFetch } from "@/lib/sanity";
import { galeriaPreviewQuery } from "@/lib/queries";
import type { ZdjecieGalerii } from "@/lib/types";
import GalleryGrid from "./GalleryGrid";

interface Props {
  initialPhotos: ZdjecieGalerii[];
}

export default function HomeGalleryClient({ initialPhotos }: Props) {
  const [photos, setPhotos] = useState<ZdjecieGalerii[]>(initialPhotos);

  useEffect(() => {
    sanityFetch<ZdjecieGalerii[]>(galeriaPreviewQuery)
      .then((data) => {
        if (data && data.length > 0) setPhotos(data);
      })
      .catch(() => {/* silent - keep build-time data */});
  }, []);

  return <GalleryGrid photos={photos} preview />;
}
