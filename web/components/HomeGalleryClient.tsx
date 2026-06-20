"use client";

import { useEffect, useState } from "react";
import { sanityFetch } from "@/lib/sanity";
import { galeriaPreviewQuery } from "@/lib/queries";
import type { ZdjecieGalerii } from "@/lib/types";
import GalleryGrid from "./GalleryGrid";

interface Props {
  initialPhotos: ZdjecieGalerii[];
  nazwaFirmy?: string;
}

export default function HomeGalleryClient({ initialPhotos, nazwaFirmy }: Props) {
  const [photos, setPhotos] = useState<ZdjecieGalerii[]>(initialPhotos);

  useEffect(() => {
    sanityFetch<ZdjecieGalerii[]>(galeriaPreviewQuery)
      .then((data) => {
        if (data && data.length > 0) setPhotos(data);
      })
      .catch(() => {/* silent - keep build-time data */});
  }, []);

  return <GalleryGrid photos={photos} preview nazwaFirmy={nazwaFirmy} />;
}
