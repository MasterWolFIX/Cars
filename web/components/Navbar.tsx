"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Strona główna" },
  { href: "/cennik", label: "Cennik" },
  { href: "/galeria", label: "Galeria" },
  { href: "/kontakt", label: "Kontakt" },
];

interface NavbarProps {
  nazwaFirmy?: string;
}

export default function Navbar({ nazwaFirmy = "AutoŚlub" }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const isHomePage = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen || !isHomePage
          ? "bg-white border-b border-wedding-light"
          : "bg-transparent"
      }`}
    >
      <nav className="container-wedding" aria-label="Nawigacja główna">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-xl md:text-2xl font-light tracking-wide focus-visible:outline-2"
            style={{
              fontFamily: "var(--font-display)",
              color: scrolled || isOpen || !isHomePage ? "var(--color-black)" : "#ffffff",
              transition: "color 300ms ease",
            }}
          >
            {nazwaFirmy}
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="nav-link"
                  style={{
                    color: scrolled || !isHomePage ? "var(--color-black)" : "#ffffff",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center gap-[5px] w-11 h-11 items-center focus-visible:outline-2"
            style={{
              color: scrolled || isOpen || !isHomePage ? "var(--color-black)" : "#ffffff",
              transition: "color 300ms ease",
            }}
          >
            <span
              className={`hamburger-line ${
                isOpen ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span className={`hamburger-line ${isOpen ? "opacity-0" : ""}`} />
            <span
              className={`hamburger-line ${
                isOpen ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden bg-white border-t border-wedding-light transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <ul className="container-wedding py-2 flex flex-col" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="flex items-center min-h-[52px] px-0 py-3 text-body-md text-wedding-black font-medium border-b border-wedding-light last:border-0 hover:pl-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-wedding-black focus-visible:outline-offset-2"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
