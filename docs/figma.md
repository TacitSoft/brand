# Figma ↔ kod

Projekt wizualny marki jest w pliku Figma [**Tacit.Brand – Design System**](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System). To repozytorium jest jego odpowiednikiem w kodzie. Ten dokument mówi, co z Figmy jest już wdrożone, gdzie leży w repo i co jest dopiero propozycją.

Stan: 2026-12-16.

## Zasady

- **Każda strona Figmy ma tu wiersz.** Nowa strona albo nowy komponent w Figmie trafia do tabeli w tym samym PR, który go wdraża, albo od razu ze statusem „propozycja”, jeśli wdrożenie przyjdzie później.
- **Status** to jedno z trzech:
  - **wdrożone**: jest w kodzie i odpowiada Figmie,
  - **częściowo**: część komponentów lub wariantów jest w kodzie, reszta nie,
  - **propozycja**: istnieje tylko w Figmie. Strony-propozycje mają w nazwie dopisek „– propozycja”.
- **Opis komponentu w Figmie wskazuje plik w repo**, np. `src/Tacit.Brand/TacitPanel.razor`, klasa `.t-panel`, tak jak w większości komponentów. Wtedy z Figmy da się przejść do kodu, a z tego dokumentu do Figmy.
- **Wartości wizualne mają jedno źródło:** `web/tacit-tokens.css`. Zmienne w Figmie (kolekcje *Primitives*, *Color*, *Size*, *Typography*) odzwierciedlają tokeny `--tacit-*`. Gdy Figma i tokeny się różnią, rozstrzyga kod, a Figmę poprawiamy (ADR-C-0026).
- **Komponent ma mapowanie Code Connect** (ADR-C-0048): szablon `figma/<Komponent>.figma.ts`, publikowany przy wydaniu z etykietą `Blazor`. Kolumna „Code Connect” wymienia zmapowane komponenty strony. Dzięki temu Dev Mode i Figma MCP pokazują dla instancji gotowy kod Razor, np. `<TacitButton Variant="TacitButtonVariant.Primary">`. Nowy komponent dostaje szablon w tym samym PR, który go wdraża. Bez mapowania zostają tylko elementy, które w kodzie są częścią innego komponentu; wymienia je sekcja „Bez mapowania Code Connect”.
- **Odstępstwa od Figmy zapisujemy tutaj**, w kolumnie „Uwagi”, a nie tylko w opisie PR.

## Strony Figmy

Linki prowadzą do strony w pliku Figma. Ścieżki `.razor` są względem `src/Tacit.Brand/`, chyba że podano inaczej. Klasy CSS są w `web/tacit-site.css`.

