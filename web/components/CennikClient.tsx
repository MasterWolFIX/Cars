"use client";

import { useEffect, useState } from "react";
import { sanityFetch } from "@/lib/sanity";
import { pakietyQuery } from "@/lib/queries";
import type { PakietCennikowy } from "@/lib/types";
import PricingCard from "@/components/PricingCard";

interface Props {
  initialPakiety: PakietCennikowy[];
}

export default function CennikClient({ initialPakiety }: Props) {
  const [pakiety, setPakiety] = useState<PakietCennikowy[]>(initialPakiety);

  useEffect(() => {
    sanityFetch<PakietCennikowy[]>(pakietyQuery)
      .then((data) => {
        if (data && data.length > 0) setPakiety(data);
      })
      .catch(() => {/* keep build-time data */});
  }, []);

  if (pakiety.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="max-w-sm mx-auto">
          <p className="text-label text-wedding-mid mb-4">Wkrótce dostępne</p>
          <p className="text-display-sm text-wedding-charcoal mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Cennik jest właśnie przygotowywany
          </p>
          <p className="text-body-md text-wedding-dark">
            Skontaktuj się z nami bezpośrednio, aby uzyskać aktualną ofertę.
          </p>
        </div>
      </div>
    );
  }

  // Dynamic grid: center when few cards
  const gridClass =
    pakiety.length === 1
      ? "grid grid-cols-1 justify-items-center"
      : pakiety.length === 2
      ? "grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto"
      : "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8";

  return (
    <div className={gridClass}>
      {pakiety.map((pakiet, i) => (
        <div
          key={pakiet._id}
          className={pakiety.length === 1 ? "w-full max-w-sm" : "w-full"}
        >
          <PricingCard
            pakiet={pakiet}
            // First card is featured only when there are multiple to compare
            featured={i === 0 && pakiety.length > 1}
          />
        </div>
      ))}
    </div>
  );
}
