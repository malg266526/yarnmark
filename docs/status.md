# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `tickets_band`.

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

## Odłożone na później

- [ ] `TICKETS_URL` wpisany na sztywno w `CoreInfoBand`, `AfterBand` i `Menu`
- [x] `InvitationCardWrapper`: zwężający się obszar 640px zamiast `padding-left: 240px`; karta nie wystaje poza ekran przy 641–709px
- [ ] Format daty niespójny między pl i en
- [ ] Link `#navigation` w menu na telefonie nie ma celu
- [x] Wspólne tytuły bandów są nagłówkami `h2`, a „Krakoski Yarnmark” na karcie zaproszenia `h1`
- [x] Band lokalizacji ma tytuł `h2` (`Band.Title`)
- [ ] `AfterBand` nie ma tytułu `h2`
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
- [x] Band lokalizacji: do 1024px mapa nad kartą, strona nie przewija się w bok
- [ ] `npm run edition:check` nie działa: Node nie rozwiązuje aliasu `@/` w `workflow-helpers/checkEdition.ts`
- [ ] `docs/edition-rollover-active.md`, sekcja 6: cena jest teraz w `ticketsConfig.ts`, termin w `FairEdition.onlineSalesDeadline`, a rok gadżetu ustawia się sam
