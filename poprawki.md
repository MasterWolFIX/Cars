Stan obecny projektu wymaga gruntownej przebudowy warstwy frontendowej. Backend, integracja z Sanity CMS, architektura danych oraz komunikacja z CMS-em działają bardzo dobrze i nie są przedmiotem tego zadania. Problemem jest wyłącznie warstwa prezentacji, UX oraz jakość wykonania interfejsu użytkownika.

Obecna strona wygląda niedopracowanie i sprawia wrażenie wersji roboczej. Wiele elementów jest mało czytelnych, układ treści jest niespójny, a doświadczenie użytkownika nie odpowiada standardom nowoczesnej, komercyjnej strony dla branży premium. Nie oczekuję kosmetycznych poprawek. Oczekuję kompletnego redesignu interfejsu przy zachowaniu istniejącej logiki biznesowej i integracji z Sanity CMS.

Najważniejsze problemy wymagające rozwiązania:

1. Czytelność i prezentacja treści

* Wiele sekcji jest trudnych do odczytania.
* Brakuje odpowiedniej hierarchii wizualnej.
* Odstępy między elementami są niespójne.
* Treści często zlewają się ze sobą.
* Należy całkowicie przeprojektować układ sekcji i sposób prezentowania informacji.

2. Jakość wykonania UI

* Obecny wygląd nie sprawia wrażenia produktu premium.
* Komponenty wyglądają niespójnie.
* Brakuje charakterystycznego stylu wizualnego.
* Należy stworzyć spójny system projektowy obejmujący nagłówki, przyciski, formularze, karty, galerie i sekcje CTA.

3. Galeria i podgląd zdjęć (krytyczny problem)
   Po kliknięciu zdjęcia samochodu w galerii występują poważne błędy UX i UI:

* Wyświetlają się nachodzące na siebie okna/modalne widoki.
* Interfejs staje się nieczytelny.
* Zdjęcie nie jest prezentowane w przejrzysty sposób.
* Zamykanie podglądu działa niepoprawnie lub jest utrudnione.
* Całość sprawia wrażenie uszkodzonej funkcjonalności.

Należy całkowicie przebudować system podglądu zdjęć:

* Jeden modal na raz.
* Wyraźny przycisk zamknięcia.
* Zamykanie po kliknięciu poza zdjęciem.
* Obsługa klawisza Escape.
* Prawidłowe zarządzanie warstwami (z-index).
* Brak możliwości pojawiania się wielu okien jednocześnie.
* Profesjonalny lightbox wyglądający jak w nowoczesnych serwisach premium.

4. Responsywność (najwyższy priorytet)
   Każdy element strony musi zostać zweryfikowany pod kątem wszystkich rozdzielczości.

Projekt ma działać perfekcyjnie na:

* 360px
* 390px
* 768px
* 1024px
* 1440px+

Sprawdź:

* typografię,
* nawigację,
* galerie,
* formularze,
* przyciski,
* sekcje hero,
* karty ofertowe,
* spacing,
* wysokości sekcji,
* skalowanie obrazów.

Nie może występować:

* poziomy scroll,
* ucinanie treści,
* nachodzenie elementów,
* łamanie layoutu,
* problemy z menu mobilnym.

5. Kompletny redesign
   Nie poprawiaj obecnego projektu punktowo.

Przeanalizuj całą stronę i przeprojektuj ją od podstaw wizualnie:

* nowy układ sekcji,
* nowoczesny layout,
* lepsza typografia,
* bardziej premium wygląd,
* lepsze wykorzystanie przestrzeni,
* bardziej profesjonalne CTA,
* nowoczesne galerie,
* lepsze doświadczenie użytkownika.

Końcowy efekt powinien sprawiać wrażenie gotowego produktu komercyjnego stworzonego dla realnej firmy zajmującej się wynajmem luksusowych samochodów na śluby, a nie prototypu lub wersji demonstracyjnej.

Załóż, że backend i CMS są ukończone. Skup się wyłącznie na maksymalnym podniesieniu jakości frontendu, UX, responsywności i estetyki całego serwisu.
