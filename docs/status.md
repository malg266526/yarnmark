# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Do zrobienia: wyłączone bandy

Analiza z 2026-12-28 (Chromium, wersja angielska, 7 szerokości od 320 do 1920px, przełączniki włączone tylko w teście). W rejsie i After obejrzany jest tylko pierwszy slajd, pozostałe są zmierzone. Bandy w kolejności wykonania, każdy krok osobno.

Do decyzji:

- [ ] Rejs i plebiscyt nie mają linku w menu: czy dodać?
- [ ] Adres i Instagram Bezogródka są w danych, ale się nie wyświetlają: pokazać (propozycja) czy usunąć?
- [x] Nieużywane teksty `foodBand.bistroblonia`, `grandeAppetito`, `lookHere` i `checkMenu`: usunąć (propozycja)? Decyzja (2026-12-30): usunięte
- [x] Czy rejs jest jeszcze planowany? Jeśli nie, usunąć band zamiast go poprawiać. Decyzja (2026-12-30): rejs zostaje za przełącznikiem

### Warsztaty (`#workshops`, `#schedule`)

Pliki: `main-page/workshops/`, `MainPage.tsx` (tytuł na telefonie), `tests/workshops-band.spec.ts`.

- [ ] „Kup bilet” na telefonie (`MobileRibbonCard.tsx`) i w oknie z opisem (`WorkshopModal.tsx`) prowadzi zawsze do ogólnego biletu `/2832`: użyć `workshop.ticketUrl`; test e2e
- [ ] „Kup bilet” na karcie otwiera sklep i jednocześnie opis warsztatu: ma otwierać tylko sklep
- [ ] Telefon: tytuł jest poza `#workshops`, więc link z menu go omija (jak wcześniej u wystawców)
- [ ] Karty to klikalne `div`: obsługa klawiatury. Na telefonie `id="info-section"` powtarza się 13 razy
- [ ] „Czego się nauczysz?”, „Co przynieść?”, „Prowadząca:” i „O prowadzącej:” wpisane w kodzie po polsku: przenieść do tłumaczeń, angielska treść do zatwierdzenia
- [ ] Zdjęcie `Kroopa2` ma 3888×5184px, a wyświetla się na 150px: mniejsze wersje
- [ ] AVIF mapy sal nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność
- [ ] Przenieść do `bands/workshops/`, wspólny komponent mapy, sortowanie godzin do `*Utils.ts` z testem jednostkowym
- [ ] Test wizualny na telefonie
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

### Rejs (`#cruise`) i After (`#after`)

Pliki: `bands/cruise/`, `bands/after/`, `bands/carousel-band/`, `components/carousels/Carouselge.tsx`. Wspólna karuzela, więc robić razem.

- [x] Testy wizualne obu bandów (teraz ich nie ma) (`tests/cruise-band.spec.ts`, `tests/after-band.spec.ts`, pierwszy slajd)
- [x] Karuzela: strzałki i kropki mają działać z klawiatury
- [x] Karuzela: usunąć `console.info`, który wypisuje się przy każdym renderze
- [x] Zdjęcia After: ok. 5,2 MB w AVIF, sam `entry-ticket` 2,9 MB. Mniejsze wersje i `loading="lazy"`
- [x] After przy 320px: slajd z biletami przewija się wewnątrz karty (o 12px), tekst ma się mieścić
- [x] Tytuły bandów jako `h2`; w rejsie jedynym nagłówkiem jest „Trasa:”
- [x] Ceny (130 zł, 80 zł), godziny i miejsce rejsu przenieść z komponentów do konfiguracji
- [x] Sprawdzić, czy bandy mają testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest Wynik (2026-12-30): brak testów jednostkowych, nie ma czego przenosić

### Gdzie zjeść (`#food`)

Pliki: `main-page/FoodBand.tsx`, `components/ImageButton.tsx`, `tests/food-band.spec.ts`.

- [ ] Telefon: kliknięcie lokalu przewija do przycisku kawiarni zamiast do opisu (`framedBoxRef` jest na złym elemencie); test e2e
- [ ] Przyciski `ImageButton` to `div`: obsługa klawiatury
- [ ] „Kawiarnia na hali” i „Bike Cafee” (literówka) wpisane w kodzie: przenieść do tłumaczeń, treść do zatwierdzenia
- [ ] AVIF logotypów nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność
- [ ] Przenieść do `bands/food/`, podzielić na style, dane i widok; test wizualny na telefonie
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

### Plebiscyt (`#goldenPretzel`)

Pliki: `bands/GoldenPretzelBand.tsx`, `tests/golden-pretzel-band.spec.ts`.

- [ ] Rok w tytule z `FairEdition.upcomingEditionYear` przez `{{year}}` zamiast wpisanego 2026; poprawić `docs/edition-rollover-active.md`
- [ ] Style z JSX do pliku stylów, kolor `#FFF8E1` do `theme`
- [ ] Ikony precla, strzałek karuzeli i kawy pobierają się z `api.iconify.design`: trzymać je w projekcie
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

## Odłożone na później

- [ ] Format daty niespójny między pl i en
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
