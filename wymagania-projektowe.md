# Wymagania projektowe — Strona internetowa firmy wynajmu aut na śluby

## 1. Cel i zakres projektu

Strona informacyjna dla firmy zajmującej się wynajmem samochodów na śluby. Cztery podstrony:

- **Strona główna** — wprowadzenie, oferta w skrócie, zachęta do przejścia do cennika/galerii/kontaktu
- **Cennik** — rozpisane pakiety/ceny wynajmu
- **Galeria** — zdjęcia dostępnych aut z podpisami
- **Kontakt** — dane kontaktowe, formularz lub link do kontaktu (telefon/mail/social media)

Grupa docelowa: narzeczeni planujący ślub, w większości przeglądający stronę z telefonu (priorytet: mobile).

---

## 2. Stack technologiczny

| Element | Technologia |
|---|---|
| Framework | Next.js (App Router), `output: 'export'` — statyczny eksport |
| Styling | Tailwind CSS |
| CMS | Sanity (plan darmowy) |
| Klient danych | `@sanity/client` |
| Obrazy | `@sanity/image-url` (CDN obrazków Sanity, NIE `next/image`, bo brak działającego serwera) |
| Sitemap | `next-sitemap` (lub generowany ręcznie) |
| Hosting strony | Statyczne pliki wgrywane przez FTP (np. domenomania.pl) |
| Hosting panelu CMS | `*.sanity.studio` (deploy komendą `sanity deploy`, niezależnie od hostingu strony) |

### Wymagana instalacja lokalna (do developmentu)
- Node.js (najnowsza wersja LTS)
- npm (lub pnpm/yarn)
- Sanity CLI (`npm install -g sanity` lub przez `npx`)
- Edytor kodu (VS Code lub podobny)
- Klient FTP (np. FileZilla) do wgrywania builda na hosting

### Inicjalizacja projektu
```
npx create-next-app@latest --typescript --tailwind --app
npm create sanity@latest
npm install @sanity/client @sanity/image-url
npm install -D next-sitemap
```

---

## 3. Architektura danych i aktualizacji (ważne — przeczytać przed kodowaniem)

- Strona jest **statycznym eksportem** — brak działającego serwera Node.js na hostingu.
- Treść (cennik, galeria) jest pobierana z Sanity **w dwóch momentach**:
  1. **W trakcie builda** (`next build`) — dane są "wypalane" do statycznego HTML. To zapewnia, że treść jest widoczna od razu dla SEO/crawlerów, bez czekania na JavaScript.
  2. **W przeglądarce użytkownika** (komponent kliencki, `'use client'` + `useEffect`) — po wczytaniu strony komponent dociąga najnowsze dane z API Sanity i nadpisuje treść, jeśli coś się zmieniło od ostatniego builda. Dzięki temu odwiedzający zawsze widzi aktualną treść, nawet bez ponownego builda/wgrania na hosting.
- Panel admina (Sanity Studio) jest **całkowicie osobnym projektem/deployem** od strony głównej — nie wgrywa się go przez FTP, deployuje się komendą `sanity deploy` z lokalnego komputera, lądując na `*.sanity.studio`.
- Po zmianie treści przez klienta strona **automatycznie** pokaże nowe dane (przez fetch w przeglądarce) — ręczny rebuild + FTP jest potrzebny tylko gdy chcemy, żeby zmiana była też "wypalona" w statycznym HTML dla SEO (np. raz na jakiś czas, nie przy każdej zmianie).

---

## 4. Wymagania designu — styl wizualny

**Paleta: czarno-biała.** Ale uwaga — ma to wyglądać elegancko i premium (branża ślubna = prestiż, klasa, spokój), a nie jak generyczny, "AI-domyślny" design. Konkretnie unikać:
- Domyślnego kremowego tła z serify i terakotowym akcentem
- Domyślnego prawie-czarnego tła z jednym neonowym akcentem (acid-green/vermilion)
- Sztywnego, gazetowego layoutu z cienkimi liniami i ostrymi kolumnami "bo tak zawsze wygląda AI-design"

