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

- [ ] Przechylenie „Kup bilet” o ok. 6° u osób, które już kliknęły (widać dopiero przy włączonej sprzedaży). Propozycja: `animation-name: none` zamiast `paused`, gdy przycisk nie ma się trząść

Do zaproponowania:

- [ ] `tickets.onlineDeadline`: po polsku „16.04”, po angielsku „April 25”; obie daty wpisane na sztywno
- [ ] `tickets.gadgetGuaranteed`: „gadżet 2026” wpisany na sztywno
- [ ] „Hala 100-lecia KS Cracovia” (jest klucz `welcomeBand.where`) i „Yarnmark” wpisane na sztywno w karcie
- [ ] Stałe wymiary karty 376×500px
- [ ] `color="white"` zamiast koloru z `BackgroundColors`
- [ ] `TicketOrderTypography`: token odstępu (`RedesignSpacings.lg`) użyty jako `line-height`

## Odłożone na później

- [ ] `TICKETS_URL` wpisany na sztywno w `CoreInfoBand`, `AfterBand` i `Menu`
- [ ] `InvitationCardWrapper`: `padding-left: 240px`
- [ ] Format daty niespójny między pl i en
- [ ] Link `#navigation` w menu na telefonie nie ma celu
- [ ] Tytuły bandów nie są nagłówkami `h2`
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
