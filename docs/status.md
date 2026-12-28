# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-12, gałąź `tickets_band`.

## Zakończone

- [x] Config edycji: katalog `src/edition/` usunięty, tryb `'active' | 'archive'`, edycja IV, kwiecień 2027
- [x] Band zaproszenia (`InvitationCard`)
- [x] Band nawigacji (`bands/NavigationBand.tsx`)

## W toku: band biletów (`src/pages/main-page/bands/ticket/`)

W commicie `d6dcad3 tickets promo price`:

- [x] Wyłączony przycisk „Kup bilet” się nie trzęsie
- [x] Zapamiętywanie kliknięcia w hooku `useBuyTicketVisited`
- [x] Ceny w `ticketsConfig.ts` (`regular: 32`, `promo: 28`, `promoEnabled`), klucz `tickets.priceAmount`, fixture `setTicketPrices`

Bez commita (typecheck, lint, testy jednostkowe i e2e przechodzą):

- [x] „Kup bilet” jest linkiem do `TICKETS_URL`, gdy sprzedaż jest włączona, i przyciskiem `disabled`, gdy jest wyłączona
- [x] Usunięte `aria-label="buy_ticket"` i `aria-label="instagram"`
- [x] Poprawione literówki w `pl.tsx`: „wstępu”, „wejściu”, „będą” (2x)

Czeka na decyzję:

- [x] Przechylenie „Kup bilet” o ok. 6° u osób, które już kliknęły: `animation-name: none` zamiast `paused`, gdy przycisk nie ma się trząść

Do zaproponowania:

- [x] `tickets.onlineDeadline`: ta sama data w obu językach (16.04 / April 16)
- [x] `tickets.onlineDeadline`: data z `FairEdition.onlineSalesDeadline` przez `datetime` (jak w `docs/edition-rollover.md`)
- [x] `tickets.gadgetGuaranteed`: rok z `FairEdition.upcomingEditionYear` przez `{{year}}`
- [x] „Hala 100-lecia KS Cracovia” (klucz `welcomeBand.where`) i „Yarnmark” (klucz `tickets.eventName`) na karcie z tłumaczeń
- [x] Karta: `TICKET_CARD_WIDTH` + `min-height` zamiast sztywnego `height` (pomiar: bez przepełnień, wygląd identyczny)
- [ ] `color="white"` zamiast koloru z `BackgroundColors`
- [x] `TicketOrderTypography`: `line-height: 2` (te same 40px dla `md`, bez tokenu odstępu)

## Odłożone na później

- [ ] `TICKETS_URL` wpisany na sztywno w `CoreInfoBand`, `AfterBand` i `Menu`
- [ ] `InvitationCardWrapper`: `padding-left: 240px`
- [ ] Format daty niespójny między pl i en
- [ ] Link `#navigation` w menu na telefonie nie ma celu
- [ ] Tytuły bandów nie są nagłówkami `h2`
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
