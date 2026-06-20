import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import GaleriaClient from "@/components/GaleriaClient";
import { sanityFetch } from "@/lib/sanity";
import { galeriaQuery, ustawieniaQuery } from "@/lib/queries";
import type { ZdjecieGalerii, UstawieniaFirmy } from "@/lib/types";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    ustawienia = await sanityFetch<UstawieniaFirmy>(ustawieniaQuery);
  } catch {
    // fallback
  }
  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";
  return {
    title: "Galeria samochodów ślubnych — Bielsko-Biała",
    description:
      "Zobacz naszą flotę eleganckich samochodów do wyjęcia na ślub. Klasyki, limuzyny i auta premium dostępne w Bielsko-Białej i okolicach.",
    openGraph: {
      title: `Galeria samochodów ślubnych — ${nazwaFirmy} Bielsko-Biała`,
      description:
        "Zobacz naszą flotę eleganckich samochodów do wyjęcia na ślub.",
    },
  };
}

export default async function GaleriaPage() {
  let initialPhotos: ZdjecieGalerii[] = [];
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    [initialPhotos, ustawienia] = await Promise.all([
      sanityFetch<ZdjecieGalerii[]>(galeriaQuery),
      sanityFetch<UstawieniaFirmy>(ustawieniaQuery),
    ]);
  } catch {
    try { initialPhotos = await sanityFetch<ZdjecieGalerii[]>(galeriaQuery); } catch { }
  }

  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";

  return (
    <>
      {/* PAGE HEADER */}
      <div
        className="bg-wedding-near-black relative overflow-hidden"
        style={{
          paddingTop: "clamp(5rem, 12vw, 10rem)",
          paddingBottom: "clamp(3rem, 6vw, 6rem)",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23g)' opacity='0.06'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "400px 400px",
        }}
      >
        <div className="container-wedding">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-white opacity-30" aria-hidden="true" />
              <p className="text-label text-wedding-mid">Nasza flota</p>
            </div>
            <h1
              className="text-display-xl text-white mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Galeria
            </h1>
            <p className="text-body-lg text-wedding-mid max-w-xl">
              Kliknij zdjęcie, aby zobaczyć szczegóły i przejść do odpowiadającego pakietu cenowego.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* GALLERY */}
      <section className="section-padding" aria-labelledby="gallery-heading">
        <div className="container-wedding">
          <h2 id="gallery-heading" className="sr-only">Galeria samochodów</h2>
          <AnimatedSection>
            <GaleriaClient initialPhotos={initialPhotos} nazwaFirmy={nazwaFirmy} />
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-wedding-off-white" aria-labelledby="gallery-cta-heading">
        <div className="container-wedding">
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="block w-6 h-px bg-wedding-black" aria-hidden="true" />
                  <p id="gallery-cta-heading" className="text-label text-wedding-dark">
                    Zainteresowany?
                  </p>
                </div>
                <h2
                  className="text-display-md text-wedding-black"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Sprawdź nasz cennik
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <Link href="/cennik" className="btn-primary w-full sm:w-auto justify-center">Zobacz pakiety</Link>
                <Link href="/kontakt" className="btn-outline-dark w-full sm:w-auto justify-center">Skontaktuj się</Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
