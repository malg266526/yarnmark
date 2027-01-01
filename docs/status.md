# Status porządków na stronie głównej (`/home`)

Stan na 2026-12-28, gałąź `vendors-refactor`.

## Do zrobienia: wyłączone bandy

Analiza z 2026-12-28 (Chromium, wersja angielska, 7 szerokości od 320 do 1920px, przełączniki włączone tylko w teście). Bandy w kolejności wykonania, każdy krok osobno.

Do decyzji:

- [x] Rejs i plebiscyt nie mają linku w menu: czy dodać? Decyzja: nie dodajemy
- [x] Adres i Instagram Bezogródka są w danych, ale się nie wyświetlają: pokazać (propozycja) czy usunąć? Decyzja: nic nie zmieniamy

### Gdzie zjeść (`#food`)

Pliki: `main-page/FoodBand.tsx`, `components/ImageButton.tsx`, `tests/food-band.spec.ts`.

- [ ] Telefon: kliknięcie lokalu przewija do przycisku kawiarni zamiast do opisu (`framedBoxRef` jest na złym elemencie); test e2e
- [ ] Przyciski `ImageButton` to `div`: obsługa klawiatury
- [ ] „Kawiarnia na hali” i „Bike Cafee” (literówka) wpisane w kodzie: przenieść do tłumaczeń, treść do zatwierdzenia
- [x] AVIF logotypów nigdy się nie ładuje, bo WebP jest na liście przed nim: zamienić kolejność
- [ ] Przenieść do `bands/food/`, podzielić na style, dane i widok; test wizualny na telefonie
- [ ] Sprawdzić, czy band ma testy jednostkowe i czy są w Vitest; jeśli są w `node:test`, przenieść je na Vitest

## Odłożone na później

- [ ] Cena biletu: 28 zł w preorderze do 28 lutego, potem 32 zł. Ceny, data i teksty są gotowe. Zostało: włączyć `promoEnabled` na start preorderu i wyłączyć po 28 lutego

## React 19: nowe API

Analiza kodu z 2027-01-01. Projekt działa już na React 19.3.1, więc to porządki w kodzie, a nie podnoszenie wersji. Już zrobione: `<Context value>` zamiast `<Context.Provider>`, `inert` jako zwykły atrybut, `createRoot`. Punkty w proponowanej kolejności, każdy krok osobno.

### 1. Refy i typy

- [x] `ImageButton.tsx`: `ref` jako zwykły prop zamiast `forwardRef`, usunąć `displayName`. `ref` zostaje, bo nadal jest używany przez `framedBoxRef` w `FoodBand.tsx`; jego ewentualne usunięcie czeka na naprawę przewijania (punkt „Gdzie zjeść” wyżej)
- [x] `MultiCarousel.tsx` (`MultiCarouselSlide`): pozycja slajdu liczona w renderze z `firstCardIndex` i przekazywana propem `$left`; zniknęły `forwardRef`, `itemsRef`, `moveByOffset`, `useEffect` oraz martwy `reorderSlides` i `getIndexesOrderedByPositionInCarousel`
- [x] `AdminLoginView.tsx`: przestarzały `MutableRefObject` → `RefObject`
- [x] `useNewsletterForm.ts`, `useStandForm.ts`: przestarzały `FormEvent` → `SubmitEvent` z Reacta
- [x] `useOnClickOutside.ts` nie jest nigdzie używany: usunąć

### 2. `useEffectEvent` zamiast refów z najnowszą wartością

- [x] `useStandDrag.ts`: usunąć `updateStandRef`, `currentStandRef`, `setCurrentStandRef` (zapis do refa w trakcie renderu) i wyłączoną regułę `exhaustive-deps`. `endDrag` jest też wywoływane z `Editor.tsx`, a funkcji z `useEffectEvent` wolno używać tylko w efektach: nasłuch `mouseup` dostaje osobną funkcję
- [x] `useVendorsApplications.ts`: usunąć refy ustawień dźwięku i efekt, który je synchronizuje; zmiana dźwięku nadal nie może restartować odpytywania
- [x] `useStandRemoval.ts`: nie podpinać `keydown` od nowa przy każdej zmianie stoisk

### 3. Formularze i zapisy

- [ ] Newsletter (`useNewsletterForm.ts`): `<form action>` + `useActionState` zamiast ręcznego `status` i `preventDefault`. Zachować: komunikat znika po zmianie e-maila, a e-mail zostaje w polu po błędzie
- [ ] Status zgłoszenia warsztatowego (`useWorkshopsApplications.ts`): `useOptimistic`, nowy status widać od razu i cofa się po błędzie. Jeśli się sprawdzi, to samo dla wystawców (`useVendorsApplications.ts`, tam jest jeszcze „cofnij” i stan zapisu)
- [ ] `useStandPlanDraft.ts`: `useTransition` z asynchroniczną akcją zamiast `isSaving`

### 4. Strona i ładowanie

- [ ] `<title>` renderowany w komponentach stron: dziś każda trasa ma tytuł „Krakoski Yarnmark”. Usunąć wtedy statyczny `<title>` z `index.html`, bo przeglądarka bierze pierwszy. Treść tytułów (pl i en) do zatwierdzenia
- [ ] `lazy` + `Suspense` dla tras `/admin/*` i obu formularzy (API starsze niż 19, ale duży zysk): dziś cały kod, razem z panelem i edytorem, to jeden plik 1030 kB (308 kB gzip). Sprawdzić, czy service worker poprawnie obsługuje kilka plików JS
- [ ] Error boundary + `onCaughtError` / `onUncaughtError` w `createRoot`: dziś błąd renderu jednego bandu daje pustą stronę. Komunikat do zatwierdzenia

### 5. React Compiler

Na końcu, po punktach 1 i 2. Wymaga nowej zależności.

- [ ] `StrictMode` w `index.tsx` jako osobny krok; sprawdzić podwójne efekty w `useAdminAuth.ts` (okno logowania Google) i `useVendorsApplications.ts`
- [ ] Włączyć wyłączone reguły ESLint `react-hooks/refs`, `set-state-in-effect`, `incompatible-library` i przejrzeć zgłoszenia. Dziś: `set-state-in-effect` w 8 plikach, `refs` w 5 plikach (w sekcjach formularzy możliwe fałszywe alarmy)
- [ ] `useVendorForm.ts`, `useWorkshopForm.ts`: `watch()` → `useWatch()`, inaczej kompilator pominie te hooki
- [ ] Włączyć kompilator w `vite.config.ts` przez `babel-plugin-react-compiler` (wersja natywna w `@vitejs/plugin-react` jest eksperymentalna), najpierw w trybie `annotation`
- [ ] Dopiero potem usuwać ręczne `useMemo` i `useCallback`, po kilka plików

### Do decyzji

- [x] `useContext` → `use` (`EditorContext.tsx`, `Carouselge.tsx`): zmiana tylko kosmetyczna
- [ ] `<Activity>` dla widoków zgłoszeń wystawców (`VendorsApplicationsView.tsx`): przełączenie widoku zachowałoby jego stan, np. przewinięcie
- [ ] `<ViewTransition>` dla animacji, np. rozwijania kart warsztatów: tylko jeśli chcemy zmienić wygląd

### Nie ruszać

- Formularze wystawców i warsztatów zostają na React Hook Form + Zod, bez `useActionState`
- Pobieranie danych zostaje w `useEffect`: `use(promise)` wymaga własnego cache, a lista wystawców jest dodatkowo odpytywana co jakiś czas
