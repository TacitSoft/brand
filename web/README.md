# Style WWW Tacit

Wspólne style serwisu Blazor, przewodników Starlight i referencji API DocFX ([ADR-C-0026](../../adr/docs/adr/ADR-C-0026-dokumentacja-przewodniki-w-starlight-5-jezykow-referencja-api-z-docfx-wspolne-tokeny-marki.md), pkt 3). Wygląd wywodzi się z prototypu katalogu Tacit, z kolorami marki zamiast prototypowej zieleni.

Podgląd wszystkich komponentów w obu motywach: `preview.html`, opublikowany pod https://claude.ai/artifact/VbkkVaRMQ4FVmSFH6iPQ1b. Plik nie ma własnego `<!doctype>`, bo dokłada go publikacja.

## Pliki

| Plik | Co to jest | Kto używa |
|---|---|---|
| `tacit-tokens.css` | **Jedyne źródło wartości**: kolory (jasne i ciemne przez `light-dark()`), fonty, skala tekstu, odstępy, promienie, wysokość nagłówka, rozmiary celów | wszyscy |
| `tacit-fonts.css` + `fonts/` | `@font-face` dla rodzin „Tacit Display”, „Tacit Sans” i „Tacit Mono”, hostowanych lokalnie, i ich fontów zastępczych z dopasowanymi metrykami | wszyscy |
| `tacit-site.css` | Reset, typografia, układ i komponenty `.t-*` | Blazor |
| `tacit-theme.js` | Przełącznik jasny/ciemny/systemowy, bez mignięcia przy ładowaniu, ze wspólnym zapisem dla serwisu i dokumentacji | Blazor |
| `tacit-copy.js` | Przycisk „Kopiuj” w bloku kodu (`<TacitCode>`, `.t-code`) i w poleceniu (`.t-command`), z komunikatem dla czytnika ekranu | Blazor |
| `tacit-password.js` | Przycisk „Pokaż hasło” w polu hasła (`<TacitPassword>`, `.t-password`): `aria-pressed`, powrót do `password` przy wysyłaniu formularza | Blazor |
| `tacit-theme-sync.js` | Przenosi wybór motywu z dokumentacji do serwisu | Starlight, DocFX |
| `adapters/starlight.css` | `--tacit-*` → `--sl-*`, granatowy nagłówek, fonty nagłówków | Starlight |
| `adapters/docfx.css` | `--tacit-*` → zmienne Bootstrap 5, granatowy nagłówek z menu pakietów biblioteki, bloki kodu i kolorowanie składni (highlight.js) | DocFX modern |
| `adapters/expressive-code.mjs` | Konfiguracja bloków kodu Starlight (Expressive Code): kolorowanie składni z `--tacit-color-syntax-*` i ramka jak `TacitCode` | Starlight |
| `adapters/resolve-tokens.mjs` | Rozwiązuje tokeny z `tacit-tokens.css` do wartości hex dla narzędzi, które nie przyjmują `var()` (Expressive Code, sprawdzanie kontrastu) | Starlight, CI |
| `starlight/*.astro` | Przycisk motywu i lista języków w belce oraz w menu na telefonie zamiast list `<select>` Starlight (odpowiedniki `ThemeSwitch` i `TacitLanguageSwitch`), belka z menu ☰ na stronach bez paska bocznego (`Header`), `<head>` z preloadem fontów (`Head`, odpowiednik `TacitHead`) oraz kafelek biblioteki `LibraryCard` | Starlight |
| `icons/libraries/*.svg` | Symbole bibliotek Tacit do odróżniania ich w serwisie, `results.svg` (Tacit.Results) i `diagnostics.svg` (Tacit.Diagnostics). Siatka 16×16, kontur 1,5 px, `stroke="currentColor"`, kolor nadaje otoczenie. Źródło: Figma *Tacit.Brand – Design System*, strona *Icons*, komponenty `Icon/Library/*`. W Blazorze pod `_content/Tacit.Brand/icons/libraries/` | Blazor, Starlight |
| `package.json` | Definicja paczki npm `@tacitsoft/brand` | Starlight, DocFX |
| `../src/Tacit.Brand/` | Paczka NuGet `Tacit.Brand` (Razor Class Library): pliki z `web/` jako zasoby statyczne, `ThemeSwitch.razor`, wspólne komponenty stron modułów (`TacitTable`, `TacitField`, `TacitValidationSummary`, `TacitButton`, `TacitCallout`, `TacitBreadcrumbs`, `TacitNav`, `TacitEmpty`, `TacitBadge`, `TacitTags`, `TacitCard`, `TacitPanel`, `TacitCheck`, `TacitSearch`, `TacitPassword`, `TacitFieldset`, `TacitErrorPage`, `TacitChips`, `TacitCode`, `TacitCommand`, `TacitHeader`, `TacitLanguageSwitch`, `TacitAccountLink`, `TacitSkipLink`, `TacitFooter`, a do zakupu `TacitRadio`, `TacitChoice`, `TacitPrice`, `TacitCartLine`, `TacitOrderSummary`, `TacitSteps`, `TacitCartLink`), ostrzeżenie TBRAND001 o hexie w `*.razor.css`, wzór `App.razor.example` z `App.razor`, `MainLayout.razor` i układem obszaru | Blazor |
| `../samples/Tacit.Brand.Sample/` | Aplikacja Blazor do oglądania komponentów: obszar z menu, tabela, formularz interaktywny i statyczny (SSR). `dotnet run --project samples/Tacit.Brand.Sample`, potem http://localhost:5273 | rozwój |
| `../tests/Tacit.Brand.Tests/` | Testy znacznika komponentów (bUnit): powiązania etykiet, `aria-*`, stan pusty, menu | CI |
| `tools/check-contrast.mjs` | Sprawdza kontrast WCAG wszystkich par tokenów w obu motywach | CI |
| `DOSTEPNOSC.md` | Wymagania dostępności: przepisy, co dają style, co musi zrobić znacznik, jak testować | wszyscy |

