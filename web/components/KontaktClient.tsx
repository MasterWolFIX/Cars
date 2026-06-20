"use client";

import { useEffect, useState } from "react";
import { sanityFetch } from "@/lib/sanity";
import { ustawieniaQuery } from "@/lib/queries";
import type { UstawieniaFirmy } from "@/lib/types";

interface Props {
  initialData: UstawieniaFirmy | null;
}

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 4a1 1 0 011-1h2.5a1 1 0 01.9.55l1.1 2.2a1 1 0 01-.22 1.17L8.2 8c.9 1.8 2 3 3.8 3.8l1.08-1.08a1 1 0 011.17-.22l2.2 1.1a1 1 0 01.55.9V15a1 1 0 01-1 1C8.6 16 4 11.4 4 5.5V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="2.5" y="5" width="15" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M2.5 7l7.5 5 7.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 2a6 6 0 016 6c0 4-6 10-6 10S4 12 4 8a6 6 0 016-6z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M10 6v4.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="14.5" cy="5.5" r="1" fill="currentColor"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M17 3H3a1 1 0 00-1 1v13a1 1 0 001 1h7v-6H8V9h2V7.5A3.5 3.5 0 0113.5 4H16v3h-2c-.5 0-1 .4-1 1v1h3l-.5 3H13v6h4a1 1 0 001-1V4a1 1 0 00-1-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);

const MapPlaceholderIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path d="M28 6a16 16 0 0116 16c0 11-16 28-16 28S12 33 12 22A16 16 0 0128 6z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="28" cy="22" r="5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M8 48h40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3"/>
  </svg>
);

export default function KontaktClient({ initialData }: Props) {
  const [data, setData] = useState<UstawieniaFirmy | null>(initialData);

  useEffect(() => {
    sanityFetch<UstawieniaFirmy>(ustawieniaQuery)
      .then((d) => { if (d) setData(d); })
      .catch(() => {});
  }, []);

  const telefon = data?.telefon || "+48 600 000 000";
  const email = data?.email || "kontakt@autoslub.pl";
  const adres = data?.adres || "Bielsko-Biała i okolice";
  const godziny = data?.godzinyDzialania || "Pon–Ndz, 8:00–20:00";
  const instagram = data?.instagram;
  const facebook = data?.facebook;
  const mapEmbedUrl = data?.mapEmbedUrl;

  const contactItems = [
    {
      icon: <PhoneIcon />,
      label: "Telefon",
      content: (
        <a
          href={`tel:${telefon.replace(/\s/g, "")}`}
          className="text-wedding-black hover:text-wedding-charcoal transition-colors font-medium text-body-lg"
          aria-label={`Zadzwoń: ${telefon}`}
        >
          {telefon}
        </a>
      ),
    },
    {
      icon: <MailIcon />,
      label: "E-mail",
      content: (
        <a
          href={`mailto:${email}`}
          className="text-wedding-black hover:text-wedding-charcoal transition-colors font-medium text-body-lg overflow-wrap-anywhere"
          style={{ overflowWrap: "anywhere", wordBreak: "break-all" }}
          aria-label={`Napisz na: ${email}`}
        >
          {email}
        </a>
      ),
    },
    {
      icon: <LocationIcon />,
      label: "Obszar działania",
      content: <p className="text-wedding-black font-medium text-body-lg">{adres}</p>,
    },
    {
      icon: <ClockIcon />,
      label: "Godziny kontaktu",
      content: <p className="text-wedding-black font-medium text-body-lg">{godziny}</p>,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
      {/* Contact details */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <span className="block w-8 h-px bg-wedding-black" aria-hidden="true" />
          <p className="text-label text-wedding-dark">Dane kontaktowe</p>
        </div>

        <ul className="flex flex-col" role="list" aria-label="Dane kontaktowe">
          {contactItems.map(({ icon, label, content }) => (
            <li
              key={label}
              className="flex items-start gap-5 py-5 border-b border-wedding-light first:border-t"
            >
              <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-wedding-light text-wedding-dark rounded-sm mt-0.5">
                {icon}
              </div>
              <div className="min-w-0">
                <p className="text-label text-wedding-mid mb-1">{label}</p>
                {content}
              </div>
            </li>
          ))}
        </ul>

        {/* Social media */}
        {(instagram || facebook) && (
          <div className="mt-8 pt-8 border-t border-wedding-light">
            <p className="text-label text-wedding-dark mb-4">Znajdź nas</p>
            <div className="flex gap-3">
              {instagram && (
                <a
                  href={`https://instagram.com/${instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram: ${instagram}`}
                  className="w-11 h-11 border border-wedding-light flex items-center justify-center text-wedding-dark hover:border-wedding-black hover:text-wedding-black transition-all duration-200"
                >
                  <InstagramIcon />
                </a>
              )}
              {facebook && (
                <a
                  href={facebook.startsWith("http") ? facebook : `https://facebook.com/${facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Facebook: ${facebook}`}
                  className="w-11 h-11 border border-wedding-light flex items-center justify-center text-wedding-dark hover:border-wedding-black hover:text-wedding-black transition-all duration-200"
                >
                  <FacebookIcon />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map embed */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <span className="block w-8 h-px bg-wedding-black" aria-hidden="true" />
          <p className="text-label text-wedding-dark">Lokalizacja</p>
        </div>

        {mapEmbedUrl ? (
          <div className="w-full overflow-hidden border border-wedding-light" style={{ aspectRatio: "4/3" }}>
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "260px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokalizacja firmy na mapie"
            />
          </div>
        ) : (
          <div
            className="w-full bg-wedding-off-white border border-wedding-light flex flex-col items-center justify-center gap-5 text-wedding-mid"
            style={{ aspectRatio: "4/3", minHeight: "220px" }}
          >
            <div className="text-wedding-light">
              <MapPlaceholderIcon />
            </div>
            <div className="text-center px-6">
              <p
                className="text-display-sm text-wedding-charcoal mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Bielsko-Biała i okolice
              </p>
              <p className="text-body-sm text-wedding-mid">
                Obsługujemy region Podbeskidzia w promieniu 80 km
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
