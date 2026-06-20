import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import AnimatedSection from "@/components/AnimatedSection";
import HomeGalleryClient from "@/components/HomeGalleryClient";
import { sanityFetch } from "@/lib/sanity";
import { galeriaPreviewQuery, ustawieniaQuery } from "@/lib/queries";
import type { ZdjecieGalerii, UstawieniaFirmy } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    ustawienia = await sanityFetch<UstawieniaFirmy>(ustawieniaQuery);
  } catch {
    // fallback
  }
  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";
  return {
    title: `${nazwaFirmy} — Wynajem aut na śluby | Bielsko-Biała`,
    description:
      "Elegancki wynajem samochodów na śluby i uroczystości w Bielsko-Białej i okolicach. Luksusowe auta z kierowcą, profesjonalna obsługa, niezapomniane wspomnienia.",
    openGraph: {
      title: `${nazwaFirmy} — Wynajem aut na śluby | Bielsko-Biała`,
      description:
        "Elegancki wynajem samochodów na śluby i uroczystości w Bielsko-Białej i okolicach.",
    },
  };
}

const atuty = [
  {
    num: "01",
    title: "Doświadczenie",
    desc: "Ponad 2 lat obsługi uroczystości ślubnych. Wiemy, jak ważny jest każdy szczegół.",
  },
  {
    num: "02",
    title: "Flota aut premium",
    desc: "Starannie dobrana kolekcja luksusowych samochodów — klasyki i nowoczesne limuzyny.",
  },
  {
    num: "03",
    title: "Bielsko-Biała i okolice",
    desc: "Obsługujemy region Podbeskidzia w promieniu 30 km od Bielsko-Białej.",
  },
];

const stats = [
  { num: "40+", label: "obsłużonych ślubów" },
  { num: "2", label: "lat doświadczenia" },
  { num: "5★", label: "ocena klientów" },
];