Kolejność dołączania jest wszędzie ta sama: **fonty → tokeny → style lub adapter**.

## Zasady

- Kolor, font i odstęp zawsze bierzemy z `var(--tacit-*)`. Hex wpisujemy tylko w `tacit-tokens.css` (ADR-C-0026). Dotyczy to też `*.razor.css`.
- Komponenty używają **tokenów semantycznych** (`--tacit-color-fg`, `--tacit-color-primary`…), nie skal (`--tacit-navy-600`). Dzięki temu motyw ciemny działa bez dodatkowego kodu.
- Zmiana koloru w tokenach wymaga przejścia `node web/tools/check-contrast.mjs`.
- Pomarańcz marki to w jasnym motywie wyłącznie ozdoba, bo na bieli ma kontrast 2:1. Jako kolor tekstu służy `--tacit-color-accent-text`.
- Style `tacit-site.css` są w warstwach `@layer tacit.*`, więc style izolowane komponentów wygrywają bez `!important`.

## Motyw jasny i ciemny

- Domyślnie motyw idzie za systemem (`prefers-color-scheme`). Działa to bez JS.
- Wybór użytkownika ustawia `data-theme="light|dark"` na `<html>`. DocFX używa `data-bs-theme` i tokeny rozumieją oba atrybuty.
- Tokeny kolorów mają postać `light-dark(jasny, ciemny)`, więc wystarczy zmienić `color-scheme`. Nagłówek ma `color-scheme: dark` i w obu motywach jest granatowy, tak samo w serwisie, w Starlight i w DocFX.
- Serwis i dokumentacja leżą w jednej domenie, więc wybór zapisujemy pod kluczami wszystkich trzech narzędzi: `tacit-theme`, `starlight-theme` i `theme` (DocFX). Motyw ustawiony w jednym miejscu obowiązuje we wszystkich. Nazwy kluczy Starlight i DocFX to szczegół implementacyjny tych narzędzi, więc sprawdzaj je przy ich aktualizacji.
- `light-dark()` wymaga przeglądarek z 2024 r. (Chrome/Edge 123, Firefox 120, Safari 17.5).

## Fonty

| Rodzina | Krój | Cyrylica |
|---|---|---|
| Tacit Display (nagłówki h1–h3, 450–600) | Newsreader | nie |
| Tacit Sans (tekst, interfejs, h4) | Public Sans | nie |
| Tacit Mono (kod) | JetBrains Mono | tak |

