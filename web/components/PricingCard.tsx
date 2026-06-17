import Link from "next/link";
import type { PakietCennikowy } from "@/lib/types";

interface PricingCardProps {
  pakiet: PakietCennikowy;
  featured?: boolean;
}

export default function PricingCard({ pakiet, featured = false }: PricingCardProps) {
  return (
    <article
      className={`pricing-card flex flex-col h-full transition-all duration-300 ${
        featured
          ? "border-2 border-wedding-black shadow-lg"
          : "border border-wedding-light hover:border-wedding-charcoal hover:shadow-md"
      }`}
      id={`pakiet-${pakiet.slug}`}
      aria-label={`Pakiet ${pakiet.nazwa}`}
    >
      {/* Featured badge */}
      {featured && (
        <div
          className="bg-wedding-black text-white text-center py-2.5 px-4 mb-6"
          style={{
            /* Negative margins match the card padding so badge is flush with card edge */
            marginTop: "calc(clamp(1.25rem, 4vw, 2rem) * -1)",
            marginLeft: "calc(clamp(1.25rem, 4vw, 2rem) * -1)",
            marginRight: "calc(clamp(1.25rem, 4vw, 2rem) * -1)",
          }}
        >
          <span className="text-label" style={{ letterSpacing: "0.14em" }}>
            Najpopularniejszy
          </span>
        </div>
      )}

      {/* Header */}
      <div className={`${featured ? "" : "pt-0"} pb-6 mb-6 border-b border-wedding-light`}>
        <p className="text-label text-wedding-dark mb-3">Pakiet</p>
        <h3
          className="text-display-sm text-wedding-black mb-5"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {pakiet.nazwa}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-1 flex-wrap">
          <span
            className="pricing-price text-wedding-black"
            aria-label={`Cena: ${pakiet.cena} złotych`}
          >
            {pakiet.cena.toLocaleString("pl-PL")}
          </span>
          <span className="text-body-lg text-wedding-dark font-light">zł</span>
        </div>
        <p className="text-body-sm text-wedding-mid">brutto</p>
      </div>

      {/* Included items */}
      {pakiet.opisWlaczone && pakiet.opisWlaczone.length > 0 && (
        <div className="flex-grow mb-8">
          <p className="text-label text-wedding-dark mb-4">Co wchodzi w cenę</p>
          <ul className="flex flex-col gap-3" role="list">
            {pakiet.opisWlaczone.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-body-sm text-wedding-charcoal leading-relaxed"
              >
                <span
                  className="flex-shrink-0 mt-0.5 text-wedding-dark"
                  aria-hidden="true"
                >
                  {/* Simple checkmark dash */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1"/>
                    <path
                      d="M5 8l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA */}
      <div className="mt-auto">
        <Link
          href="/kontakt"
          className={featured ? "btn-primary w-full justify-center" : "btn-outline-dark w-full justify-center"}
          aria-label={`Zapytaj o pakiet ${pakiet.nazwa}`}
        >
          Zapytaj o pakiet
        </Link>
      </div>
    </article>
  );
}
