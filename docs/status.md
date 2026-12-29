# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Do zrobienia: band minionej edycji (`#lastEdition`)

Analiza z 2026-12-28 (Chromium, wersja angielska, 8 szerokości od 320 do 1920px). Pliki: `bands/LastEditionBand.tsx`, `MainPage.tsx` (tło i odstępy), `tests/last-edition-band.spec.ts`. Kroki w kolejności wykonania, każdy osobno:

- [x] Przenieść tło i odstępy z `MainPage` do bandu, z `id` jako propsem, jak u wystawców
- [x] Boczne menu (76px) zasłania początek tytułu i oba smoki na wąskim tablecie: przy 641px treść zaczyna się na 37px (z wymiarów: ok. 641–719px). Większy odstęp po bokach, jak w pozostałych bandach; test e2e, że menu nie zasłania tytułu
- [x] Ozdobne obrazki mają `alt="yarnmark_logo"` (dwa razy) i `alt="yarnmark bag"` wpisane w kodzie: pusty `alt`
- [x] AVIF torby nigdy się nie ładuje, bo WebP jest na liście przed nim: naprawione centralnie w `Picture` przez `sortPictureSources` z `src/utils/pictureSourcesUtils.ts` (test w Vitest), kolejność w torbie też zamieniona
- [x] Link do galerii @czarnagrafka zawiera śledzący parametr `fbclid`: usunąć parametr (usunięty w `LastEditionBand.tsx`, jedyne wystąpienie w kodzie)
- [x] Tytuły „Yarnmarkowe souveniry” i „Yarnmarkowa Galeria” są zwykłym tekstem. Decyzja (2026-12-28): nagłówki `h3`, wygląd bez zmian (`Typography as="h3"`, jak w `PatternCredit` i `PartnersSection`; obliczone style bez zmian: 20px / 600 / 22px, margines 0 z reboota; screeny bandu przeszły bez odświeżania)
- [x] Tekst ankiety `previousEdition.fillTheSurvey` nie jest nigdzie wyświetlany. Decyzja (2026-12-29): usunąć z `pl.tsx`, `en.tsx` i `docs/edition-rollover-archive.md`; ankieta kiedyś wróci jako osobny band z nowymi tekstami
- [x] Przenieść band do `bands/last-edition/`, linki do osobnej konfiguracji, jeden wspólny komponent dla sklepu i galerii (`last-edition/LastEditionBand.tsx`, `last-edition/linksConfig.ts`, `last-edition/LogoLinksSection.tsx`; ścieżka w `docs/edition-rollover-archive.md` zaktualizowana; screeny bandu przeszły bez odświeżania)
- [x] Podpisy zdjęć składać przez `{{value}}` zamiast sklejania tekstów (`photosBy: 'Fotki od {{handle}}'` + nowy klucz `photosBySavedStories` z całą sentencją; `t(..., { handle })` w `last-edition/LastEditionBand.tsx`; w `en.tsx` lustrzane klucze z polskim brzmieniem bez zmian – do tłumaczenia w osobnym PR; screeny bandu przeszły bez odświeżania)
- [x] Teksty „Plecako-torba”, „Fotki od” i „w relacji wyróżnionej” w `en.tsx` są po polsku. Decyzja (2026-12-28): przetłumaczyć w tym samym, osobnym PR co teksty organizatorek; treść do zatwierdzenia przed wpisaniem (zatwierdzone 2026-12-29: `photosBy: 'Photos by {{handle}}'`, `photosBySavedStories: 'Photos by {{handle}} in featured stories'`, `yarnmarkBag: 'Backpack tote'`; baseline'y bandu odświeżone celowo – widoczna zmiana tekstu EN; teksty organizatorek zostają w osobnym PR)
- [x] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest (sprawdzone 2026-12-29: band nie ma żadnych testów jednostkowych w `src/` – brak plików `*.test.ts`/`*.spec.ts` odnoszących się do `last-edition/`; jedynymi testami bandu są Playwright `tests/last-edition-band.spec.ts`; migracja niepotrzebna)

## Do zrobienia: podstawowe informacje na telefonie (`#coreInfo`)

Analiza z 2026-12-28 (Chromium, polski i angielski, 4 szerokości od 320 do 640px). Pliki: `main-page/mobile/CoreInfoBand.tsx`, `menu/Menu.tsx` (pierwszy link). Band zastępuje na telefonie nawigację i lokalizację.

Do decyzji:

- [x] Przy wyłączonej sprzedaży tekst nadal zachęca „Kup bilet na targi lub wybierz opcję z warsztatami”. Decyzja (2026-12-29): tekst zostaje, a cały blok biletów (ikona i tekst) jest wyszarzony, jak w nawigacji na komputerze
- [x] „Kup” ma 26×20px, a „Mapa hali” 66×22px. Decyzja (2026-12-29): klikalne są cała ikona i podpis (lokalizacja, bilety, mapa hali)
- [x] Opis dojazdu z bandu lokalizacji nie pokazuje się na telefonie: dodać go czy zostawić sam link do Google Maps? Decyzja (2026-12-29, na poleczenie użytkownika): zostaje sam link do Google Maps, bez zmian
- [x] Mapa hali otwiera się na telefonie w tej samej karcie, a na komputerze w nowej. Decyzja (2026-12-29): wszędzie w tej samej karcie

Kroki w kolejności wykonania, każdy osobno:

- [x] Test wizualny na telefonie (teraz go nie ma) (`tests/core-info-band.spec.ts`, baseline `core-info-band-phone-mobile-linux.png` nagrany; drugi przebieg bez odświeżania)
- [x] Pierwszy link w menu („Co? Gdzie? Jak?”) prowadzi na telefonie do nieistniejącego `#navigation` i nie zamyka menu: kierować do `#coreInfo`, zamykać menu po kliknięciu; test e2e (na telefonie `href="/home#coreInfo"`, na komputerze bez zmian `#navigation`; `onClick={closeMenu}` jak w pozostałych linkach; test w `tests/menu.spec.ts`)
- [x] Czytnik ekranu czyta „tickets” zamiast „Kup”: usunąć `aria-label="tickets"` (usunięte w `bands/core-info/CoreInfoBand.tsx`; czytnik czyta teraz tekst linku; test w `tests/tickets-toggles.spec.ts` dopasowany do nowej nazwy „Buy”)
- [x] Wyłączone „Kup” nadal otwiera sklep z klawiatury (`pointer-events: none` blokuje tylko dotyk i mysz): zwykły tekst zamiast linku, gdy sprzedaż jest wyłączona
- [x] Nazwa hali z klucza `welcomeBand.where`, link do biletów z `TICKETS_URL`, adres Google Maps do `configs/contacts.ts` (`t('welcomeBand.where')` w `bands/core-info/CoreInfoBand.tsx`, wartość klucza bez zmian; `GOOGLE_MAPS_URL` przeniesiony do `configs/contacts.ts`; link biletów już korzystał z `TICKETS_URL`)
- [x] Jeden wspólny komponent dla czterech bloków „ikona i podpis” (`bands/core-info/InfoBlock.tsx` – ikona, opcjonalny link na całym bloku, stan `disabled`; użyty we wszystkich czterech blokach `CoreInfoBand.tsx`)
- [x] Przenieść plik do `bands/core-info/` (`src/pages/main-page/bands/core-info/CoreInfoBand.tsx`; pusty katalog `main-page/mobile/` usunięty; import w `MainPage.tsx` zaktualizowany; screeny bez zmian)
- [x] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest (sprawdzone 2026-12-29: `#coreInfo` nie ma żadnych testów jednostkowych w `src/` – jedyne testy bandu to Playwright `tests/core-info-band.spec.ts` i `tests/tickets-toggles.spec.ts`; migracja niepotrzebna)

## Do zrobienia: wyłączone bandy

Analiza z 2026-12-28 (Chromium, wersja angielska, 7 szerokości od 320 do 1920px, przełączniki włączone tylko w teście). W rejsie i After obejrzany jest tylko pierwszy slajd, pozostałe są zmierzone. Bandy w kolejności wykonania, każdy krok osobno.

Do decyzji:

- [ ] Rejs i plebiscyt nie mają linku w menu: czy dodać?
- [ ] Adres i Instagram Bezogródka są w danych, ale się nie wyświetlają: pokazać (propozycja) czy usunąć?
- [ ] Nieużywane teksty `foodBand.bistroblonia`, `grandeAppetito`, `lookHere` i `checkMenu`: usunąć (propozycja)?
- [ ] Czy rejs jest jeszcze planowany? Jeśli nie, usunąć band zamiast go poprawiać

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

Pliki: `bands/CruiseBand.tsx`, `bands/AfterBand.tsx`, `components/carousels/Carouselge.tsx`, `components/CruiseMap.tsx`, `components/AfterPartySection.tsx`. Wspólna karuzela, więc robić razem.

- [ ] Testy wizualne obu bandów (teraz ich nie ma)
- [ ] Karuzela: strzałki i kropki mają działać z klawiatury
- [ ] Karuzela: usunąć `console.info`, który wypisuje się przy każdym renderze
- [ ] Zdjęcia After: ok. 5,2 MB w AVIF, sam `entry-ticket` 2,9 MB. Mniejsze wersje i `loading="lazy"`
- [ ] After przy 320px: slajd z biletami przewija się wewnątrz karty (o 12px), tekst ma się mieścić
- [ ] Tytuły bandów jako `h2`; w rejsie jedynym nagłówkiem jest „Trasa:”
- [ ] Ceny (130 zł, 80 zł), godziny i miejsce rejsu przenieść z komponentów do konfiguracji
- [ ] Sprawdzić, czy bandy mają testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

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

- [x] `TICKETS_URL` wpisany na sztywno w `AfterBand` i `Menu`
- [ ] Format daty niespójny między pl i en
- [ ] Stara cena i kod promocyjny: dalsze zmiany później
