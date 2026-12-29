# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Do zrobienia: band wzorów (`#patterns`)

Analiza z 2026-12-28 (Chromium, wersja angielska, 8 szerokości od 320 do 1920px). Pliki: `bands/patterns/`, `tests/patterns-band.spec.ts`. Kroki w kolejności wykonania, każdy osobno:

- [x] Test wizualny na telefonie: przyklejony nagłówek zasłania tytuł i część zdjęcia. Ukryć nagłówek i nagrać zrzut od nowa
- [x] Linki w `PatternCredit.tsx` mają 24px, a tekst „Autorstwa…” obok jest mniejszy. Decyzja (2026-12-28): wyrównać rozmiar linku do tekstu
- [x] Nazwa `@moracraft.handmade` wystaje poza kartę i jest ucięta: 37px przy 641px i 1025px, 6px przy 320px (z proporcji kart: ok. 641–708px i 1025–1158px). Wpisy pod sobą, gdy nie mieszczą się obok siebie, karty w kolumnie na wąskim tablecie; test e2e, że żaden link nie wystaje poza kartę. Robić razem z rozmiarem linków
- [x] Zdjęcia ładują się od razu, choć band jest nisko na stronie (AVIF: 460 KB i 212 KB): `loading="lazy"`, jak u wystawców
- [x] Zdjęcie La Gru Gru (`DSC04493.*`) ma 5748×3114px, a wyświetla się najwyżej na 624px szerokości: mniejsze wersje wszystkich trzech formatów, ok. 1600px szerokości
- [x] Nazwy wzorów są zwykłym tekstem. Decyzja (2026-12-28): nagłówki `h3`, wygląd bez zmian
- [x] Przenieść `PatternsBand.tsx` do `bands/patterns/`, jak bilety i wystawców
- [x] Zmienić nazwę `PatternsBandType` na `PatternsBandProps`
- [x] Usunąć nieużywane klucze `patternsBand.slides.*` z `pl.tsx` i `en.tsx`
- [x] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest: `patterns/tests/patternsUtils.spec.ts` jest w Vitest

## Do zrobienia: band zespołu i partnerów (`#teamAndPartners`)

Analiza z 2026-12-28 (Chromium, wersja angielska, 8 szerokości od 320 do 1920px). Pliki: `bands/team-and-partners/`, `tests/team-and-partners-band.spec.ts`. Kroki w kolejności wykonania, każdy osobno:

- [x] Test wizualny na telefonie: przyklejony nagłówek zasłania Justynę. Ukryć nagłówek i nagrać zrzut od nowa, jak we wzorach
- [x] Zdjęcia organizatorek: ok. 2,2 MB w AVIF, cztery z pięciu mają ok. 4000×4000px, a wyświetlają się na 100–200px (zapasowe JPG razem ok. 42 MB). Wersje ok. 600×600px we wszystkich formatach i `loading="lazy"`, także dla logotypów
- [x] Okrągłe zdjęcia nachodzą na siebie: ok. 18px przy 1025px (z wymiarów siatki: ok. 1025–1077px). Układ, w którym zdjęcia mieszczą się w kolumnach; test e2e, że na siebie nie nachodzą
- [x] `alt` zdjęć w przyciskach to techniczne nazwy („malgo”), więc czytnik ekranu czyta imię dwa razy: pusty `alt` i `aria-pressed` na wybranej osobie
- [x] Tytuły „Patroni medialni” i „Partnerzy włóczkowi” są zwykłym tekstem. Decyzja (2026-12-28): nagłówki `h3`, wygląd bez zmian
- [x] Białe tła logotypów (LoveKraków, Laine, La Bien Aimée, Muud) odcinają się od szarego tła bandu. Decyzja (2026-12-28): przezroczyste tła
- [x] Tytuły i opisy organizatorek w `en.tsx` są po polsku. Decyzja (2026-12-28): przetłumaczyć na angielski w osobnym, kolejnym PR; treść do zatwierdzenia przed wpisaniem. Zrobione dla pięciu wyświetlanych osób na gałęzi `team-brand-refactor`; opis Moni (niewyświetlana) został po polsku
- [x] Podzielić `TeamAndPartnersBand.tsx` (317 linii) i przenieść do `bands/team-and-partners/`: osobno style, konfiguracja logotypów i komponenty. Poprawić ścieżki w `docs/edition-rollover-active.md`
- [x] Kolor `#793b3b` wpisany 5 razy w dwóch plikach: zamienić na stałą w `theme`
- [x] Test e2e, że kliknięcie osoby zmienia kartę
- [x] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest: band nie ma żadnych testów jednostkowych (ani w Vitest, ani w `node:test`), nie ma czego przenosić