export default async function HomePage() {
  let initialPhotos: ZdjecieGalerii[] = [];
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    [initialPhotos, ustawienia] = await Promise.all([
      sanityFetch<ZdjecieGalerii[]>(galeriaPreviewQuery),
      sanityFetch<UstawieniaFirmy>(ustawieniaQuery),
    ]);
  } catch {
    // Continue with empty/null — client will fetch
    try { initialPhotos = await sanityFetch<ZdjecieGalerii[]>(galeriaPreviewQuery); } catch { }
  }

  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";

  return (
    <>
      {/* ── HERO ── */}
      <Hero nazwaFirmy={nazwaFirmy} />

      {/* ── OPIS FIRMY ── */}
      <section className="section-padding" aria-labelledby="about-heading">
        <div className="container-wedding">
          {/*
            Mobile: single column — text then stats below
            lg+:    two columns — text left, stats right
          */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-12 xl:gap-24 items-start">

            {/* Left: Text */}
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-6">
                <span className="block w-8 h-px bg-wedding-black" aria-hidden="true" />
                <p className="text-label text-wedding-dark">O nas</p>
              </div>
              <h2
                id="about-heading"
                className="text-display-lg text-wedding-black mb-6"
              >
                Wyjątkowe samochody
                <br />
                <em>na wyjątkowy dzień</em>
              </h2>
              <span className="divider" />
              <p className="text-body-lg text-wedding-dark mt-6 leading-relaxed max-w-lg">
                {nazwaFirmy} to firma z pasji do motoryzacji i pięknych ceremonii.
                Oferujemy wynajem eleganckich samochodów z doświadczonym kierowcą,
                profesjonalną dekoracją i pełnym wsparciem logistycznym
                w najważniejszym dniu Waszego życia.
              </p>
              <Link href="/galeria" className="btn-outline-dark mt-10 inline-flex">
                Galeria naszych aut →
              </Link>
            </AnimatedSection>

            {/* Right: Stats
                Mobile: 1 column vertical list to avoid cramped text wrapping
                sm (tablets): 3 items in a row
                lg (desktop): stacked vertically on the right side
            */}
            <AnimatedSection delay={150}>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-8 mt-4 lg:mt-2">
                {stats.map((stat) => (
                  <div key={stat.num} className="border-l-2 border-wedding-black pl-3 sm:pl-5 py-1">
                    <p
                      className="text-wedding-black"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 300,
                        /* Scales from ~1.125rem on 360px to 2.5rem on desktop */
                        fontSize: "clamp(1.125rem, 3.5vw, 2.5rem)",
                        lineHeight: 1,
                      }}
                    >
                      {stat.num}
                    </p>
                    <p className="text-body-sm text-wedding-dark mt-1 leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── ATUTY ── */}
      <section
        className="section-padding bg-wedding-off-white"
        aria-labelledby="advantages-heading"
      >
        <div className="container-wedding">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-wedding-dark" aria-hidden="true" />
              <p id="advantages-heading" className="text-label text-wedding-dark">
                Dlaczego my
              </p>
            </div>
            <h2 className="text-display-lg text-wedding-black mb-10 md:mb-12">
              Nasza przewaga
            </h2>
          </AnimatedSection>

          <div className="divide-y divide-wedding-light border-t border-wedding-light">
            {atuty.map((atut, i) => (
              <AnimatedSection key={atut.num} delay={i * 80}>
                <div className="flex gap-4 sm:gap-8 md:gap-12 py-7 sm:py-10 md:py-12 items-start">

                  {/* Decorative number — fixed width box, hides overflow safely */}
                  <div
                    className="flex-shrink-0 flex justify-end items-start"
                    style={{ width: "clamp(48px, 8vw, 120px)" }}
                    aria-hidden="true"
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 300,
                        /* Tightly tied to the container width */
                        fontSize: "clamp(2rem, 7vw, 5.5rem)",
                        lineHeight: 0.9,
                        color: "rgba(10, 10, 8, 0.09)",
                        display: "block",
                        userSelect: "none",
                      }}
                    >
                      {atut.num}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-0.5 sm:pt-1 md:pt-3">
                    <h3
                      className="text-display-sm text-wedding-black mb-2 sm:mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {atut.title}
                    </h3>
                    <p className="text-body-lg text-wedding-dark leading-relaxed">
                      {atut.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALERIA PREVIEW ── */}
      <section
        className="section-padding"
        aria-labelledby="gallery-preview-heading"
      >
        <div className="container-wedding">
          <AnimatedSection>
            {/*
              Mobile: tytuł + przycisk jeden pod drugim (flex-col)
              sm+:    obok siebie (flex-row), przycisk wyrównany do dołu nagłówka
            */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="block w-8 h-px bg-wedding-black" aria-hidden="true" />
                  <p className="text-label text-wedding-dark">Nasze auta</p>
                </div>
                <h2
                  id="gallery-preview-heading"
                  className="text-display-lg text-wedding-black"
                >
                  Galeria
                </h2>
              </div>
              <Link
                href="/galeria"
                className="btn-outline-dark flex-shrink-0 self-start sm:self-auto"
              >
                Zobacz wszystkie
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <HomeGalleryClient initialPhotos={initialPhotos} nazwaFirmy={nazwaFirmy} />
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA KONTAKT ── */}
      <section
        className="section-padding bg-wedding-near-black text-center relative overflow-hidden"
        aria-labelledby="cta-heading"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23g)' opacity='0.06'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "400px 400px",
        }}
      >
        <div className="container-wedding max-w-3xl mx-auto relative z-10">
          <AnimatedSection>
            {/* Eyebrow — linie po bokach ukryte na mobile żeby nie cisnąć */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
              <span className="hidden sm:block w-10 h-px bg-white opacity-20" aria-hidden="true" />
              <p className="text-label text-wedding-mid">Zarezerwuj termin</p>
              <span className="hidden sm:block w-10 h-px bg-white opacity-20" aria-hidden="true" />
            </div>

            <h2 id="cta-heading" className="text-display-xl text-white mb-6">
              Gotowi na<br />
              <em>wielki dzień?</em>
            </h2>

            <p className="text-body-lg text-wedding-mid mb-10 sm:mb-12 max-w-lg mx-auto">
              Skontaktuj się z nami, aby sprawdzić dostępność i omówić szczegóły.
              Odpowiadamy na każde zapytanie.
            </p>

            {/* CTA buttons — pełna szerokość na mobile, auto na sm+ */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-12">
              <Link
                href="/kontakt"
                className="btn-primary justify-center w-full sm:w-auto"
              >
                Skontaktuj się
              </Link>
              <Link
                href="/cennik"
                className="btn-secondary justify-center w-full sm:w-auto"
              >
                Zobacz cennik
              </Link>
            </div>

            {/* Phone CTA */}
            <a
              href="tel:+48600000000"
              className="inline-block text-white hover:text-wedding-light transition-colors duration-200 focus-light"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 300,
                fontSize: "clamp(1.25rem, 3vw, 1.875rem)",
                opacity: 0.5,
              }}
              aria-label="Zadzwoń: +48 600 000 000"
            >
              +48 600 000 000
            </a>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