| Strona Figmy | Komponenty w Figmie | Kod | Status | Code Connect | Uwagi |
|---|---|---|---|---|---|
| [Foundations](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=0-1) | Tacit colors, Tacit type, Kolory – instrukcja | `web/tacit-tokens.css`, `web/tacit-fonts.css`, `web/fonts/` | wdrożone | — | Kontrast par tokenów sprawdza `web/tools/check-contrast.mjs` |
| [TacitButton](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=7-2) | TacitButton (Variant × Size × State) | `TacitButton.razor`, `.t-btn` | wdrożone | TacitButton | |
| [TacitField](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=19-24) | TacitInput (Input/Select), TacitField, TacitCheck, TacitCheckField, TacitSearch | `TacitField.razor`, `TacitCheck.razor`, `TacitSearch.razor`, `.t-field`, `.t-select`, `.t-textarea`, `.t-check`, `.t-search` | wdrożone | TacitInput, TacitField, TacitCheck, TacitCheckField, TacitSearch | |
| [TacitCallout](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=30-3) | TacitCallout (Tone: Info/Success/Warning/Danger) | `TacitCallout.razor`, `.t-callout` | wdrożone | TacitCallout | Ikony tonów są wpisane w `TacitCallout.razor` jako inline SVG |
| [Icons](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=34-5) | Icon/Info, Icon/Success, Icon/Warning, Icon/Danger, Icon/Library/Results | Ikony statusu: inline SVG w `TacitCallout.razor`. Ikony bibliotek: `web/icons/libraries/*.svg` | wdrożone | — | Ikony bibliotek odróżniają biblioteki w serwisie. SVG bez koloru (`stroke="currentColor"`) |
| [TacitValidationSummary](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=38-69) | TacitValidationSummary, TacitValidationSummary/Item | `TacitValidationSummary.razor` | wdrożone | TacitValidationSummary | |
| [TacitBadge](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=40-2) | TacitBadge (Tone), TacitTag | `TacitBadge.razor`, `TacitTags.razor`, `.t-badge`, `.t-tags` | wdrożone | TacitBadge, TacitTag | |
| [TacitTable](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=53-2) | TacitTable/Cell, TacitEmpty, TacitPaginator, TacitPaginator/Przycisk | `TacitTable.razor`, `TacitEmpty.razor`, `.t-table`, `.t-empty`, `.t-datagrid`; `src/Tacit.Brand.QuickGrid/TacitPaginator.razor` | wdrożone | TacitTable/Cell, TacitEmpty, TacitPaginator | Paginator jest w osobnej paczce `Tacit.Brand.QuickGrid` |
| [Szkielet strony](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=68-2) | TacitHeader (Breakpoint × Konto), TacitHeaderMenuButton, TacitHeaderMenu, TacitLanguageButton, TacitLanguageMenu, TacitThemeButton, TacitAccountButton, TacitAccountMenu (Breakpoint), TacitMenuItem, TacitAvatar, TacitBreadcrumbs, TacitNav, TacitNav/Item, TacitFooter, ekrany „Klienci OAuth” (komputer/telefon, jasny/ciemny), „menu nagłówka otwarte – telefon” (jasny/ciemny), „menu konta otwarte” (komputer jasny/ciemny, telefon), „język otwarty – komputer” | `TacitHeader.razor` (z `ThemeSwitch.razor`, `TacitLanguageSwitch.razor`, `TacitAccountMenu.razor`, `TacitAccountLink.razor`, `TacitAvatar.razor`), `TacitBreadcrumbs.razor`, `TacitNav.razor`, `TacitFooter.razor`, `.t-header`, `.t-header__menu`, `.t-header__menu-button`, `.t-header__account`, `.t-header__pop`, `.t-header__pop-button`, `.t-header__pop-panel`, `.t-header__list`, `.t-theme-switch__cycle`, `.t-account-menu`, `.t-avatar`, `.t-nav`, `.t-area`, `.t-footer` | wdrożone | TacitHeader, TacitHeaderMenu (sam komentarz: panel renderuje `TacitHeader`), TacitLanguageButton, TacitAccountButton, TacitAccountMenu, TacitAvatar, TacitBreadcrumbs, TacitNav, TacitFooter | Ekrany to przykład składania widoku, odwzorowany w `samples/Tacit.Brand.Sample`. Belka (ADR-C-0047): TacitLanguageButton + TacitLanguageMenu = `TacitLanguageSwitch` (`<details class="t-header__pop">`); TacitThemeButton = `.t-theme-switch__cycle`; TacitAccountButton + TacitAccountMenu = `TacitAccountMenu.razor`; TacitMenuItem = wiersz `.t-header__list`. Panel ☰ na telefonie to w Figmie `TacitHeaderMenu` (`Konto=Nie`), w kodzie `.t-header__end` wewnątrz `<details>`. `TacitHeaderMenu Konto=Tak` jest wycofany. W `TacitHeaderMenuButton` wariant `Stan=Niezalogowany` to ☰ (zawsze), `Stan=Zalogowany` to kółko z inicjałami otwierające kartę konta. Właściwość `Pokaż konto` (wyłączona) ukrywa w belce konto i „Zaloguj się”, np. na stronach logowania; w kodzie to `TacitHeader` bez parametru `Account` |
| [Kod](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=78-2) | TacitCode (Copied), TacitCommand, Kolorowanie składni | `TacitCode.razor`, `TacitCommand.razor`, `.t-code`, `.t-command`, `web/tacit-copy.js`; paleta składni: `--tacit-color-syntax-*` w `web/tacit-tokens.css`, `web/adapters/expressive-code.mjs`, `web/adapters/docfx.css` | wdrożone | TacitCode, TacitCommand | Ramka „Kolorowanie składni”: zmienne `syntax/*`, przykład C# i kontrast ról. Składnię kolorują Starlight i DocFX; `TacitCode` w Blazorze jej nie koloruje |
| [TacitChips](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=88-2) | TacitChip (State) | `TacitChips.razor`, `.t-chips`, `.t-chip` | wdrożone | TacitChip | |
| [TacitCard](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=96-2) | TacitCard (State), siatka `.t-grid`, TacitPanel | `TacitCard.razor`, `TacitPanel.razor`, `.t-card`, `.t-grid`, `.t-panel`, `.t-split` | wdrożone | TacitCard, TacitPanel | Treść TacitPanel to w Figmie slot `Content` (domyślnie lista `.t-facts`), w kodzie `ChildContent` |
| [Akcent – propozycja](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=107-2) | Smuga śladu: belka, stopka, hero, strona 404 (jasny/ciemny), zasady akcentu | `--tacit-header-streak` w `web/tacit-tokens.css`; `.t-header`, `.t-footer`, `.t-hero`, `.t-card` | wdrożone | — | Wdrożone w PR #24 i #26. Nazwa strony ma jeszcze dopisek „– propozycja” i warto ją zmienić, np. na „Akcent” |
| [TacitHero](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=259-5) | TacitHero (Breakpoint: Desktop/Phone), przykłady: ciemny, krótki nagłówek, 860 px | `.t-hero`, `.t-eyebrow`, `.t-lead` w `web/tacit-site.css` | wdrożone | — | W kodzie to sama klasa CSS, bez komponentu Razor. Nagłówek to w Figmie dwie właściwości (`Title start` i `Title`), żeby kursor stał po ostatnim słowie; w kodzie jeden `<h1>` |
| [TacitErrorPage](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=119-793) | TacitErrorPage, przykład 500 | `TacitErrorPage.razor`, `.t-hero--error` | wdrożone | TacitErrorPage | |
| [Zakup – propozycja](https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=140-2) | TacitRadio, TacitChoice, TacitPrice, TacitCartLine, TacitOrderSummary, TacitSteps, TacitSteps/Item, TacitSteps/Telefon, Icon/Cart, TacitCartLink, ekrany „Koszyk” i „Produkt” (komputer/telefon) | `TacitRadio.razor`, `TacitChoice.razor`, `TacitPrice.razor`, `TacitCartLine.razor`, `TacitOrderSummary.razor`, `TacitSteps.razor`, `TacitCartLink.razor`, `.t-fieldset`, `.t-choices`, `.t-choice`, `.t-price`, `.t-cart`, `.t-order`, `.t-steps`, `.t-header__cart`; ekrany: `/product` i `/cart` w `samples/Tacit.Brand.Sample` | wdrożone | TacitRadio, TacitChoice, TacitPrice, TacitCartLine, TacitOrderSummary, TacitSteps, TacitCartLink | Wdrożone w KAN-508. Odstępstwa: przycisk opcji i pole wyboru to kontrolki przeglądarki w kolorze `accent-color`, a nie rysunek z Figmy; „Usuń” w pozycji koszyka ma ukryty dopisek nazwy. Nazwa strony ma jeszcze dopisek „– propozycja” i warto ją zmienić na „Zakup” |