Każdy krój ma jedną rolę: szeryfowy Newsreader tylko w nagłówkach h1–h3 (także tytuły kart i paneli), Public Sans w tekście i całym interfejsie (przyciski, pola, etykiety, tabele, menu, h4), JetBrains Mono tylko w kodzie. Wersje i liczby w metadanych mają cyfry tabelaryczne Public Sans, nie monospace. Etykiety piszemy zdaniowo, bez wersalików. „Tacit Display” jest osobną rodziną, żeby krój nagłówków dało się zmienić w jednym miejscu. Odstęp liter zależy od rozmiaru: `--tacit-tracking-display` (−0,015em) dla hero i h1, `--tacit-tracking-heading` (−0,005em) dla h2 i h3, h4 i mniejsze bez zmiany.

Fonty ładują się z `font-display: swap`, więc zanim plik dojdzie, tekst rysuje font systemowy. Żeby przy podmianie nic nie skakało (np. znak „Tacit” w nagłówku przy każdym przejściu między stronami), stos w tokenach ma zaraz za fontem Tacit rodziny „Tacit Display Fallback” (Georgia) i „Tacit Sans Fallback” (Arial) z `tacit-fonts.css`. Mają `size-adjust` i nadpisane metryki pionowe, dzięki którym tekst zajmuje tyle samo miejsca co Newsreader i Public Sans. Wartości są zmierzone w przeglądarce osobno dla grubości zwykłej i pogrubionej, bo przy osi rozmiaru optycznego Newsreadera proporcje z pliku się nie zgadzają; sposób pomiaru opisuje komentarz w `tacit-fonts.css`. Po wymianie lub aktualizacji fontu zmierz je ponownie. Tacit Mono nie ma takiego fontu, bo kod rzadko stoi w pierwszym widoku strony.

Fonty zastępcze wyrównują szerokość, ale nie kształt liter: Georgia ma niższe litery niż Newsreader, więc sama podmiana nadal jest widoczna. Dlatego aplikacja w `<head>`, przed arkuszami stylów, ładuje z wyprzedzeniem (`<link rel="preload" as="font" type="font/woff2" crossorigin>`) cztery pliki: `newsreader-latin`, `newsreader-latin-ext`, `public-sans-latin` i `public-sans-latin-ext` (latin-ext ma polskie litery). Wtedy font jest gotowy przed pierwszym malowaniem, także przy wyłączonym cache, co sprawdziliśmy w Edge. W Blazorze robi to `<TacitHead />`, w Starlight `starlight/Head.astro`, który dokłada jeszcze `jetbrains-mono-latin` (kod jest na każdej stronie przewodnika, także w nagłówkach).

## Motyw edytora

Jedynym ozdobnikiem jest motyw z edytora kodu, wzięty z logo: bursztynowa belka pod trzonem T to kursor `_`.

- `.t-hero` jest złożone jak plik: każde bezpośrednie dziecko to linia z numerem w rynnie, `h1` to bieżąca linia, a po nim stoi bursztynowy kursor, który mruga trzy razy po załadowaniu (bez animacji przy `prefers-reduced-motion`). Numery i kursor mają pusty tekst alternatywny, więc czytnik ekranu ich nie czyta.
- Gdy samo hero ma co najmniej 50em szerokości zawartości (zapytanie kontenerowe, więc działa też obok menu bocznego), po prawej od nagłówka stoi smuga śladu: kaskada spanów jak w widoku trace, bursztynowa ścieżka krytyczna z zanikającym ogonem i poświata `--tacit-color-accent-glow`. Smuga zaczyna się w 56% szerokości hero, więc w węższym hero nagłówek powinien być krótki. To pseudoelementy `.t-hero::before` i `::after`, bez znacznika; w trybie wymuszonych kolorów znikają. Nie stawiaj w hero własnego tła ani obrazka po prawej, bo zasłonią smugę.
- Ten sam motyw powtarzają: dolna krawędź belki (smuga `--tacit-header-streak`, też w adapterach Starlight i DocFX), miniatura śladu na belce (`--tacit-header-trace`, od 80em, też w obu adapterach), koniec śladu nad stopką przy prawej krawędzi treści i górna krawędź karty przy najechaniu. Na stronie błędu (`.t-hero--error`, komponent `<TacitErrorPage>`) ślad jest przerwany: ścieżka krytyczna kończy się spanem błędu, dalsze spany są przerywane, poświata `--tacit-color-danger-glow`.
- Przycisk główny ma bursztynową dolną krawędź (`--tacit-color-primary-bar`; w ciemnym motywie, na bursztynowym przycisku, ciemniejszy bursztyn), a karta z linkiem zmienia górną krawędź na bursztyn po najechaniu.
- Bursztyn jest tu wyłącznie ozdobą (w jasnym motywie ma 2:1), więc żaden stan nie zależy tylko od niego.

