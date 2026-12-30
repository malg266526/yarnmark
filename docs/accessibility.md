# Dostępność (accessibility) – miejsca do poprawy

Stan na 2026-12-30.

## Jak to sprawdzone

- **Przeglądarka (Chromium):** `/home`, `/info-for-vendors`, `/statutes`, `/hall`, `/vendor/statute`, `/vendor/apply`, `/workshops/apply`, `/admin` (tylko logowanie), szerokość 1280px i telefon Pixel 7, język polski, wszystkie bandy włączone. Własny skrypt (nazwy kontrolek, `alt`, kontrast, rozmiary, `id`, nagłówki) i przejście klawiszem Tab (40 kroków) po `/home` i `/vendor/apply`.
- **Tylko w kodzie:** strony admina po zalogowaniu i edytor hali.
- **Nie sprawdzone:** prawdziwy czytnik ekranu, powiększenie 200%, tryb wysokiego kontrastu, przebieg błędów w formularzach, kontrast tekstu na zdjęciach.

Każda nowa lub zmieniona nazwa (`aria-label`, `alt`, komunikat) wymaga zatwierdzenia treści i tłumaczeń `pl` i `en`.

## Wysoki priorytet – nie da się użyć albo trudno

- [ ] **Brak widocznego fokusu na wspólnym `Button`** (`src/components/Button.tsx:8`, `:14`): `all: unset` kasuje obwódkę. Potwierdzone na flagach języka, przycisku „Menu” i rozwijaniu bocznego menu. Dotyczy też `CtaButton`. Poprawka w jednym miejscu: `:focus-visible` w obu.
- [ ] **Karty warsztatów to klikalne `div`** (`workshops/cards/RibbonCard.tsx:33`, `MobileRibbonCard.tsx:88`): nie da się otworzyć opisu z klawiatury.
- [ ] **Wybór lokalu w „Gdzie zjeść” to `div`** (`src/components/ImageButton.tsx:43`): jak wyżej.
- [x] **Niewidoczne elementy dostają fokus:**
  - linki na ukrytych slajdach karuzeli w rejsie i After (`src/components/carousels/Carouselge.tsx`),
  - przycisk zamykania w zamkniętym menu na telefonie (`src/components/header/Menu.tsx`),
  - z kodu: flagi w zwiniętym przełączniku języka (`src/components/LanguageSwitcher.tsx:41`, ukryte tylko przez `max-height: 0`).
- [x] **Przełącznik języka otwiera się tylko myszą** (`LanguageSwitcher.tsx:97`, klikalny `div`).
- [x] **`<html lang="en">` nigdy się nie zmienia** (`index.html:2`): po polsku czytnik ekranu czyta tekst z angielską wymową.

## Średni priorytet – czytnik ekranu i czytelność

### Nazwy kontrolek

- [ ] Techniczne nazwy wpisane w kodzie: `change_language_to_pl` / `en` (`LanguageSwitcher.tsx:111`, `:114`), `applicationFormPage` (`ForVendorsPage.tsx:77`), `applicationForm` (`VendorStatutePage.tsx:110`), `WorkshopModal` (`WorkshopModal.tsx:85`). Flagi języka zrobione (2026-12-30), reszta otwarta
- [x] Nazwy tylko po angielsku, poza tłumaczeniami: `prev button` / `next button` (`Dots.tsx:30`, `:38`), `go back` / `go next` (`MultiCarousel.tsx:140`, `:162`), `open tickets page` (`WorkshopModal.tsx:169`), `open workshops tickets` (`RibbonCard.tsx:52`, `MobileRibbonCard.tsx:160`)
- [ ] Przycisk zamykania menu na telefonie nie ma nazwy (`Menu.tsx`, sam `Icon`)
- [ ] Pole „Dodatkowe informacje” nie ma etykiety, tylko `placeholder` (`WorkshopFormAdditionalInfoSection.tsx:21`)
- [ ] Przycisk „Menu” na telefonie nie mówi, czy menu jest otwarte: brak `aria-expanded` (`Header.tsx:72`)

### Obrazki

- [x] Techniczne `alt`: `talk_icon` (`Footer.tsx:78`, ozdobny: pusty `alt`), `yarnmark_logo` (`Menu.tsx:202`), `bezogrodek_logo`, `hala_logo` (`FoodBand.tsx:116`, `:142`), `mapa_warsztaty` (`WorkshopsDesktopBand.tsx:71`, `WorkshopsScheduleMobileBand.tsx:56`)
- [x] Ozdobne zdjęcia z opisem po angielsku powinny mieć pusty `alt`: `WoolPicture.tsx:11`, `AfterBand.tsx`, `CruiseBand.tsx`
- [x] Mapy (rejs, warsztaty) to informacja, a `alt` jej nie przekazuje. Obraz w rejsie to ozdobne zdjęcie starych map (pusty `alt`); mapa warsztatów ma opis pl i en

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
- [ ] Powtórzone `id`: `info-section` ×13 na telefonie (`MobileRibbonCard.tsx:125`), `hall` ×2 (`ForVendorsPage.tsx:100`, `Hall.tsx:73`), `accordion_header` i `accordion_body` (`Accordion.tsx:72`, `:83`)
- [ ] `prefers-reduced-motion` obejmuje tylko płynne przewijanie (`reboot.ts:10`), nie animacje i przejścia
- [x] Małe obszary kliknięcia (poniżej 24px): link „Bielany - Kazimierz” w rejsie (15px wysokości), „link” w regulaminie wystawcy (23×16), linki w formularzu wystawcy (12–16px), boczne menu na telefonie (20px szerokości)

## Już w porządku

- Okna modalne korzystają z `react-modal`, które pilnuje fokusu (z kodu, nie sprawdzane w przeglądarce).
- Strzałki i kropki karuzeli w rejsie i After działają z klawiatury i mają nazwy.
- Filtry i przełączniki widoków w adminie mają `aria-pressed`.
- Wybór organizatorki, logotypy wystawców i nagłówek rozwijanego harmonogramu to prawdziwe przyciski.