Nieużywane teksty `teamAndPartners.organizers.monia` zostają w obu językach, decyzja z 2026-12-28.

## Do zrobienia: band minionej edycji (`#lastEdition`)

Analiza z 2026-12-28 (Chromium, wersja angielska, 8 szerokości od 320 do 1920px). Pliki: `bands/LastEditionBand.tsx`, `MainPage.tsx` (tło i odstępy), `tests/last-edition-band.spec.ts`. Kroki w kolejności wykonania, każdy osobno:

- [ ] Przenieść tło i odstępy z `MainPage` do bandu, z `id` jako propsem, jak u wystawców
- [ ] Boczne menu (76px) zasłania początek tytułu i oba smoki na wąskim tablecie: przy 641px treść zaczyna się na 37px (z wymiarów: ok. 641–719px). Większy odstęp po bokach, jak w pozostałych bandach; test e2e, że menu nie zasłania tytułu
- [ ] Ozdobne obrazki mają `alt="yarnmark_logo"` (dwa razy) i `alt="yarnmark bag"` wpisane w kodzie: pusty `alt`
- [ ] AVIF torby nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność
- [ ] Link do galerii @czarnagrafka zawiera śledzący parametr `fbclid`: usunąć parametr
- [ ] Tytuły „Yarnmarkowe souveniry” i „Yarnmarkowa Galeria” są zwykłym tekstem. Decyzja (2026-12-28): nagłówki `h3`, wygląd bez zmian
- [ ] Tekst ankiety `previousEdition.fillTheSurvey` nie jest nigdzie wyświetlany. Decyzja (2026-12-28): tekst zostaje, a w `docs/edition-rollover-archive.md` dopisać, że trzeba go też dodać do bandu
- [ ] Przenieść band do `bands/last-edition/`, linki do osobnej konfiguracji, jeden wspólny komponent dla sklepu i galerii
- [ ] Podpisy zdjęć składać przez `{{value}}` zamiast sklejania tekstów
- [ ] Teksty „Plecako-torba”, „Fotki od” i „w relacji wyróżnionej” w `en.tsx` są po polsku. Decyzja (2026-12-28): przetłumaczyć w tym samym, osobnym PR co teksty organizatorek; treść do zatwierdzenia przed wpisaniem
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

## Do zrobienia: podstawowe informacje na telefonie (`#coreInfo`)

Analiza z 2026-12-28 (Chromium, polski i angielski, 4 szerokości od 320 do 640px). Pliki: `main-page/mobile/CoreInfoBand.tsx`, `menu/Menu.tsx` (pierwszy link). Band zastępuje na telefonie nawigację i lokalizację.

Do decyzji:

- [ ] Przy wyłączonej sprzedaży tekst nadal zachęca „Kup bilet na targi lub wybierz opcję z warsztatami”: pokazać wtedy istniejący `tickets.currentlyUnavailable` (propozycja)?
- [ ] „Kup” ma 26×20px, a „Mapa hali” 66×22px: czy klikalne mają być cała ikona i podpis, jak na komputerze (propozycja)?
- [ ] Opis dojazdu z bandu lokalizacji nie pokazuje się na telefonie: dodać go czy zostawić sam link do Google Maps?
- [ ] Mapa hali otwiera się na telefonie w tej samej karcie, a na komputerze w nowej: zostawić tak, jak jest (propozycja)?

Kroki w kolejności wykonania, każdy osobno:

- [ ] Test wizualny na telefonie (teraz go nie ma)
- [ ] Pierwszy link w menu („Co? Gdzie? Jak?”) prowadzi na telefonie do nieistniejącego `#navigation` i nie zamyka menu: kierować do `#coreInfo`, zamykać menu po kliknięciu; test e2e
- [ ] Czytnik ekranu czyta „tickets” zamiast „Kup”: usunąć `aria-label="tickets"`
- [ ] Wyłączone „Kup” nadal otwiera sklep z klawiatury (`pointer-events: none` blokuje tylko dotyk i mysz): zwykły tekst zamiast linku, gdy sprzedaż jest wyłączona
- [ ] Nazwa hali z klucza `welcomeBand.where`, link do biletów z `TICKETS_URL`, adres Google Maps do `configs/contacts.ts`
- [ ] Jeden wspólny komponent dla czterech bloków „ikona i podpis”
- [ ] Przenieść plik do `bands/core-info/`
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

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
