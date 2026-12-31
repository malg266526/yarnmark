# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Do zrobienia: wyłączone bandy

Analiza z 2026-12-28 (Chromium, wersja angielska, 7 szerokości od 320 do 1920px, przełączniki włączone tylko w teście). Bandy w kolejności wykonania, każdy krok osobno.

Do decyzji:

- [ ] Rejs i plebiscyt nie mają linku w menu: czy dodać?
- [ ] Adres i Instagram Bezogródka są w danych, ale się nie wyświetlają: pokazać (propozycja) czy usunąć?

### Gdzie zjeść (`#food`)

Pliki: `main-page/FoodBand.tsx`, `components/ImageButton.tsx`, `tests/food-band.spec.ts`.

- [ ] Telefon: kliknięcie lokalu przewija do przycisku kawiarni zamiast do opisu (`framedBoxRef` jest na złym elemencie); test e2e
- [ ] Przyciski `ImageButton` to `div`: obsługa klawiatury
- [ ] „Kawiarnia na hali” i „Bike Cafee” (literówka) wpisane w kodzie: przenieść do tłumaczeń, treść do zatwierdzenia
- [ ] AVIF logotypów nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność
- [ ] Przenieść do `bands/food/`, podzielić na style, dane i widok; test wizualny na telefonie
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

## Odłożone na później

- [ ] Stara cena i kod promocyjny: dalsze zmiany później
