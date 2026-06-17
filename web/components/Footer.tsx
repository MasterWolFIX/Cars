"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { sanityFetch } from "@/lib/sanity";
import { ustawieniaQuery } from "@/lib/queries";
import type { UstawieniaFirmy } from "@/lib/types";

interface FooterProps {
  initialData?: UstawieniaFirmy | null;
}

const footerLinks = [
  { href: "/", label: "Strona główna" },
  { href: "/cennik", label: "Cennik" },
  { href: "/galeria", label: "Galeria" },
  { href: "/kontakt", label: "Kontakt" },
];

const HoverLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a
    href={href}
    className={`text-body-sm text-wedding-mid hover:text-white transition-colors duration-200 flex items-center gap-2 group ${className ?? ""}`}
  >
    <span className="block w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-all duration-200 flex-shrink-0" aria-hidden="true" />
    {children}
  </a>
);

export default function Footer({ initialData }: FooterProps) {
  const year = new Date().getFullYear();
  const [data, setData] = useState<UstawieniaFirmy | null>(initialData ?? null);

  useEffect(() => {
    sanityFetch<UstawieniaFirmy>(ustawieniaQuery)
      .then((d) => { if (d) setData(d); })
      .catch(() => {});
  }, []);

  const nazwaFirmy = data?.nazwaFirmy || "AutoŚlub";
  const telefon = data?.telefon || "+48 600 000 000";
  const email = data?.email || "kontakt@autoslub.pl";
  const godziny = data?.godzinyDzialania || "Pon–Ndz, 8:00–20:00";
  const adres = data?.adres || "Bielsko-Biała i okolice";
  const opis = data?.opisKrotki || "Wynajem eleganckich samochodów na śluby i uroczystości. Twój wyjątkowy dzień zasługuje na wyjątkowy samochód.";
  const instagram = data?.instagram;
  const facebook = data?.facebook;

  const telefonHref = `tel:${telefon.replace(/\s/g, "")}`;
  const emailHref = `mailto:${email}`;

  return (
    <footer className="bg-wedding-near-black text-wedding-mid">
      <div className="container-wedding pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pb-12 border-b border-wedding-charcoal">
          {/* Brand */}
          <div>
            <p
              className="text-white mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(1.375rem, 3vw, 1.875rem)",
                lineHeight: 1.2,
              }}
            >
              {nazwaFirmy}
            </p>
            <p className="text-body-sm leading-relaxed max-w-xs mb-6">{opis}</p>
            {/* Social links */}
            {(instagram || facebook) && (
              <div className="flex items-center gap-4 mt-4">
                {instagram && (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-wedding-mid hover:text-white transition-colors duration-200"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                )}
                {facebook && (
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="text-wedding-mid hover:text-white transition-colors duration-200"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  </a>
                )}
              </div>
            )}
            <span className="block w-10 h-px bg-wedding-charcoal mt-6" />
          </div>

          {/* Navigation */}
          <div>
            <p className="text-label text-wedding-mid mb-5">Nawigacja</p>
            <ul className="flex flex-col gap-3" role="list">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-wedding-mid hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="block w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-all duration-200 flex-shrink-0" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-label text-wedding-mid mb-5">Kontakt</p>
            <div className="flex flex-col gap-3">
              <HoverLink href={telefonHref}>{telefon}</HoverLink>
              <HoverLink href={emailHref}>
                <span style={{ overflowWrap: "anywhere", wordBreak: "break-all" }}>{email}</span>
              </HoverLink>
              <p className="text-body-sm text-wedding-dark mt-1">{godziny}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-body-sm text-wedding-dark">
            &copy; {year} {nazwaFirmy}. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-body-sm text-wedding-dark">{adres}</p>
        </div>
      </div>
    </footer>
  );
}
