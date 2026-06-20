import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { sanityFetch } from "@/lib/sanity";
import { ustawieniaQuery } from "@/lib/queries";
import type { UstawieniaFirmy } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    ustawienia = await sanityFetch<UstawieniaFirmy>(ustawieniaQuery);
  } catch {
    // fallback to defaults
  }
  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://twoja-domena.pl"
    ),
    title: {
      default: `${nazwaFirmy} — Wynajem aut na śluby | Bielsko-Biała`,
      template: `%s | ${nazwaFirmy}`,
    },
    description:
      "Elegancki wynajem samochodów na śluby i uroczystości w Bielsko-Białej i okolicach. Luksusowe auta z kierowcą, profesjonalna obsługa, niezapomniane wspomnienia.",
    keywords: [
      "wynajem auta na ślub",
      "samochód ślubny Bielsko-Biała",
      "auto do ślubu Bielsko-Biała",
      "limuzyna na ślub",
      "wynajem samochodu wesele Podbeskidzie",
    ],
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: nazwaFirmy,
      title: `${nazwaFirmy} — Wynajem aut na śluby | Bielsko-Biała`,
      description:
        "Elegancki wynajem samochodów na śluby i uroczystości w Bielsko-Białej i okolicach.",
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let ustawienia: UstawieniaFirmy | null = null;
  try {
    ustawienia = await sanityFetch<UstawieniaFirmy>(ustawieniaQuery);
  } catch {
    // fallback to defaults
  }

  const nazwaFirmy = ustawienia?.nazwaFirmy || "AutoŚlub";
  const telefon = ustawienia?.telefon || "+48600000000";
  const email = ustawienia?.email || "kontakt@autoslub.pl";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: nazwaFirmy,
    description:
      `Wynajem eleganckich samochodów na śluby i uroczystości w Bielsko-Białej i okolicach.`,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://twoja-domena.pl",
    telephone: telefon.replace(/\s/g, ""),
    email: email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bielsko-Biała",
      addressCountry: "PL",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 49.8225,
        longitude: 19.0444,
      },
      geoRadius: "80000",
    },
    priceRange: "$$",
    openingHours: "Mo-Su 08:00-20:00",
  };

  return (
    <html lang="pl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar nazwaFirmy={ustawienia?.nazwaFirmy} />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer initialData={ustawienia} />
      </body>
    </html>
  );
}
