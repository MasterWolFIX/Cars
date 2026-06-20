import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import KontaktClient from "@/components/KontaktClient";
import { sanityFetch } from "@/lib/sanity";
import { ustawieniaQuery } from "@/lib/queries";
import type { UstawieniaFirmy } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    ustawienia = await sanityFetch<UstawieniaFirmy>(ustawieniaQuery);
  } catch {
    // fallback
  }
  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";
  return {
    title: `Kontakt — Wynajem aut ślubnych Bielsko-Biała`,
    description:
      `Skontaktuj się z ${nazwaFirmy} — wynajem samochodów ślubnych w Bielsko-Białej. Telefon, e-mail, godziny kontaktu.`,
    openGraph: {
      title: `Kontakt — ${nazwaFirmy} Bielsko-Biała`,
      description:
        `Skontaktuj się z nami, aby zapytać o wynajem samochodu na ślub w Bielsko-Białej.`,
    },
  };
}

export default async function KontaktPage() {
  let initialData: UstawieniaFirmy | null = null;
  try {
    initialData = await sanityFetch<UstawieniaFirmy>(ustawieniaQuery);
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
              <p className="text-label text-wedding-mid">Jesteśmy do dyspozycji</p>
            </div>

            <h1
              className="text-display-xl text-white mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Kontakt
            </h1>

            <p className="text-body-lg text-wedding-mid max-w-xl">
              Odpowiadamy na każde zapytanie. Sprawdź nasz cennik przed kontaktem —
              chętnie omówimy szczegóły Waszego wyjątkowego dnia.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* ── CONTACT CONTENT ── */}
      <section className="section-padding" aria-labelledby="contact-heading">
        <div className="container-wedding">
          <h2 id="contact-heading" className="sr-only">Dane kontaktowe</h2>
          <AnimatedSection>
            <KontaktClient initialData={initialData} />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
