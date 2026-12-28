# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Zakończone

- [x] Config edycji: katalog `src/edition/` usunięty, tryb `'active' | 'archive'`, edycja IV, kwiecień 2027
- [x] Band zaproszenia (`InvitationCard`)
- [x] Band nawigacji (`bands/NavigationBand.tsx`)

## Zakończone: band biletów (`src/pages/main-page/bands/ticket/`)

W commicie `d6dcad3 tickets promo price`:

- [x] Wyłączony przycisk „Kup bilet” się nie trzęsie
- [x] Zapamiętywanie kliknięcia w hooku `useBuyTicketVisited`
- [x] Ceny w `ticketsConfig.ts` (`regular: 32`, `promo: 28`, `promoEnabled`), klucz `tickets.priceAmount`, fixture `setTicketPrices`

W commicie `568cbcc tickets refactor`:

- [x] „Kup bilet” jest linkiem do `TICKETS_URL`, gdy sprzedaż jest włączona, i przyciskiem `disabled`, gdy jest wyłączona
- [x] Usunięte `aria-label="buy_ticket"` i `aria-label="instagram"`
- [x] Poprawione literówki w `pl.tsx`: „wstępu”, „wejściu”, „będą” (2x)

W commicie `2e52123 tickets band - button fix`:

- [x] Przechylenie „Kup bilet” o ok. 6° u osób, które już kliknęły: `animation-name: none` zamiast `paused`, gdy przycisk nie ma się trząść
- [x] Test e2e na przechylenie w `tests/tickets-toggles.spec.ts`

W commitach `430cf28`, `c1edf55` i `792a6b4` (typecheck, lint, testy jednostkowe i e2e przechodzą):

- [x] `tickets.onlineDeadline`: ta sama data w obu językach (16.04 / April 16)
- [x] `tickets.onlineDeadline`: data z `FairEdition.onlineSalesDeadline` przez `datetime` (jak w `docs/edition-rollover.md`)
- [x] `tickets.gadgetGuaranteed`: rok z `FairEdition.upcomingEditionYear` przez `{{year}}`
- [x] „Hala 100-lecia KS Cracovia” (klucz `welcomeBand.where`) i „Yarnmark” (klucz `tickets.eventName`) na karcie z tłumaczeń
- [x] Karta: `TICKET_CARD_WIDTH` + `min-height` zamiast sztywnego `height` (pomiar: bez przepełnień, wygląd identyczny)
- [x] `TicketOrderTypography`: `line-height: 2` (te same 40px dla `md`, bez tokenu odstępu)
- [x] Test wizualny `tests/tickets-band.spec.ts` (Chromium i Firefox, desktop)
- [x] Tło bandu na komputerze z `BackgroundColors.ticketBandDesktop` zamiast `color="white"`

## Do zrobienia: band wystawców (`#vendors`)

Analiza z 2026-12-28. Pliki: `bands/vendors/VendorsBand.tsx` (tytuł i tło), `bands/vendors/VendorsList.tsx`, `bands/vendors/useVendorLogoTooltip.ts`, `useAssignedStandVendors.ts`, `tests/vendors-band.spec.ts`.

Błędy:

- [x] Test wizualny `tests/vendors-band.spec.ts`: względne adresy logotypów w danych testowych i zrzuty nagrane od nowa (wcześniej zapisane były zepsute obrazki)
- [x] Telefon: tytuł „Wystawcy” i lista są w jednym elemencie `id="vendors"`, więc link z menu pokazuje tytuł
- [x] Telefon: lista wystawców pobiera się z API raz. `usePhone` i `useTablet` od pierwszego renderu znają szerokość okna (commit `01b5836`), a liczbę zapytań sprawdza osobny test w `tests/vendors-band.spec.ts`, który działa też na GitHubie
- [x] Tryb `archive`: tytuł bandu i przycisk w nawigacji pokazują „Wystawcy 2026” (`EDITION_TITLE_OPTIONS`), jak w `docs/edition-rollover.md`

Do decyzji:

- [x] Pusta lista lub błąd API: zostaje tak, jak jest (sam tytuł i puste tło), decyzja z 2026-12-28
- [x] Nazwa wystawcy była widoczna tylko po najechaniu myszą. Decyzja (2026-12-28): dymek zostaje, ale pokazuje się też po kliknięciu logo i po ustawieniu na nim fokusówki klawiatury; znika, gdy kursor zejdzie z logo lub gdy logo straci fokus. Logo to od teraz fokusowalny przycisk (współdzielony `Button`), a jego nazwą jest nazwa sklepu

Porządki:

- [x] Logotypy ładowały się od razu, choć band jest nisko na stronie: `Picture` ma opcjonalny `loading` (przekazywany na `img`), logo wystawców dostaje `loading="lazy"`; test `lazy-loads vendor logos when the band is reached` sprawdza atrybut i załadowanie obojga logo po zjechaniu do bandu (testów „żadnego żądania przed zjechaniem” nie da się zrobić stabilnie, bo przeglądarki pobierają leniwe obrazy z wyprzedzeniem zależnym od połączenia)
- [x] `VendorsList.tsx`: odstępy zamienione na `RedesignSpacings.lg` i `RedesignSpacings.sm` (te same wartości; `padding` telefonu też na tokenach); `Grid` nie jest eksportowany
- [x] Wydzielony komponent `bands/VendorsBand.tsx`: obie wersje tytułu i tła, na telefon i komputer, są poza `MainPage` (commit `00798a1`)
- [x] `VendorsList.tsx` i `useVendorLogoTooltip.ts` przeniesione razem z `VendorsBand.tsx` do `bands/vendors/`, jak bilety (2026-12-28)
- [x] `docs/edition-rollover-active.md`: usunięte nieaktualne punkty o ręcznej podmianie logotypów w `VendorsList.tsx` i `minifiedLogos/`, logotypy przychodzą z API (2026-12-28)

Sprawdzone, bez uwag: 60 logotypów układa się równo i nie wywołuje przewijania w bok, powtórzone logotypy są usuwane, a sortowanie ma test jednostkowy.

## Odłożone na później

- [ ] `TICKETS_URL` wpisany na sztywno w `CoreInfoBand`, `AfterBand` i `Menu`
- [x] `InvitationCardWrapper`: zwężający się obszar 640px zamiast `padding-left: 240px`; karta nie wystaje poza ekran przy 641–709px
- [ ] Format daty niespójny między pl i en
- [ ] Link `#navigation` w menu na telefonie nie ma celu
- [x] Wspólne tytuły bandów są nagłówkami `h2`, a „Krakoski Yarnmark” na karcie zaproszenia `h1`
- [x] Band lokalizacji ma tytuł `h2` (`Band.Title`)
- [ ] `AfterBand` nie ma tytułu `h2`
- [x] Telefon: przyklejony nagłówek (112px) nie zasłania bandów po kliknięciu linku w menu (`scroll-padding-top` w `Header.tsx`)
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
- [x] Band lokalizacji: do 1024px mapa nad kartą, strona nie przewija się w bok
- [ ] `npm run edition:check` nie działa: Node nie rozwiązuje aliasu `@/` w `workflow-helpers/checkEdition.ts`
- [ ] `docs/edition-rollover-active.md`, sekcja 6: cena jest teraz w `ticketsConfig.ts`, termin w `FairEdition.onlineSalesDeadline`, a rok gadżetu ustawia się sam