Zamiast tego:
- Czarno-biel ma być **wykorzystana świadomie** — np. duże, oddychające białe przestrzenie, mocny czarny jako akcent na kluczowych elementach (przyciski CTA, nagłówki), zdjęcia aut jako jedyny "kolor" na stronie (zdjęcia w pełnym kolorze, reszta strony czarno-biała — to da naturalny, elegancki kontrast bez dokładania sztucznych akcentów).
- Typografia: jedna charakterystyczna czcionka display do nagłówków (np. elegancki serif lub wyrazisty sans-serif o dużym kontraście kresek — coś, co kojarzy się z zaproszeniami ślubnymi/luksusem), druga, neutralna czcionka do treści. Skala typograficzna konsekwentna w całym projekcie.
- Sygnaturowy element strony głównej: duże, pełnoekranowe zdjęcie/hero auta w czerni i bieli (albo w kolorze, jeśli reszta strony jest mono) z eleganckim nagłówkiem — to ma być "the thesis" strony, pierwsze co widzi użytkownik.
- Dostępność: widoczny fokus klawiaturowy na elementach interaktywnych, respektowanie `prefers-reduced-motion` (animacje wyłączone/ograniczone dla osób które tego sobie życzą w systemie).
- Restraint — jeden mocny, zapamiętywalny element (np. duże zdjęcie hero, albo nietypowy układ galerii), reszta strony spokojna i zdyscyplinowana. Nie mnożyć ozdobników.

---

## 5. Responsywność / Skalowalność — NAJWYŻSZY PRIORYTET

Strona **musi wyglądać i działać bezbłędnie na każdym urządzeniu** — telefon, tablet, laptop, duży monitor. To jest priorytet numer jeden tego projektu, ponad wszystkim innym.

Konkretne wymagania:
- **Podejście mobile-first** — projektowanie i pisanie CSS zaczyna się od układu mobilnego (Tailwind: bazowe klasy bez prefiksu = mobile, potem `md:`, `lg:`, `xl:` dla większych ekranów).
- Testowanie na minimum tych szerokościach: 360px (mały telefon), 390px (typowy telefon), 768px (tablet), 1024px (mały laptop), 1440px+ (desktop).
- **Obrazy responsywne** — wykorzystanie parametrów Sanity CDN (`?w=...&auto=format`) do serwowania różnych rozmiarów zdjęć zależnie od urządzenia (`srcset`/`sizes`), żeby telefon nie ściągał zdjęcia w rozdzielczości 4K.
- Nawigacja: pełne menu na desktopie, menu typu "hamburger" na mobile, z dużymi, łatwymi do kliknięcia kciukiem elementami (min. 44x44px touch target).
- Tekst i layout nie mogą się "łamać" przy żadnej szerokości — testować specjalnie długie nazwy pakietów cenowych, długie podpisy zdjęć.
- Galeria: grid, który płynnie przechodzi z 1 kolumny (mobile) → 2 kolumny (tablet) → 3-4 kolumny (desktop).
- Brak poziomego scrolla na żadnej szerokości ekranu.
- Szybkość ładowania: strona statyczna + zoptymalizowane obrazy = priorytet dla dobrych wskaźników Core Web Vitals (LCP, CLS, INP), szczególnie ważne na słabszych połączeniach mobilnych.
- Formularz kontaktowy / przyciski CTA muszą być wygodne do wypełnienia/kliknięcia na ekranie dotykowym.

---

## 6. Wymagania funkcjonalne per podstrona

### Strona główna
- Hero (duże zdjęcie/nagłówek + CTA "Zobacz cennik" / "Zobacz galerię")
- Krótki opis firmy/oferty
- Wyróżnione 2-3 najważniejsze atuty (np. doświadczenie, liczba aut, obszar działania)
- Skrót galerii (kilka zdjęć) z linkiem "Zobacz więcej"
- Sekcja kontaktowa/CTA na końcu strony

