import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import CennikClient from "@/components/CennikClient";
import { sanityFetch } from "@/lib/sanity";
import { pakietyQuery, ustawieniaQuery } from "@/lib/queries";
import type { PakietCennikowy, UstawieniaFirmy } from "@/lib/types";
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
    title: "Cennik wynajmu aut na śluby — Bielsko-Biała",
    description:
      "Sprawdź pakiety wynajmu samochodów ślubnych w Bielsko-Białej i okolicach. Przejrzyste ceny, różne pakiety godzinowe, kierowca w cenie.",
    openGraph: {
      title: `Cennik wynajmu aut na śluby — ${nazwaFirmy} Bielsko-Biała`,
      description:
        "Sprawdź pakiety wynajmu samochodów ślubnych w Bielsko-Białej i okolicach.",
    },
  };
}

export default async function CennikPage() {
  let initialPakiety: PakietCennikowy[] = [];
  try {
    initialPakiety = await sanityFetch<PakietCennikowy[]>(pakietyQuery);
  } catch {
    // Client will fetch on mount
  }

  return (
    <>
      {/* ── PAGE HEADER ── */}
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
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-white opacity-30" aria-hidden="true" />
              <p className="text-label text-wedding-mid">Nasze pakiety</p>
            </div>

            <h1
              className="text-display-xl text-white mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cennik
            </h1>

            <p className="text-body-lg text-wedding-mid max-w-xl">
              Wszystkie pakiety zawierają profesjonalnego kierowcę i dekorację auta.
              Ceny brutto, bez ukrytych opłat.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* ── PRICING GRID ── */}
      <section className="section-padding" aria-labelledby="pricing-heading">
        <div className="container-wedding">
          <h2 id="pricing-heading" className="sr-only">Lista pakietów cenowych</h2>
          <AnimatedSection>
            <CennikClient initialPakiety={initialPakiety} />
          </AnimatedSection>

          {/* Bottom note */}
          <AnimatedSection delay={200}>
            <div className="mt-16 pt-10 border-t border-wedding-light">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="block w-6 h-px bg-wedding-black" aria-hidden="true" />
                    <p className="text-label text-wedding-dark">Indywidualna oferta</p>
                  </div>
                  <p className="text-body-lg text-wedding-dark mb-6 leading-relaxed">
                    Każde wesele jest inne — jeśli masz szczególne wymagania
                    lub chcesz omówić niestandardowy pakiet, skontaktuj się z nami.
                    Chętnie przygotujemy ofertę szytą na miarę.
                  </p>
                  <Link href="/kontakt" className="btn-primary">
                    Zapytaj o wycenę
                  </Link>
                </div>

                {/* Quick facts */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {[
                    { fact: "Kierowca w cenie", detail: "Każdego pakietu" },
                    { fact: "Bez ukrytych opłat", detail: "Cena brutto" },
                    { fact: "80 km od Bielska-Białej", detail: "Obszar działania" },
                    { fact: "Elastyczne terminy", detail: "7 dni w tygodniu" },
                  ].map(({ fact, detail }) => (
                    <div key={fact} className="border border-wedding-light p-3 md:p-4">
                      <p className="text-body-sm font-medium text-wedding-black mb-0.5 leading-tight">{fact}</p>
                      <p className="text-body-sm text-wedding-mid">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Cross-link to gallery ── */}
      <section
        className="section-padding bg-wedding-off-white"
        aria-labelledby="gallery-cta-heading"
      >
        <div className="container-wedding">
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="block w-6 h-px bg-wedding-black" aria-hidden="true" />
                  <p id="gallery-cta-heading" className="text-label text-wedding-dark">
                    Nasz wybór aut
                  </p>
                </div>
                <h2
                  className="text-display-md text-wedding-black"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Poznaj nasze samochody
                </h2>
              </div>
              <Link href="/galeria" className="btn-outline-dark flex-shrink-0">
                Przejdź do galerii
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