## Punkty przełamania

Media queries nie przyjmują `var()`, więc punkty przełamania nie są tokenami. Używamy tylko czterech, także w `*.razor.css` (`min-width: X` albo `max-width: X - 0.01em`):

| Punkt | px | Co się zmienia |
|---|---|---|
| `36em` | 576 | 2 kolumny kart, etykiety przełącznika motywu, większy odstęp w kartach |
| `48em` | 768 | szerszy margines strony |
| `64em` | 1024 | nagłówek w jednym wierszu i przyklejony, menu obszaru rozwinięte obok treści, boczna kolumna strony produktu, 3 kolumny kart |
| `80em` | 1280 | miniatura śladu wywołań w nagłówku (sama ozdoba) |

Rosyjska wersja stron jest wstrzymana, więc fonty nie mają cyrylicy (poza kodem). Gdy wróci, cyrylicę dołożymy w `tacit-fonts.css` osobnymi blokami `@font-face` z `unicode-range`, bez ruszania łacińskich. Wszystkie fonty są na licencji SIL OFL 1.1 (`fonts/OFL-*.txt`) i są hostowane lokalnie, bez Google Fonts: nie przekazujemy adresów IP odwiedzających podmiotowi trzeciemu i nie zależymy od zewnętrznego CDN.

## Dystrybucja

Z `web/` powstają dwie paczki o tej samej wersji, publikowane w **GitHub Packages** organizacji TacitSoft:

| Paczka | Feed | Dla kogo | Zawartość |
|---|---|---|---|
| npm `@tacitsoft/brand` | `https://npm.pkg.github.com` | Starlight, DocFX | Wszystkie pliki CSS i JS, adaptery, fonty |
| NuGet `Tacit.Brand` | `https://nuget.pkg.github.com/TacitSoft/index.json` | Serwis Blazor, biblioteki z UI modułów | Tokeny, fonty, `tacit-site.css`, `tacit-theme.js`, `tacit-copy.js`, `tacit-password.js`, ikony, `<ThemeSwitch />`, komponenty stron modułów, reguła TBRAND001 |

Pliki leżą tylko w `web/`. Projekt `src/Tacit.Brand` ich nie kopiuje, tylko podlinkowuje jako static web assets.

**Wydanie nowej wersji**: `git tag v0.2.0 && git push origin v0.2.0`. Workflow `.github/workflows/release.yml` sprawdza kontrast, uruchamia testy komponentów, buduje obie paczki i publikuje je. Wersja pochodzi z tagu (ADR-C-0003), a publikacja jest tylko po tagu (ADR-C-0008). Każdy push i PR też buduje paczki i zostawia je jako artefakt workflow, ale ich nie publikuje.

Semver: zmiana wartości tokenu to wersja patch albo minor. Usunięcie lub zmiana nazwy tokenu, klasy `.t-*`, pliku, komponentu albo jego parametru to wersja major, bo psuje style lub kod odbiorców.

### Dostęp do paczek

GitHub Packages wymaga uwierzytelnienia przy pobieraniu paczek npm i NuGet, także publicznych.

- **Lokalnie**: klasyczny Personal Access Token z uprawnieniem `read:packages`. Tokeny fine-grained nie działają z feedami npm i NuGet. Token trzymaj w zmiennej środowiskowej, a nie w repo.
- **W Actions innego repo**: w ustawieniach **każdej z paczek** (Package settings → Manage Actions access) dodaj to repo z rolą Read. Wtedy wystarczy `GITHUB_TOKEN` i `permissions: packages: read` w workflow.

npm, plik `.npmrc` w repo odbiorcy:

```ini
@tacitsoft:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

NuGet, plik `nuget.config` w repo odbiorcy:

```xml
<configuration>
  <packageSources>
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="tacitsoft" value="https://nuget.pkg.github.com/TacitSoft/index.json" />
  </packageSources>
  <packageSourceMapping>
    <packageSource key="nuget.org"><package pattern="*" /></packageSource>
    <packageSource key="tacitsoft"><package pattern="Tacit.*" /></packageSource>
  </packageSourceMapping>