## Bez mapowania Code Connect

Te komponenty Figmy w kodzie renderuje inny komponent, więc osobny kod tylko by go dublował:

| Komponent w Figmie | Renderuje go w kodzie |
|---|---|
| TacitValidationSummary/Item | `TacitValidationSummary` z komunikatów walidacji |
| TacitPaginator/Przycisk | `TacitPaginator` |
| TacitNav/Item | `TacitNav` z `Items` |
| TacitThemeButton, TacitHeaderMenuButton | `TacitHeader` |
| TacitLanguageMenu | `TacitLanguageSwitch` (mapowanie ma TacitLanguageButton) |
| TacitMenuItem | `TacitLanguageSwitch` i `TacitAccountMenu` |
| TacitSteps/Item, TacitSteps/Telefon | `TacitSteps` z `Items` i `Current`; poniżej 36em ten sam znacznik wygląda jak TacitSteps/Telefon |
| Icon/* | Ikony statusu i koszyk: komponent, który ich używa. Ikony bibliotek: pliki SVG |

## W kodzie, bez odpowiednika w Figmie

| Kod | Co to jest | Uwagi |
|---|---|---|
| `TacitSkipLink.razor`, `.t-skip-link` | Link „Przejdź do treści” | Widoczny tylko po fokusie. Warto dodać wariant do strony „Szkielet strony” |
| `web/adapters/starlight.css` | Mapowanie tokenów na Starlight | Brak makiety strony dokumentacji (patrz „Planowane”) |
| `web/adapters/docfx.css` | Mapowanie tokenów na DocFX | Jak wyżej |
| `web/tacit-theme-sync.js` | Wspólny wybór motywu dla serwisu i dokumentacji | Bez warstwy wizualnej |

## Planowane: dokumentacja (Starlight, DocFX)

Serwis dokumentacji bibliotek Tacit (ADR-C-0026, repo `dokumentacja`) korzysta z paczki `@tacitsoft/brand`. Adapter Starlight mapuje dziś kolory, nagłówek, fonty nagłówków, fokus i podkreślenie linków. Elementy Starlight dostają więc barwy marki, ale nie jej kształty. Brakuje:

| Brak | Figma | Kod | Status |
|---|---|---|---|
| Paleta kolorowania składni (słowa kluczowe, typy, literały, komentarze, interpunkcja), jedna dla obu motywów | Strona *Kod*, ramka „Kolorowanie składni” | `--tacit-color-syntax-*` sprawdzane przez `check-contrast.mjs`; `adapters/expressive-code.mjs` (Starlight); mapowanie highlight.js w `adapters/docfx.css` | wdrożone |
| Makieta strony przewodnika: drzewo nawigacji, treść, spis „On this page”, poprzednia/następna strona (komputer/telefon, jasny/ciemny) | Nowa strona „Dokumentacja – propozycja” | — | brak |
| `TacitHeader` z wyszukiwarką, dla dokumentacji | Wariant w „Szkielet strony” albo na stronie „Dokumentacja” | Nadpisanie komponentów nagłówka Starlight | brak |
| Blok kodu Starlight w stylu `TacitCode` (nagłówek z językiem, „Kopiuj”) | — (wystarczy `TacitCode`) | `adapters/expressive-code.mjs` (wtyczka `tacit-frames`), `adapters/starlight.css` | wdrożone: pasek z nazwą języka, stały przycisk z ikoną i napisem w języku strony („Kopiuj”/„Skopiowano”), polecenie powłoki w jednej linii jak `TacitCommand`, bez ramki terminala |
| Pasek boczny: bieżąca pozycja i grupy rozwijane jak `TacitNav/Item` | — (wystarczy `TacitNav`) | `adapters/starlight.css` | brak |
| `<Aside>` jak `TacitCallout` (kształt, ikony tonów) | — | `adapters/starlight.css` | częściowo: tylko kolory |
| `<Card>`, `<LinkCard>` jak `TacitCard`; `<Badge>` jak `TacitBadge`; `<Tabs>` jak `.t-segmented`; hero jak `.t-hero` | — | `adapters/starlight.css` | częściowo: tylko kolory |
| Okno wyszukiwania (Pagefind), komunikat o braku tłumaczenia, stopka strony | Na stronie „Dokumentacja” | `adapters/starlight.css` | brak |