### Cennik
- Lista pakietów/cen (pobierana z Sanity, render statyczny + odświeżenie klienckie)
- Przy każdym pakiecie: nazwa, cena, co wchodzi w cenę (godziny, kierowca, dekoracja, limit km), miniaturka zdjęcia odpowiadającego auta
- Link/odnośnik do konkretnego zdjęcia w galerii (cross-linking)

### Galeria
- Grid zdjęć aut z podpisami (model, kolor, krótki opis)
- Każde zdjęcie może mieć odnośnik "ten model — sprawdź cennik" prowadzący do odpowiedniego pakietu w cenniku
- Lightbox/powiększenie zdjęcia po kliknięciu (opcjonalnie, ale podnosi jakość UX)

### Kontakt
- Dane kontaktowe (telefon, e-mail, social media)
- Mapa/lokalizacja (opcjonalnie, jeśli firma ma siedzibę/obszar działania)
- Prosty formularz kontaktowy lub bezpośrednie linki (tel:, mailto:)

---

## 7. Struktura treści w Sanity (typy dokumentów / schema)

- **Pakiet cenowy** (`pakietCennikowy`): nazwa, cena, opis/co wchodzi w cenę, zdjęcie powiązane, kolejność wyświetlania
- **Zdjęcie galerii** (`zdjecieGalerii`): obraz, podpis, kategoria/model auta, tekst alternatywny (alt), powiązany pakiet cenowy (referencja)
- **Dane firmy / kontakt** (`ustawieniaFirmy`): nazwa firmy, telefon, e-mail, adres, linki social media, godziny działania

---

## 8. SEO

- `generateMetadata` na każdej podstronie — unikalny tytuł i opis (z uwzględnieniem nazwy miasta/regionu działania firmy)
- Dane strukturalne JSON-LD typu `LocalBusiness`/`Service`
- Alt-texty zdjęć wypełniane przez pole w Sanity (nie pozostawiać puste)
- `sitemap.xml` i `robots.txt` wygenerowane (np. przez `next-sitemap`)
- Open Graph tagi (tytuł, opis, obraz) — istotne przy udostępnianiu linku na Facebooku/Messengerze

---

## 9. Wdrożenie

1. `next build` (generuje statyczny eksport)
2. Wgranie zawartości folderu eksportu przez FTP na hosting (domenomania.pl)
3. Osobno: `sanity deploy` z folderu Studio → panel dostępny pod `*.sanity.studio`
4. W panelu Sanity (sanity.io/manage) dodanie domeny strony do listy CORS origins
5. Zaproszenie klienta jako użytkownika/edytora w projekcie Sanity (mailowo)

---

## 10. Checklist końcowy przed oddaniem projektu

- [ ] Strona działa i wygląda dobrze na min. 5 różnych szerokościach ekranu (360px–1440px+)
- [ ] Brak poziomego scrolla na żadnym ekranie
- [ ] Wszystkie zdjęcia mają wypełnione alt-texty
- [ ] Cennik i galeria pobierają aktualne dane z Sanity (sprawdzić zmianę w panelu → odświeżenie strony)
- [ ] Panel Sanity Studio wdrożony i dostępny pod `*.sanity.studio`
- [ ] Klient ma dane logowania do panelu i wie jak z niego korzystać
- [ ] `sitemap.xml`, `robots.txt`, metadane SEO obecne na każdej podstronie
- [ ] Strona wgrana na docelowy hosting i działa pod właściwą domeną
- [ ] Formularz/dane kontaktowe działają poprawnie (testowy mail/telefon)
- [ ] Animacje respektują `prefers-reduced-motion`, elementy interaktywne mają widoczny fokus klawiaturowy