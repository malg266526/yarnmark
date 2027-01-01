# Dostępność (accessibility) – miejsca do poprawy

Stan na 2026-12-30.

## Jak to sprawdzone

- **Przeglądarka (Chromium):** `/home`, `/info-for-vendors`, `/statutes`, `/hall`, `/vendor/statute`, `/vendor/apply`, `/workshops/apply`, `/admin` (tylko logowanie), szerokość 1280px i telefon Pixel 7, język polski, wszystkie bandy włączone. Własny skrypt (nazwy kontrolek, `alt`, kontrast, rozmiary, `id`, nagłówki) i przejście klawiszem Tab (40 kroków) po `/home` i `/vendor/apply`.
- **Tylko w kodzie:** strony admina po zalogowaniu i edytor hali.
- **Nie sprawdzone:** prawdziwy czytnik ekranu, powiększenie 200%, tryb wysokiego kontrastu, przebieg błędów w formularzach, kontrast tekstu na zdjęciach.

Każda nowa lub zmieniona nazwa (`aria-label`, `alt`, komunikat) wymaga zatwierdzenia treści i tłumaczeń `pl` i `en`.

## Wysoki priorytet – nie da się użyć albo trudno

- [ ] **Brak widocznego fokusu na wspólnym `Button`** (`src/components/Button.tsx:8`, `:14`): `all: unset` kasuje obwódkę. Potwierdzone na flagach języka, przycisku „Menu” i rozwijaniu bocznego menu. Dotyczy też `CtaButton`. Poprawka w jednym miejscu: `:focus-visible` w obu.
- [ ] **Wybór lokalu w „Gdzie zjeść” to `div`** (`src/components/ImageButton.tsx:43`): nie da się go wybrać z klawiatury.

## Średni priorytet – czytnik ekranu i czytelność

### Nazwy kontrolek

- [x] Przycisk zamykania menu na telefonie nie ma nazwy (`Menu.tsx`, sam `Icon`). Wynik (2026-12-31): ma nazwę „Zwiń menu” / „Collapse menu”
- [ ] Pole „Dodatkowe informacje” nie ma etykiety, tylko `placeholder` (`WorkshopFormAdditionalInfoSection.tsx:21`)
- [x] Przycisk „Menu” na telefonie nie mówi, czy menu jest otwarte: brak `aria-expanded` (`Header.tsx:72`). Wynik (2026-12-31): dodane, test e2e w `tests/menu.spec.ts`

### Kontrast (wymagane 4,5:1)

- [ ] Ciemny tekst na zielonym w harmonogramie warsztatów: 3,74:1
- [ ] Oznaczenia stoisk C1–C3 na różowym w planie hali (`/info-for-vendors`): 4,12:1
- [ ] Wyszarzony blok biletów na telefonie (`#coreInfo`): 4,09:1. Wyłączone kontrolki są z tego wymogu zwolnione, ale ten blok to zwykły tekst

### Komunikaty

- [ ] Błędy formularzy nie są ogłaszane: `FormFieldError.tsx:9` nie ma `role="alert"`. Część pól ma już `aria-invalid` i `aria-describedby`

## Niski priorytet – porządki

- [ ] Brak linku „przejdź do treści” przed bocznym menu
- [ ] Ten sam tytuł karty („Krakoski Yarnmark”) na wszystkich podstronach
- [ ] `/hall` i `/info-for-vendors` nie mają `h1`; `/vendor/statute` przeskakuje z `h1` na `h3`
- [ ] Powtórzone `id`: `hall` ×2 (`ForVendorsPage.tsx:100`, `Hall.tsx:73`), `accordion_header` i `accordion_body` (`Accordion.tsx:72`, `:83`)
- [ ] `prefers-reduced-motion` obejmuje tylko płynne przewijanie (`reboot.ts:10`), nie animacje i przejścia

## Już w porządku

- Okna modalne korzystają z `react-modal`, które pilnuje fokusu (z kodu, nie sprawdzane w przeglądarce).
- Strzałki i kropki karuzeli w rejsie i After działają z klawiatury i mają nazwy.
- Filtry i przełączniki widoków w adminie mają `aria-pressed`.
- Wybór organizatorki, logotypy wystawców i nagłówek rozwijanego harmonogramu to prawdziwe przyciski.
