import Link from "next/link";

interface HeroProps {
  imageSrc?: string;
  imageAlt?: string;
  nazwaFirmy?: string;
}

export default function Hero({ imageSrc, imageAlt = "Elegancki samochód ślubny", nazwaFirmy = "AutoŚlub" }: HeroProps) {
  const hasImage = Boolean(imageSrc);

  return (
    <section className="hero-section" aria-label="Sekcja powitalna">
      {/* Background */}
      <div className="hero-bg">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="eager"
            fetchPriority="high"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                "linear-gradient(160deg, #1c1c1a 0%, #2e2e2b 35%, #181816 70%, #0f0f0d 100%)",
            }}
            aria-hidden="true"
          />
        )}
        {/* Only add overlay when actual photo exists (avoid double darkening placeholder) */}
        {hasImage && <div className="hero-overlay" aria-hidden="true" />}
      </div>

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23g)' opacity='0.07'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "400px 400px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="hero-content animate-fade-in">
        {/* Eyebrow label */}
        <div className="hero-eyebrow flex items-center justify-center gap-3 mb-4 sm:mb-6">
          {/* Hide decorative lines on very small screens to prevent overflow */}
          <span className="hidden sm:block w-10 h-px bg-white opacity-40" />
          <p className="text-label text-white opacity-60 text-center">
            Wynajem aut na śluby &middot; Bielsko-Biała i okolice
          </p>
          <span className="hidden sm:block w-10 h-px bg-white opacity-40" />
        </div>

        <h1 className="text-display-xl text-white mb-4 sm:mb-6">
          Twój dzień,
          <br />
          <em>wyjątkowy samochód</em>
        </h1>

        <p
          className="hero-subtitle text-body-lg text-white mb-8 sm:mb-12 max-w-lg mx-auto"
          style={{ opacity: 0.75 }}
        >
          Elegancja i klasa na najważniejszy dzień Waszego życia.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center w-full max-w-xs sm:max-w-none mx-auto">
          <Link href="/cennik" className="btn-primary focus-light justify-center">
            Zobacz cennik
          </Link>
          <Link href="/galeria" className="btn-secondary focus-light justify-center">
            Galeria aut
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hero-scroll-indicator"
        aria-hidden="true"
      >
        <span className="text-label text-white" style={{ fontSize: "0.65rem" }}>
          Przewiń
        </span>
        <svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          className="text-white animate-bounce"
        >
          <path
            d="M8 4v16M2 14l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
