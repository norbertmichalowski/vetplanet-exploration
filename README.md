# vetplanet-exploration

Cztery ekrany "Today" odtworzone z referencji (Vite + React + TypeScript, czysty CSS).

```bash
npm install
npm run dev     # http://localhost:5180
```

Strona ma zakładki u góry — klikasz i przełączasz się między wariantami ekranu
(ramka 430×932). Aktywny wariant montuje się od nowa, więc filmiki startują od
początku, a stan (np. wybrany zwierzak) się resetuje.

Nowy wariant dodajesz jedną pozycją w tablicy `SCREENS` w [App.tsx](src/App.tsx) —
zakładka pojawi się sama.

## Ekrany

| # | Plik | Stan |
|---|------|------|
| 1 | [TodayCollect.tsx](src/screens/TodayCollect.tsx) | jagody do zebrania, utracony dostęp do kroków |
| 2 | [TodayActive.tsx](src/screens/TodayActive.tsx) | aktywny dzień, seria 1, lista wyzwań |
| 3 | [TodayStreakFr.tsx](src/screens/TodayStreakFr.tsx) | wersja FR, seria 4, program na ból pleców |
| 4 | [TodayOnboarding.tsx](src/screens/TodayOnboarding.tsx) | pierwsze uruchomienie, powitanie Mo |
| 5 | [PetsTasks.tsx](src/screens/PetsTasks.tsx) | zwierzaki + lista zadań (projekt własny, nie z referencji) |
| 6 | [PackAccordion.tsx](src/screens/PackAccordion.tsx) | sfora jako akordeon paneli wideo, ciemne płótno |

### Ekran 6 — sfora, akordeon

Świadome odejście od reszty: ciemne płótno, brak nagłówka i brak listy. Cały ekran
to trzy pełnoekranowe klipy ułożone w akordeon — otwarty panel niesie zadania danego
zwierzaka jako pigułki na szkle. Zwinięte panele podpisują się **pionową typografią**,
co pozwala zmieścić etykietę w 104 px bez drugiego wiersza. Ekran nie przewija się —
wysokości są policzone tak, by cała sfora mieściła się w kadrze.

### Ekran 5 — zwierzaki i zadania

Kompozycja oparta na jednej zasadzie: **każda krawędź należy do prawdziwej
powierzchni**, nic nie wisi w tle.

- Klip wybranego zwierzaka jest tłem górnej części ekranu (full-bleed, status bar
  położony na nim). Zamiast sztucznego „wzgórza" i pasa w tle — biały arkusz
  z zaokrąglonym górnym rogiem nasuwa się na hero.
- Kadrowanie klipów jest sterowane per zwierzak (`focus`), bo `object-fit: cover`
  wyśrodkowany ucina psom uszy.
- Obręcz zaznaczenia w rosterze jest *na zewnątrz* klipu — nic nie przycina zwierzaka.
- W wierszach zadań zamiast miniatury wideo jest kolorowy chip z imieniem: pysk psa
  w 20 px czyta się jak plamka.
- Awatar w tab barze to klip aktywnego zwierzaka, nie maskotka z ekranów 1–4.
- Zadania są klikalne — odhaczanie aktualizuje licznik i pasek postępu.

**Niezmienniki narożnika arkusza** — dwie pułapki, obie dają ten sam objaw
(wideo wygląda, jakby ucinało się twardo przy krawędziach):

1. `--sheet-overlap` musi być **większy** niż `--sheet-radius`. Gdy są równe, dolna
   krawędź wideo wypada dokładnie tam, gdzie kończy się łuk narożnika. Przy nakładce
   60 px i promieniu 34 px pod wcięciem zostaje 26 px zapasu.
2. `.sheet` ma `overflow: visible` (musi — inaczej `position: sticky` nagłówka
   przestaje działać względem kontenera przewijania). Dlatego **każde nieprzezroczyste
   tło na całą szerokość wewnątrz arkusza musi powtórzyć jego górne zaokrąglenie**,
   inaczej wypełnia wcięcia prostokątem. Dotyczy to `.sheet__header`.

**Interakcja scrolla.** Hero jest `position: sticky` — wideo stoi w miejscu, a arkusz
wjeżdża na nie. Postęp przewinięcia (`--p`, 0→1) jest zapisywany prosto do DOM-u
w `requestAnimationFrame`, nie do stanu Reacta — inaczej każda klatka przerysowywałaby
całą listę zadań. Sterują nim: zoom wideo, przyciemnienie, zanik imienia i przycisku
znajomych oraz cień pod przypiętym nagłówkiem. Nagłówek arkusza (roster) przypina się
pod status barem, więc awatary nie znikają pod zegarem, a lista przewija się pod nimi.
Kolor status bara przełącza się na podstawie **zmierzonej** pozycji arkusza, nie progu
`--p` — inaczej ciemny tekst trafiał na ciemne wideo, zanim biały arkusz do niego dotarł.

Tab bar ma wariant `locale="pl"` z własnymi ikonami (łapa, kalendarz, tabletka).

## Struktura

- [styles.css](src/styles.css) — tokeny i wszystkie klasy; komentarz na górze pliku opisuje skalę referencji
- [components/shell.tsx](src/components/shell.tsx) — ramka telefonu, status bar, top bar, tło hero, karty, tab bar
- [components/art.tsx](src/components/art.tsx) — maskotka i sceny
- [components/icons.tsx](src/components/icons.tsx) — ikonografia UI

## Uwagi do wierności

- **Typografia jest 1:1** — referencja używa `Alan Sans`, dostępnego w Google Fonts.
- **Ilustracje nie są 1:1.** W referencji to fotorealistyczne rendery 3D maskotki, jagód
  i ogniska. Tutaj są to ręcznie zbudowane aproksymacje SVG (ta sama sylwetka, paleta,
  pozy, rozmyta krawędź "futra" przez filtr `feTurbulence`). Podmiana na prawdziwe
  rendery = zastąpienie komponentów z `art.tsx` tagami `<img>`.
- Skala: klatki referencyjne mają 925×1997 px, czyli proporcje 393×848 pt. Galeria renderuje
  w 430×932 pt, więc wartości px w CSS to wymiary z referencji × ~1.09.
- Ekrany są statyczne — bez stanu i interakcji, to eksploracja wizualna.
