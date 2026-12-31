# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Do zrobienia: wyłączone bandy

Analiza z 2026-12-28 (Chromium, wersja angielska, 7 szerokości od 320 do 1920px, przełączniki włączone tylko w teście). Bandy w kolejności wykonania, każdy krok osobno.

Do decyzji:

- [ ] Rejs i plebiscyt nie mają linku w menu: czy dodać?
- [ ] Adres i Instagram Bezogródka są w danych, ale się nie wyświetlają: pokazać (propozycja) czy usunąć?

### Warsztaty (`#workshops`, `#schedule`)

Pliki: `bands/workshops/`, `MainPage.tsx` (tytuł na telefonie), `tests/workshops-band.spec.ts`.

- [x] „Kup bilet” na telefonie (`MobileRibbonCard.tsx`) i w oknie z opisem (`WorkshopModal.tsx`) prowadzi zawsze do ogólnego biletu `/2832`: użyć `workshop.ticketUrl`; test e2e
- [x] „Kup bilet” na karcie otwiera sklep i jednocześnie opis warsztatu: ma otwierać tylko sklep
- [x] Telefon: tytuł jest poza `#workshops`, więc link z menu go omija (jak wcześniej u wystawców)
- [x] Karty to klikalne `div`: obsługa klawiatury. Na telefonie `id="info-section"` powtarza się 13 razy. Wynik (2026-12-31): tytuł karty jest przyciskiem obejmującym całą kartę, `id` usunięte, testy e2e klawiatury
- [x] „Czego się nauczysz?”, „Co przynieść?”, „Prowadząca:” i „O prowadzącej:” wpisane w kodzie po polsku: przenieść do tłumaczeń, angielska treść do zatwierdzenia. Wynik (2026-12-31): w tłumaczeniach, angielska treść zatwierdzona
- [x] Zdjęcie `Kroopa2` ma 3888×5184px, a wyświetla się na 150px: mniejsze wersje
- [x] AVIF mapy sal nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność. Wynik (2026-12-30): już działa, `Picture` sam stawia AVIF pierwszy
- [x] Przenieść do `bands/workshops/`, wspólny komponent mapy, sortowanie godzin do `*Utils.ts` z testem jednostkowym
- [x] Test wizualny na telefonie
- [x] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest. Wynik (2026-12-31): już są w Vitest (`tests/scheduleUtils.spec.ts`, 5 testów)

### Gdzie zjeść (`#food`)

Pliki: `main-page/FoodBand.tsx`, `components/ImageButton.tsx`, `tests/food-band.spec.ts`.

- [ ] Telefon: kliknięcie lokalu przewija do przycisku kawiarni zamiast do opisu (`framedBoxRef` jest na złym elemencie); test e2e
- [ ] Przyciski `ImageButton` to `div`: obsługa klawiatury
- [ ] „Kawiarnia na hali” i „Bike Cafee” (literówka) wpisane w kodzie: przenieść do tłumaczeń, treść do zatwierdzenia
- [ ] AVIF logotypów nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność
- [ ] Przenieść do `bands/food/`, podzielić na style, dane i widok; test wizualny na telefonie
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

### Plebiscyt (`#goldenPretzel`)

Pliki: `bands/golden-pretzel/`, `tests/golden-pretzel-band.spec.ts`.

- [x] Rok w tytule z `FairEdition.upcomingEditionYear` przez `{{year}}` zamiast wpisanego 2026; poprawić `docs/edition-rollover-active.md`
- [x] Style z JSX do pliku stylów, kolor `#FFF8E1` do `theme`
- [x] Ikony precla, strzałek karuzeli i kawy pobierają się z `api.iconify.design`: trzymać je w projekcie
- [x] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest. Wynik (2026-12-31): band nie ma testów jednostkowych ani logiki do testowania; pokrywa go `tests/golden-pretzel-band.spec.ts`

## Odłożone na później

- [x] Format daty niespójny między pl i en. Wynik (2026-12-31): na stronie głównej „17 kwietnia 2027” i „17 April 2027”
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