</configuration>
```

Hasło do źródła dodaj poza repo: `dotnet nuget update source tacitsoft --username <login> --password <PAT> --store-password-in-clear-text`. W CI zrób to samo z `GITHUB_TOKEN`.

## Podłączenie

### Blazor

```xml
<PackageReference Include="Tacit.Brand" Version="0.9.*" />
```

W `_Imports.razor` dodaj `@using Tacit.Brand`. Komponenty stron modułów i ich użycie opisuje [README paczki](../src/Tacit.Brand/README.md). Pliki są pod `_content/Tacit.Brand/…`, a ikony pod `_content/Tacit.Brand/icons/`. `MapStaticAssets` i `@Assets[...]` dają im kompresję i fingerprinting, więc bundler nie jest potrzebny. Wzór `App.razor` i layoutu jest w `src/Tacit.Brand/App.razor.example`.

Usuń Bootstrapa z szablonu Blazora. Klasy `.t-*` z nim nie kolidują, ale dwa systemy stylów to dwa źródła prawdy.

### Starlight

Paczka trafia do bundla Vite: Vite rozwiązuje `url(fonts/…)` z `node_modules`, dopisuje hash i kopiuje fonty do wyniku.

```js
// astro.config.mjs
import { readFileSync } from 'node:fs';
import { tacitExpressiveCode } from '@tacitsoft/brand/adapters/expressive-code.mjs';

const themeSync = readFileSync(new URL(import.meta.resolve('@tacitsoft/brand/tacit-theme-sync.js')), 'utf8');

starlight({
  customCss: [
    '@tacitsoft/brand/tacit-fonts.css',
    '@tacitsoft/brand/tacit-tokens.css',
    '@tacitsoft/brand/adapters/starlight.css',
  ],
  components: {
    // Domyślny <head> Starlight plus preload fontów marki (bez przemalowania fontem zastępczym).
    Head: '@tacitsoft/brand/starlight/Head.astro',
    // Na stronach bez paska bocznego (strona startowa) menu ☰ z językiem i motywem na telefonie.
    Header: '@tacitsoft/brand/starlight/Header.astro',
    // Zamienione celowo: Starlight rysuje motyw przed językiem, a w projekcie język jest pierwszy.
    ThemeSelect: '@tacitsoft/brand/starlight/LanguageSelect.astro',
    LanguageSelect: '@tacitsoft/brand/starlight/ThemeSelect.astro',
  },
  head: [{ tag: 'script', content: themeSync }],
  expressiveCode: tacitExpressiveCode(),
})
```

`adapters/starlight.css` styluje język i motyw tylko w komponentach `starlight/*.astro`, więc podpinaj je razem z adapterem. Na telefonie Starlight przenosi język i motyw do menu ☰ pod nawigacją, ale ☰ rysuje tylko na stronach z paskiem bocznym. `Header.astro` dokłada ten sam ☰ na stronach bez paska bocznego, z samymi sekcjami „Język” i „Motyw”; bez niego strony startowej nie da się na telefonie przełączyć na inny język. Komponenty mają teksty po angielsku, polsku, niemiecku i francusku; w innym języku są angielskie.

Kafelek biblioteki z jej symbolem (w `.mdx`, zwykle w `<CardGrid>`):

```mdx
import LibraryCard from '@tacitsoft/brand/starlight/LibraryCard.astro';

<LibraryCard icon="results" title="Tacit.Results" description="…" href="/docs/pl/results/" />
```

`tacitExpressiveCode()` ustawia bloki kodu (Expressive Code): kolorowanie składni z tokenów `--tacit-color-syntax-*` i ramkę jak `TacitCode`. Expressive Code przelicza kolory motywu, więc dostaje je jako hex rozwiązany z `tacit-tokens.css`. Tło bloku w danym motywie podmienia `adapters/starlight.css`.

### DocFX (szablon modern)

DocFX nie ma bundlera, więc pliki z paczki npm kopiuje do szablonu skrypt uruchamiany przed `docfx build`:

```js
// scripts/copy-brand.mjs
import { cpSync } from 'node:fs';

const brand = new URL('.', import.meta.resolve('@tacitsoft/brand/package.json'));
const target = new URL('../docfx/template/public/', import.meta.url);
for (const f of ['tacit-fonts.css', 'tacit-tokens.css', 'tacit-theme-sync.js', 'fonts/']) {
  cpSync(new URL(f, brand), new URL(f, target), { recursive: true });
}
cpSync(new URL('adapters/docfx.css', brand), new URL('docfx.css', target));
```

Skopiowane pliki dopisz do `.gitignore`. Potem:

```css
/* template/public/main.css */
@import url("tacit-fonts.css");
@import url("tacit-tokens.css");
@import url("docfx.css");
```

```js
// template/public/main.js
import './tacit-theme-sync.js';
```

## Komponenty (`tacit-site.css`)

| Klasa | Zastosowanie |
|---|---|
| `.t-page`, `.t-wrap`, `.t-main` | Szkielet strony, kontener szerokości, główny obszar |
| `.t-area`, `.t-area__nav` | Układ obszaru modułów: menu obszaru obok treści (od 1024 px), na węższym ekranie nad treścią |
| `.t-sidenav`, `.t-sidenav__details`, `.t-sidenav__summary`, `.t-sidenav__body`, `.t-sidenav__title` | Menu obszaru z grupami (`<TacitNav>`, także z pozycjami z `<ModuleNavigation>`). Poniżej 64em zwinięte w `<details>` pod przyciskiem, od 64em rozwinięte obok treści. Bieżąca strona: `aria-current="page"` albo `.active` |
| `.t-skip-link` | „Przejdź do treści” |
| `.t-header`, `.t-header__inner`, `.t-header__end`, `.t-brand`, `.t-nav` | Granatowy nagłówek z nawigacją (`aria-current="page"` albo `.active` z `NavLink`). Od 80em przed `.t-header__end` stoi miniatura śladu wywołań (ozdoba w CSS, bez znacznika) |
| `.t-header__action`, `.t-header__action-label` | Konto w nagłówku: logowanie albo nazwa zalogowanego, ikona (albo `.t-avatar`) + etykieta. Poniżej 36em sama ikona, etykieta zostaje dla czytnika ekranu (wzór w `App.razor.example`) |
| `.t-header__menu`, `.t-header__menu-button` | `<details>` bez `name` wokół `.t-header__end` z językiem i motywem (ADR-C-0047). Od 36em bez przycisku, treść w belce (`::details-content`). Poniżej 36em w belce przycisk ☰ (`summary`, nazwa w `.t-visually-hidden`), a `.t-header__end` jest panelem pod belką w motywie strony: język i motyw pionowo, sekcje oddzielone linią, nazwy z `aria-label` przełączników |
| `.t-header__account` | Konto za menu, także na telefonie (`<TacitAccountMenu>` albo `<TacitAccountLink>`) |
| `.t-header__cart`, `.t-header__count` | Koszyk w belce (`<TacitCartLink>`): `.t-header__action` z liczbą pozycji, przed kontem |
| `.t-header__pop`, `.t-header__pop-button`, `.t-header__pop-panel`, `.t-header__list`, `.t-header__chevron` | Rozwijane w belce (`<details name="t-header">`): przycisk na granacie, karta pod nim w motywie strony, lista wierszy z ✓ przy `aria-current`. Język (`.t-language-switch`) i konto (`.t-account-menu`) |
| `.t-account-menu`, `.t-account-menu__panel`, `.t-account-menu__who`, `.t-account-menu__name`, `.t-account-menu__email`, `.t-header__logout` | Karta konta (`<TacitAccountMenu>`): kto jest zalogowany, „Moje konto”, formularz wylogowania. Na telefonie w belce samo kółko z inicjałami, karta pod belką na całą szerokość |
| `.t-avatar`, `.t-avatar--sm` | Kółko z inicjałami (`<TacitAvatar>`): bursztyn i granat w obu motywach, `aria-hidden` |
| `.t-segmented` | Przełącznik segmentowy: motyw (`aria-pressed`) i inne krótkie wybory (`aria-current`) |
| `.t-theme-switch`, `.t-theme-switch__cycle` | Przełącznik motywu (`<ThemeSwitch>`). W belce od 36em jedna okrągła ikona bieżącego motywu (`data-current`), która przechodzi jasny → ciemny → systemowy; poza belką i w menu na telefonie trzy przyciski `.t-segmented` |
| `.t-btn` + `--primary`, `--ghost`, `--danger`, `--sm`, `--block` | Przyciski. Stan ładowania przez `aria-busy="true"` |
| `.t-hero`, `.t-lead`, `.t-eyebrow` | Nagłówek strony głównej z numerami linii i kursorem, lead, etykieta z bursztynowym znacznikiem |
| `.t-grid`, `.t-split`, `.t-stack`, `.t-cluster`, `.t-prose` | Układy: siatka kart 1→2→3, treść z boczną kolumną, odstępy, szpalta czytelnicza |
| `.t-card` + `__head`, `__link`, `__foot` | Karta (`<TacitCard>`). Link tylko w tytule, cała karta klikalna |
| `.t-panel` (`<TacitPanel>`), `.t-facts`, `.t-links`, `.t-kicker` | Panele boczne, lista klucz–wartość, lista powiązań, mała etykieta (rodzaj produktu) |
| `.t-badge` + `--accent`, `--success`, `--danger`, `.t-tags` | Odznaki i tagi (`<TacitBadge Tone>`, `<TacitTags Items>`) |
| `.t-chips`, `.t-chip`, `.t-chip__count` | Filtry (`<TacitChips>`): przycisk z `aria-pressed` albo link z `aria-current="true"` |
| `.t-field`, `.t-label`, `.t-hint`, `.t-error`, `.t-input`, `.t-select`, `.t-textarea`, `.t-check`, `.t-search` | Formularze. Obsługują też klasy z `EditForm` (`.invalid`, `.validation-message`, `.validation-errors`). Podsumowanie błędów `<TacitValidationSummary>` to `.t-callout.t-callout--danger.validation-errors` z ikoną; `<ul class="validation-errors">` z Blazora wygląda tak samo, bez ikony |
| `.t-password`, `.t-password__toggle` | Pole hasła z przyciskiem „Pokaż hasło” 36×36 w środku (`<TacitPassword>`, `tacit-password.js`); bez skryptu przycisk ma `hidden` |
| `.t-fieldset` + `--small` | Grupa opcji (`<TacitFieldset>`): `<fieldset>` bez ramki, `<legend>` jak mały nagłówek, a z `--small` jak etykieta pola; `.t-hint` i `.t-error` grupy pod legendą |
| `.t-choices` + `--columns`, `.t-choice` | Kafelki wyboru (`<TacitChoice>`), cały klikalny, zaznaczenie przez `:has(:checked)` |
| `.t-price` + `--sm` | Cena z okresem, brutto i rabatem (`<TacitPrice>`) |
| `.t-cart`, `.t-cart__line` + `--addon` | Lista pozycji koszyka (`<TacitCartLine>`) |
| `.t-order` | Podsumowanie zamówienia (`<TacitOrderSummary>`), na bazie `.t-panel`. W `.t-split` poszerza boczną kolumnę do 22,5rem |
| `.t-steps` | Kroki zamówienia (`<TacitSteps>`). Poniżej 36em tekst „Krok 2 z 4: …” i pasek z odcinków |
| `.t-callout` + `--success`, `--warning`, `--danger`, `__icon`, `__body`, `__title` | Komunikaty (`<TacitCallout>`). Ikona tonu w osobnej kolumnie, gdy w środku jest `svg.t-callout__icon` (ozdobna, `aria-hidden`); znacznik w `web/preview.html`. Bez ikony jedna kolumna jak dotąd |
| `.t-table` | Tabela w ramce, przewijana na wąskich ekranach (`<TacitTable>`), z cieniem przy krawędzi, za którą jest jeszcze treść. Identyfikatory `.t-mono` się nie łamią (`.t-mono.t-small` tak); mały przycisk w komórce stoi w linii z tekstem wiersza |
| `.t-datagrid` | Ramka QuickGrid z `Theme="tacit"`: `.t-table` z siatką i `<TacitPaginator>` (paczka `Tacit.Brand.QuickGrid`) pod nią (`src/Tacit.Brand/README.md`, „QuickGrid”) |
| `.t-code` + `__bar`, `__lang` | Blok kodu z nazwą języka i przyciskiem „Kopiuj” (`<TacitCode>`, `tacit-copy.js`). Każdy `pre` przewija się w bok z cieniem przy krawędzi |
| `.t-command` | Polecenie do skopiowania (`dotnet add package …`, `<TacitCommand>`) z przyciskiem `data-tacit-copy` (`tacit-copy.js`) |
| `.t-breadcrumbs`, `.t-empty`, `.t-footer` | Okruszki, stan pusty, stopka z końcem śladu |
| `.t-hero--error` | Hero strony błędu z przerwanym śladem (`<TacitErrorPage>`) |
| `.t-visually-hidden`, `.t-muted`, `.t-mono`, `.t-small`, `.t-nowrap` | Narzędzia |
