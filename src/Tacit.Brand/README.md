# Tacit.Brand

Marka Tacit dla serwisu Blazor: tokeny `--tacit-*`, fonty, style komponentów `.t-*`, skrypt motywu, `<ThemeSwitch />` i wspólne komponenty stron modułów. Źródło: repo `TacitSoft/brand`, katalog `web/` (ADR-C-0026). Komponenty dla stron modułów wynikają z ADR-C-0031 pkt 9: strony z kilku bibliotek mają wyglądać jak jedna aplikacja.

```xml
<PackageReference Include="Tacit.Brand" Version="0.9.*" />
```

```razor
@* _Imports.razor *@
@using Tacit.Brand
```

```razor
@* App.razor, <head> *@
<TacitHead />
@* style aplikacji (np. Tacit.Web.styles.css) po TacitHead, potem <HeadOutlet /> *@
```

`<TacitHead />` wstawia zasoby marki w kolejności, od której zależy wygląd: `tacit-theme.js` blokująco (inaczej strona mignie w złym motywie), `tacit-copy.js` i `tacit-password.js` z `defer`, preload czterech fontów łacińskich (bez niego strona przy każdym wejściu rysuje się fontem zastępczym i po chwili podmienia krój), style fonty → tokeny → `tacit-site.css` przez `@Assets[...]`, kolor paska przeglądarki i ikony. Adresy są od korzenia aplikacji (z `PathBase`), a nie względne do `<base href>`, więc komponent działa też na stronach z CSP `base-uri 'none'`. Parametry `CopyScript`, `PasswordScript`, `PreloadFonts` i `Icons` (domyślnie `true`) wyłączają części, które aplikacja dostarcza sama.

Ikony są pod `_content/Tacit.Brand/icons/` (`favicon.ico`, `icon-rounded.svg`, `icon-rounded-180.png`, `-192`, `-512`).

Pełny wzór `App.razor`, `MainLayout.razor` i układu obszaru modułów jest w repo w `src/Tacit.Brand/App.razor.example`. Opis klas i zasad: `web/README.md`, dostępność: `web/DOSTEPNOSC.md`. Wszystkie komponenty w działaniu pokazuje aplikacja `samples/Tacit.Brand.Sample` w repo.

## Komponenty

Komponenty renderują sam znacznik z klasami `.t-*` i nie mają własnych stylów ani skryptów. Działają w statycznym SSR i w Interactive Server. Atrybuty spoza parametrów (`class`, `id`, `@onclick`, `aria-*`) przechodzą na główny element, a `class` jest doklejana do klas `.t-*`. Domyślne teksty są po polsku. W aplikacji wielojęzycznej przekazuj je z `IStringLocalizer`.

| Komponent | Klasy | Do czego |
|---|---|---|
| `<TacitTable>` | `.t-table`, `.t-empty` | Tabela danych przewijana w poziomie i osiągalna klawiaturą, ze stanem pustym |
| `<TacitField>` | `.t-field`, `.t-label`, `.t-hint`, `.t-error` | Pole formularza: etykieta, podpowiedź i błąd połączone z kontrolką, zgodne z `EditForm` |
| `<TacitCheck>` | `.t-field--check`, `.t-check` | Pole wyboru w formularzu: kontrolka w etykiecie, te same parametry co `TacitField` |
| `<TacitPassword>` | `.t-password` | Pole hasła z przyciskiem „Pokaż hasło” (`tacit-password.js`), także w statycznym SSR |
| `<TacitFieldset>` | `.t-fieldset` + `--small` | Grupa opcji: `<fieldset>` z legendą, podpowiedzią i błędem grupy połączonymi z grupą, zgodna z `EditForm` |
| `<TacitSearch>` | `.t-search` | Pole wyszukiwania z lupą i ukrytą etykietą |
| `<TacitValidationSummary>` | `.validation-errors` | Podsumowanie błędów z linkami do pól, z fokusem po nieudanym wysłaniu |
| `<TacitButton>` | `.t-btn` | Przycisk (`<button>`) albo link w wyglądzie przycisku (`<a>`) |
| `<TacitCallout>` | `.t-callout` | Komunikat, opcjonalnie region na żywo |
| `<TacitBreadcrumbs>` | `.t-breadcrumbs` | Okruszki z bieżącą stroną |
| `<TacitNav>` | `.t-sidenav` | Menu obszaru modułów z grupami |
| `<TacitEmpty>` | `.t-empty` | Stan pusty |
| `<TacitErrorPage>` | `.t-hero--error` | Strona błędu (404, 500) z przerwanym śladem |
| `<TacitBadge>` | `.t-badge` | Odznaka stanu przy nazwie, `Tone`: Default, Accent, Success, Danger |
| `<TacitTags>` | `.t-tags` | Lista tagów (kategorie, technologie), nieinteraktywna |
| `<TacitCard>` | `.t-card` | Karta w siatce `.t-grid`, cała klikalna, z jednym linkiem w tytule |
| `<TacitPanel>` | `.t-panel` | Panel w bocznej kolumnie z tytułem jako nagłówkiem |
| `<TacitChips>` | `.t-chips`, `.t-chip` | Filtry listy: wybór pojedynczy, w adresie albo interaktywnie |
| `<TacitCode>` | `.t-code` | Blok kodu z nazwą języka i przyciskiem „Kopiuj” |
| `<TacitCommand>` | `.t-command` | Polecenie jednowierszowe z przyciskiem „Kopiuj” |
| `<TacitHeader>` | `.t-header`, `.t-brand`, `.t-nav`, `.t-header__menu`, `.t-header__account` | Nagłówek serwisu: marka, nawigacja główna, język i motyw (na telefonie w menu ☰), konto w slocie `Account` |
| `<TacitLanguageSwitch>` | `.t-header__pop`, `.t-language-switch` | Wybór języka: przycisk „🌐 PL ▾” z listą pełnych nazw, z `lang`, `hreflang` i `aria-current` |
| `<TacitAccountMenu>` | `.t-header__pop`, `.t-account-menu` | Menu zalogowanego: inicjały i nazwa rozwijają kartę z e-mailem, „Moje konto” i wylogowaniem (POST z antiforgery) |
| `<TacitAccountLink>` | `.t-header__action` | Link konta w nagłówku („Zaloguj się”), z etykietą zastępczą „Konto” |
| `<TacitCartLink>` | `.t-header__cart`, `.t-header__count` | Koszyk w nagłówku z liczbą pozycji, w slocie `Account` przed kontem |
| `<TacitAvatar>` | `.t-avatar` | Kółko z inicjałami (ozdoba, `aria-hidden`) |
| `<TacitSkipLink>` | `.t-skip-link` | „Przejdź do treści” z bieżącą ścieżką (działa przy `<base href="/">`) |
| `<TacitFooter>` | `.t-footer` | Stopka: tekst i linki |
| `<TacitRadio>` | `.t-field--check`, `.t-check` | Przycisk opcji z opisem, w grupie `<TacitFieldset>` |
| `<TacitChoice>` | `.t-choice`, `.t-choices` | Kafelek wyboru wersji (Radio) albo dodatku (Check) z ceną, zawartością i powodem niedostępności |
| `<TacitPrice>` | `.t-price` | Cena z okresem, kwotą brutto i rabatem |
| `<TacitCartLine>` | `.t-cart`, `.t-cart__line` | Pozycja koszyka albo dodatek pod nią, z „Usuń” |
| `<TacitOrderSummary>` | `.t-order` | Podsumowanie zamówienia: wiersze, kwota do zapłaty, przycisk, uwaga |
| `<TacitSteps>` | `.t-steps` | Kroki zamówienia; na telefonie „Krok 2 z 4” z paskiem postępu |

### Szkielet strony

```razor
@* MainLayout.razor *@
<div class="t-page">
    <TacitSkipLink />
    <TacitHeader BrandTag="backoffice" Links="links">
        <ChildContent>
            <TacitLanguageSwitch Items="@([new("pl", "/pl/"), new("en", "/en/"), new("de", "/de/")])" Current="pl" />
        </ChildContent>
        <Account>
            <AuthorizeView>
                <Authorized>
                    <TacitAccountMenu Name="@context.User.Identity?.Name" Email="@context.User.FindFirst("email")?.Value"
                                      AccountHref="/konto" LogoutAction="/konto/wyloguj" />
                </Authorized>
                <NotAuthorized><TacitAccountLink Href="/konto/logowanie" Text="Zaloguj się" /></NotAuthorized>
            </AuthorizeView>
        </Account>
    </TacitHeader>
    <main id="main" tabindex="-1" class="t-wrap t-main">@Body</main>
    <TacitFooter Links="@([new("Deklaracja dostępności", "/dostepnosc")])">© Tacit</TacitFooter>
</div>
```

- Belka po prawej: język, motyw, konto, w tej kolejności także dla fokusu. `TacitHeader` wstawia `<ThemeSwitch />` sam, za treścią (językiem). Z przetłumaczonymi etykietami daj `ShowThemeSwitch="false"` i własny `<ThemeSwitch …/>` na końcu treści. W belce motyw to jedna okrągła ikona bieżącego motywu: kliknięcie przechodzi jasny → ciemny → systemowy, a `tacit-theme.js` ustawia jej nazwę „Motyw: Jasny”. Pozycje `Links` to `TacitLink(Text, Href, Match)`; bieżącą oznacza `NavLink` (`aria-current="page"`), dla strony głównej użyj `NavLinkMatch.All`. `NavLabel` (domyślnie „Główna”) musi się różnić od etykiety menu obszaru.
- **Na telefonie (poniżej 36em) w belce zostają marka, przycisk menu ☰ i konto** (ADR-C-0047). Język i motyw stoją w `<details class="t-header__menu">`: od 36em `::details-content` pokazuje je w belce, a poniżej 36em ☰ otwiera panel pod belką z tą samą treścią ułożoną pionowo (sekcje „Język” i „Motyw”, nazwy z `Label` języka i `GroupLabel` motywu). Konto (slot `Account`) stoi poza menu: kliknięcie w inicjały otwiera kartę konta. Nazwa ☰ dla czytnika to `MenuLabel` (domyślnie „Menu”, przetłumacz). Treść renderuje się raz i działa bez JS. Język i konto mają wspólne `name="t-header"`, więc otwarte jest najwyżej jedno z nich; menu ☰ nie ma `name`, bo język siedzi w nim (w jednej grupie otwarcie języka zamykałoby menu); po nawigacji się zwijają, a Escape i kliknięcie obok zamykają je z `tacit-theme.js`.
- Logo i `BrandHref` liczą się od bazy aplikacji, nie od `<base href>`: nagłówek działa też na stronach z CSP `base-uri 'none'` (strony interakcji Fiducii) i pod podścieżką. Pusty `BrandHref` prowadzi do bazy. Adresy w `Links` i w treści podaje aplikacja.
- `TacitAccountMenu` dla zalogowanego: `Name` (inicjały i nazwa; pusta daje `Label` „Konto”), opcjonalnie `Email` i `AccountHref` („Moje konto”), oraz `LogoutAction`. Wylogowanie to formularz POST z `<AntiforgeryToken />` do endpointu aplikacji, bez `data-enhance`, więc odpowiedź (zwykle przekierowanie do end session dostawcy tożsamości) przeładowuje stronę. POST, a nie link: obca strona nie wyloguje użytkownika samym adresem. Endpoint sprawdza token (`IAntiforgery.IsRequestValidAsync`, wzór w `samples/Tacit.Brand.Sample/Program.cs`). Teksty `Label`, `AccountText` i `LogoutText` przetłumacz.
- `TacitAccountLink` dla gościa („Zaloguj się”). Pusty `Text` daje `FallbackText` („Konto”), bo poniżej 36em widać samą ikonę, a link nadal musi mieć nazwę. `ShowAvatar` daje kółko z inicjałami zamiast ikony. Paczka nie zależy od autoryzacji: `AuthorizeView` zostaje w aplikacji.
- `TacitAvatar Name` bierze pierwszą literę pierwszego i ostatniego wyrazu („Anna Nowak” → „AN”); z e-maila część przed `@`. `Small` daje mniejsze kółko. Bez nazwy nie renderuje niczego.
- `TacitLanguageSwitch` w belce to przycisk z kodem bieżącego języka („Język: PL” dla czytnika), który rozwija listę linków; mieści dowolną liczbę języków. Na liście każdy język ma nazwę w nim samym z `CultureInfo` („Polski”, „English”, „Українська”), chyba że `TacitLanguage` ma `Text`. Każdy link ma `lang` i `hreflang`, bieżący `aria-current="page"` i ✓. Linki, nie `<select>` (WCAG 3.2.2).
- `TacitSkipLink` celuje w `<main id="main" tabindex="-1">`; inny cel podaj w `Target`.
- Pełny wzór: `App.razor.example`.

### Formularz

```razor
<EditForm Model="model" FormName="client" OnValidSubmit="Save">
    <DataAnnotationsValidator />
    <TacitValidationSummary />

    <TacitField For="() => model.Name" Hint="Widoczna na ekranie zgody." Required Context="field">
        <InputText @bind-Value="model.Name" class="t-input" @attributes="field.Attributes" />
    </TacitField>

    <TacitField For="() => model.Type" Context="field">
        <InputSelect @bind-Value="model.Type" class="t-select" @attributes="field.Attributes">…</InputSelect>
    </TacitField>

    <TacitButton Type="submit" Variant="TacitButtonVariant.Primary" Busy="saving">Zapisz</TacitButton>
</EditForm>
```

- Etykieta pochodzi z atrybutu pola modelu: najpierw `[Display(Name = "Nazwa")]` (także z `ResourceType` do lokalizacji), potem `[DisplayName]`. Tę samą kolejność ma komponent `DisplayName` z .NET 11. Parametr `Label` ją nadpisuje. Bez `Label` i bez atrybutu komponent rzuca wyjątek z nazwą pola.
- `field.Attributes` daje kontrolce `id`, `aria-describedby` (podpowiedź i błąd), `aria-required` i `aria-invalid`. Kontrolkę wybierasz sam: `InputText`, `InputSelect`, `InputTextArea`, `InputCheckbox` albo zwykły `<input>`.
- `Context="field"` jest potrzebny, bo `EditForm` zajmuje już nazwę `context`.
- `Required` daje gwiazdkę i `aria-required`, ale nie atrybut `required`, bo ten włącza walidację przeglądarki obok `EditForm`. Samą regułę daje `[Required]` na modelu.
- Identyfikator kontrolki powstaje z typu modelu i nazwy pola (`clientmodel-name`). Gdy ten sam model jest na stronie dwa razy, podaj `Id`.
- Bez `EditForm` podaj `Id` zamiast `For`, `Label` i błąd w parametrze `Error`. Ten parametr przyjmuje też błąd z odpowiedzi serwera przy `EditForm`.
- Pole wyboru to `<TacitCheck>` z tymi samymi parametrami (`For`, `Hint`, `Required`, `Error`, `Id`, `Label`). Kontrolka stoi w etykiecie przed tekstem, podpowiedź i błąd są wcięte pod tekst:

  ```razor
  <TacitCheck For="() => model.RequireConsent" Hint="Użytkownik zobaczy ekran zgody." Context="field">
      <InputCheckbox @bind-Value="model.RequireConsent" @attributes="field.Attributes" />
  </TacitCheck>
  ```

  Pole, które trzeba zaznaczyć (zgoda na regulamin): `Required` daje gwiazdkę, a regułę model, np. `[Range(typeof(bool), "true", "true", ErrorMessage = "…")]`.
- Pole hasła owiń w `<TacitPassword>`. Przycisk „Pokaż hasło” w polu przełącza `type` między `password` i `text`, a stan niesie `aria-pressed` przy stałej nazwie. Po kliknięciu myszą fokus wraca do pola z kursorem w tym samym miejscu, a z klawiatury zostaje na przycisku, żeby czytnik ekranu ogłosił nowy stan. Obsługuje go `tacit-password.js` (dołącza go `TacitHead`), więc działa też w statycznym SSR. Bez skryptu przycisku nie widać, a pole działa jak zwykłe hasło. Przy wysyłaniu formularza pole wraca do `password`. `autocomplete` (`current-password`, `new-password`) zostaw na kontrolce: menedżery haseł i wklejanie działają. Nazwę przycisku tłumaczy `ShowPasswordLabel`:

  ```razor
  <TacitField For="() => model.Password" Context="field">
      <TacitPassword>
          <InputText @bind-Value="model.Password" type="password" class="t-input" autocomplete="current-password" @attributes="field.Attributes" />
      </TacitPassword>
  </TacitField>
  ```

  W statycznym SSR zamiast `InputText` daj `<input type="password" class="t-input" name="Input.Password" …>`. Przycisk zastępuje pole „Powtórz hasło” (NIST SP 800-63B), więc nie dodawaj obu.
- Grupa opcji (przyciski opcji, kafelki, kilka pól wyboru na jedno pytanie) to `<TacitFieldset>`. Pytanie jest w `<legend>`, a podpowiedź i błąd grupy stoją pod nim i są połączone z grupą przez `aria-describedby`, więc czytnik ekranu czyta je razem z pytaniem:

  ```razor
  <TacitFieldset For="() => model.Kind" Hint="Można zmienić przy odnowieniu." Required>
      <TacitRadio Name="kind" Value="perpetual" Label="Licencja wieczysta" @bind-Selected="model.Kind" />
      <TacitRadio Name="kind" Value="yearly" Label="Subskrypcja roczna" @bind-Selected="model.Kind" />
  </TacitFieldset>
  ```

  Legenda i identyfikator biorą się z `For` tak jak w `TacitField`; bez `For` podaj `Legend` (i `Id`, gdy jest podpowiedź albo błąd, żeby identyfikatory były czytelne). `Small` zmniejsza legendę do rozmiaru etykiety pola, gdy grupa jest jednym z pól formularza (zakresy na ekranie zgody), a bez niego legenda wygląda jak mały nagłówek sekcji. `Required` daje tylko gwiazdkę, bo `<fieldset>` nie przyjmuje `aria-required`. Błąd z walidacji odświeża się po wysłaniu formularza; `TacitRadio` nie zgłasza zmiany pola do `EditContext`.
- `<TacitValidationSummary />` linkuje błędy pól z `<TacitField For>`, `<TacitCheck For>` i `<TacitFieldset For>` do kontrolek (w grupie do `<fieldset>`, który na czas błędu dostaje `tabindex="-1"`). W trybie interaktywnym po nieudanym wysłaniu dostaje fokus (WCAG 3.3.1). W statycznym SSR fokus nie przechodzi sam, ale podsumowanie stoi na górze formularza.

### Tabela

```razor
<TacitTable Items="clients" Label="Klienci OAuth" RowKey="c => c.Id">
    <Header>
        <th scope="col">Nazwa</th>
        <th scope="col">Identyfikator</th>
        <th scope="col"><span class="t-visually-hidden">Akcje</span></th>
    </Header>
    <Row>
        <th scope="row">@context.Name</th>
        <td class="t-mono">@context.ClientId</td>
        <td><TacitButton Href="@($"clients/{context.Id}")" Variant="TacitButtonVariant.Ghost" Small>Edytuj<span class="t-visually-hidden"> @context.Name</span></TacitButton></td>
    </Row>
    <Empty>Nie masz jeszcze klientów. <a href="clients/new">Dodaj pierwszego</a>.</Empty>
</TacitTable>
```

`Label` nazywa region przewijania dla czytnika ekranu. `Caption` dodaje widoczny podpis. Bez elementów (także przy `Items="null"`) komponent pokazuje `.t-empty` zamiast pustej tabeli. Nagłówki kolumn to `<th scope="col">`, a komórka nazywająca wiersz to `<th scope="row">`. Linki „Edytuj” w wierszach dostają ukryte uzupełnienie, żeby na liście linków czytnika różniły się od siebie (WCAG 2.4.4).

### QuickGrid (sortowanie, stronicowanie)

Gdy tabela ma sortowanie, stronicowanie albo wirtualizację, użyj `QuickGrid` z pakietu `Microsoft.AspNetCore.Components.QuickGrid` z motywem `tacit`, a do stronicowania `TacitPaginator` z paczki `Tacit.Brand.QuickGrid` (net11.0; ciągnie za sobą `Tacit.Brand` i QuickGrid):

```xml
<PackageReference Include="Tacit.Brand.QuickGrid" Version="0.9.*" />
```

```razor
@* _Imports.razor *@
@using Microsoft.AspNetCore.Components.QuickGrid
@using Tacit.Brand.QuickGrid
```

 W .NET 11 nagłówki sortowania i paginator to linki z parametrami w adresie, więc działają w statycznym SSR, a adres strony można udostępnić. Tacit.Brand daje tylko style (`tacit-site.css`) i nie zależy od pakietu QuickGrid.

```razor
<div class="t-datagrid">
    <div class="t-table" role="region" aria-label="Dziennik zdarzeń" tabindex="0">
        <QuickGrid Items="events" Theme="tacit" Pagination="pagination">
            <PropertyColumn Property="e => e.At" Title="Czas" Format="yyyy-MM-dd HH:mm" Sortable="true" IsDefaultSortColumn="true" />
            <PropertyColumn Property="e => e.Actor" Title="Kto" Sortable="true" />
            <PropertyColumn Property="e => e.DurationMs" Title="Czas trwania [ms]" Align="Align.End" Sortable="true" />
        </QuickGrid>
    </div>
    <TacitPaginator State="pagination" />
</div>
```

- `Theme="tacit"` wyłącza domyślny motyw QuickGrid. Style izolowane pakietu (bez `@layer`) nadpisuje sekcja „QuickGrid” w `tacit-site.css`, więc kolejność `<link>` w `App.razor` nie ma znaczenia.
- Paginator stoi poza ramką `.t-table`, żeby nie przewijał się razem z szeroką tabelą.
- Wiersz z `OnRowClick` nie dostaje fokusu. Tę samą akcję daj też jako link lub przycisk w komórce (WCAG 2.1.1).
- Gdy nie ma czego sortować ani stronicować, wybierz `TacitTable`: QuickGrid nie renderuje `<th scope="row">` ani stanu pustego.
- `TacitPaginator` jest w paczce `Tacit.Brand.QuickGrid` ([README](../Tacit.Brand.QuickGrid/README.md)). Używaj go zamiast `<Paginator />` z QuickGrid, który ma teksty wpisane po angielsku („Page 2 of 5”, „Go to next page”). Teksty `TacitPaginator` są domyślnie po polsku i każdy można podać z `IStringLocalizer`. Style działają z oboma, bo znacznik jest ten sam.

### Przycisk, komunikat, okruszki

```razor
<TacitButton Variant="TacitButtonVariant.Danger" @onclick="Delete">Usuń klienta</TacitButton>
<TacitButton Href="clients/new" Variant="TacitButtonVariant.Primary">Nowy klient</TacitButton>

<TacitCallout Tone="TacitTone.Success" Live="TacitLive.Polite">@status</TacitCallout>

<TacitBreadcrumbs Items="@([new("Backoffice", "backoffice"), new("Klienci OAuth")])" />
```

- `TacitButton` z `Href` renderuje `<a>` (nawigacja), a bez niego `<button type="button">` (akcja). `Busy` ustawia `aria-busy` i pokazuje kółko ładowania, ale nie blokuje kliknięć, więc w obsłudze zdarzenia zignoruj drugie kliknięcie. Przycisk z samą ikoną dostaje `aria-label`.
- `TacitCallout` bez `Title` pokazuje tytuł tonu („Informacja”, „Gotowe”, „Ostrzeżenie”, „Błąd”), bo rodzaju komunikatu nie wolno oddawać samym kolorem. `Live="Polite"` daje `role="status"`, a `Live="Assertive"` daje `role="alert"`. Region na żywo musi istnieć przed zmianą treści, więc renderuj komponent stale i zmieniaj tylko treść. Gdy komunikat ma się pojawiać i znikać, owiń go w stale renderowany `<div role="status">` i wstawiaj w nim `<TacitCallout>` warunkowo (tak robi sample).
- W `TacitBreadcrumbs` ostatnia pozycja to bieżąca strona: bez linku, z `aria-current="page"`.
- `TacitBadge` to krótka etykieta stanu przy nazwie (`<TacitBadge Tone="TacitBadgeTone.Accent">Nowość</TacitBadge>`), nie zdanie: zdanie z wyjaśnieniem to `TacitCallout`. Znaczenie niesie tekst, kolor tylko je wzmacnia. `Danger` ma obramowanie zamiast tła.
- `TacitTags` (`Items`, opcjonalnie `Label` dla czytnika ekranu) nie renderuje nic bez pozycji. Tagi nie są klikalne; filtr to `.t-chip` z `aria-pressed`.

### Wyszukiwanie

```razor
@* Filtr na stronie interaktywnej: wartość zmienia się przy każdym znaku *@
<TacitSearch Label="Szukaj po nazwie lub identyfikatorze" Placeholder="Szukaj klienta" @bind-Value="query" />
<p class="t-visually-hidden" role="status">@ResultText</p>

@* Statyczny SSR: formularz GET, wartość wraca w adresie (?q=…) *@
<form method="get" role="search">
    <TacitSearch Label="Szukaj w katalogu" Name="q" Value="@Q" />
</form>
```

- `Label` jest nazwą pola dla czytnika ekranu i domyślną podpowiedzią. Placeholder nie zastępuje etykiety, bo znika po wpisaniu.
- Liczbę wyników ogłaszaj w regionie `role="status"`, który istnieje stale, i powiedz w `Empty` tabeli, że nic nie pasuje do frazy.

### Panel boczny

```razor
<div class="t-split">
    <article>…</article>
    <aside class="t-stack" aria-label="Szczegóły produktu">
        <TacitPanel Title="Szczegóły">
            <dl class="t-facts"><dt>Wersja</dt><dd>1.0.2</dd><dt>Licencja</dt><dd>MIT</dd></dl>
        </TacitPanel>
    </aside>
</div>
```

- `HeadingLevel` (2–6, domyślnie 3) ustaw o jeden niżej niż nagłówek sekcji. Bez `Title` panel nie ma nagłówka.

### Strona błędu

```razor
@* Pages/NotFound.razor *@
@page "/not-found"
<PageTitle>Nie znaleziono strony · Tacit</PageTitle>
<TacitErrorPage>
    <TacitButton Href="" Variant="TacitButtonVariant.Primary">Strona główna</TacitButton>
</TacitErrorPage>
```

- Domyślne teksty są dla 404 („Błąd 404”, „Tej strony nie ma”). Dla innych błędów podaj `Eyebrow`, `Title` i `Text`; `Text="@null"` pomija akapit.
- Nagłówek to `<h1>`, więc `FocusOnNavigate` przenosi na niego fokus i czytnik ekranu ogłasza błąd.
- W Routerze `NotFoundPage="typeof(Pages.NotFound)"`, a w `Program.cs` `app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true)`, żeby nieznany adres w statycznym SSR dał kod 404 z tą treścią (sample tak robi). Strona błędu zwykle używa układu bez menu obszaru (`@layout MainLayout`).

### Karty

```razor
<div class="t-grid">
    <TacitCard Title="Tacit.Results" Href="products/results" Kicker="Biblioteka" HeadingLevel="2"
               Description="Obsługa błędów bez wyjątków: Result<T> z czytelnym modelem błędów."
               Tags="@(["Result pattern", "Async pipeline"])" Footer="@(["v1.0.2", "net10.0, net11.0", "MIT"])">
        <Badge><TacitBadge Tone="TacitBadgeTone.Accent">Nowość</TacitBadge></Badge>
    </TacitCard>
</div>
```

- Z `Href` cała karta jest klikalna, a w drzewie dostępności jest jeden link: tytuł. Nie owijaj karty w `<a>`, bo czytnik przeczyta wtedy całą jej treść jako nazwę linku.
- `HeadingLevel` (2–6, domyślnie 3) to poziom o jeden niższy niż nagłówek nad siatką kart.
- `Footer` przyjmuje same teksty (wersja, platforma, licencja). Link albo przycisk w stopce czy w `ChildContent` leżałby pod nakładką linku tytułu i nie dałoby się go kliknąć.
- Karty w rzędzie mają równą wysokość, a stopka przylega do dołu, więc stopki są wyrównane.

### Filtry

```razor
@* Filtr w adresie (?rodzaj=publiczny): działa w statycznym SSR, link da się wysłać, działa „Wstecz” *@
<TacitChips Label="Rodzaj klienta" Items="chips" QueryParameter="rodzaj" Selected="@Rodzaj" />
<p class="t-visually-hidden" role="status">Znaleziono @visible.Count klientów</p>

@code {
    [SupplyParameterFromQuery] public string? Rodzaj { get; set; }

    private TacitChip[] chips =>
    [
        new("Wszystkie", null, all.Count),
        new("Poufne", "poufny", all.Count(c => c.Kind == ClientKind.Confidential)),
        new("Publiczne", "publiczny", all.Count(c => c.Kind == ClientKind.Public)),
    ];
}
```

- Jedna grupa to jedno pytanie z kilkoma odpowiedziami. Wybór jest pojedynczy, a pierwsza pozycja to „Wszystko” z `Value = null`. Kilka warunków naraz to kilka grup, każda z własnym `Label`.
- Z `QueryParameter` filtry są linkami z `aria-current="true"` na wybranym. Adres to bieżący adres z podmienionym parametrem, pozostałe parametry zostają, a „Wszystko” usuwa parametr. Gdy lista jest stronicowana, numer strony zostaje: zresetuj go na stronie, jeśli wybrany filtr ma mniej stron.
- Bez `QueryParameter` filtry są przyciskami z `aria-pressed` i `@bind-Selected`. Działa to tylko w trybie interaktywnym; w statycznym SSR kliknięcie nic nie zrobi.
- Pozycja z własnym `Href` jest linkiem w obu trybach.
- `Count` podaj przy wszystkich filtrach w grupie albo przy żadnym. Liczbę wyników po zmianie ogłoś w stale renderowanym regionie `role="status"` nad listą, bo zmiany listy czytnik ekranu nie zauważy (sample: strona klientów).

### Blok kodu

```razor
<TacitCode Language="HTTP" Label="Przykład żądania" Code="@request" />
```

- Pasek nad kodem ma nazwę języka i przycisk „Kopiuj”. Kopiowanie obsługuje `tacit-copy.js`: bez niego przycisk jest ukryty, a pasek bez `Language` znika.
- Kod podaj w `Code` jako tekst. Treść między znacznikami wciągnęłaby wcięcia Razora do `<pre>`.
- Po kliknięciu przycisk pokazuje „Skopiowano”, a czytnik ekranu słyszy ten sam komunikat. Gdy schowek jest niedostępny (strona po http), skrypt zaznacza kod i mówi „Zaznaczono kod, skopiuj go skrótem Ctrl+C”. W aplikacji wielojęzycznej przekaż `CopyLabel`, `CopiedLabel`, `SelectedLabel` i `Label` z `IStringLocalizer`.
- Jednowierszowe polecenie (`dotnet add package …`) to `<TacitCommand Command="dotnet add package Tacit.Results" />` z tym samym przyciskiem i tekstami (`Label`, `CopyLabel`, `CopiedLabel`, `SelectedLabel`). Długie polecenie przewija się w bok, więc kod jest osiągalny klawiaturą (`tabindex="0"`, region z nazwą).

### Menu obszaru

```razor
@* BackofficeLayout.razor: układ obszaru, który host podaje w AddModuleBlazor(...) *@
@inherits LayoutComponentBase
@layout MainLayout  @* nagłówek, <main class="t-wrap t-main"> i stopka serwisu *@

<div class="t-area">
    <TacitNav class="t-area__nav" Label="Backoffice" Items="items" />
    <div class="t-stack">@Body</div>
</div>

@code {
    private readonly TacitNavItem[] items =
    [
        new("Pulpit", "backoffice", Match: NavLinkMatch.All),
        new("Klienci OAuth", "backoffice/clients", Group: "Tożsamość"),
        new("Klucze", "backoffice/keys", Group: "Kryptografia"),
    ];
}
```

`.t-area` układa menu obok treści od 1024 px (64em), a na węższym ekranie nad treścią. Pozycje bez grupy są na górze, a grupy idą w kolejności pierwszego wystąpienia. Bieżącą stronę oznacza `NavLink` (`aria-current="page"`). `Label` musi różnić się od etykiety nawigacji głównej w nagłówku.

Pozycje menu modułów daje `<ModuleNavigation>` z Tacit.Modulus.Blazor (ADR-C-0031 pkt 5): wybiera pozycje obszaru, które użytkownik może zobaczyć, i układa je według kolejności. Bez treści renderuje własny, prostszy znacznik (`<nav><ul>`, grupa jako `<span>` z zagnieżdżoną listą), bez klas `.t-sidenav`. Żeby menu modułów wyglądało jak menu pisane ręcznie, przekaż widoczne pozycje do `<TacitNav>`:

```razor
<ModuleNavigation Area="backoffice" Context="groups">
    <TacitNav class="t-area__nav" Label="Backoffice"
              Items="groups.SelectMany(g => g.Items).Select(i => new TacitNavItem(i.Title, i.Href, i.Group, i.Match))" />
</ModuleNavigation>
```

`TacitNavItem` ma pola pozycji z `ModuleNavigationBuilder` bez obszaru, kolejności i polityki autoryzacji, bo te rozstrzyga `ModuleNavigation`. `TacitNav` stawia pozycje bez grupy na górze, a `ModuleNavigation` umieszcza grupę według jej najniższej pozycji, więc kolejność może się różnić, gdy pozycja bez grupy ma większe `Order` niż pozycje grup. Gdy nic nie jest widoczne, `TacitNav` nie renderuje niczego. Znacznik:

```html
<nav class="t-sidenav" aria-label="Backoffice">
  <details class="t-sidenav__details">
    <summary class="t-sidenav__summary">Menu</summary>
    <div class="t-sidenav__body">
      <ul><li><a href="backoffice" aria-current="page">Pulpit</a></li></ul>
      <div>
        <p class="t-sidenav__title" id="t-sidenav-g1">Tożsamość</p>
        <ul aria-labelledby="t-sidenav-g1"><li><a href="backoffice/clients">Klienci OAuth</a></li></ul>
      </div>
    </div>
  </details>
</nav>
```

Poniżej 64em lista jest zwinięta pod przyciskiem `SummaryLabel` (domyślnie „Menu”; przekaż tłumaczenie), żeby długie menu nie spychało treści strony na telefonie. Przycisk ma inny tekst niż `Label`, bo nazwę obszaru czytnik ekranu ogłasza już z landmarku. Po przejściu na inną stronę menu się zwija, także w trybie interaktywnym. Od 64em przycisku nie ma, a lista stoi obok treści rozwinięta (CSS `::details-content`). Przeglądarka bez `::details-content` pokazuje przycisk także na desktopie, więc menu nadal da się otworzyć. Działa bez JS, także w statycznym SSR.

### Zakup

```razor
<TacitSteps Items="@(["Koszyk", "Logowanie", "Płatność", "Gotowe"])" Current="1" />

<div class="t-split">
    <div class="t-stack">
        <TacitFieldset Legend="Wersja">
            <div class="t-choices">
                <TacitChoice Name="edition" Value="client" Title="Klient" Price="690 zł" Period="netto" @bind-Selected="edition" />
                <TacitChoice Name="edition" Value="server" Title="Serwer" Price="1 290 zł" Period="netto" @bind-Selected="edition" />
            </div>
        </TacitFieldset>
        <TacitChoice Type="TacitChoiceType.Check" Name="openapi" Title="Generowanie OpenAPI" Price="390 zł" Period="netto"
                     DisabledReason="@(edition == "client" ? "Wymaga wersji Serwer." : null)" @bind-Checked="openApi" />

        <h2>Pozycje</h2>
        <ul class="t-cart">
            <TacitCartLine Name="Tacit.Nuntius – Serwer" Description="Licencja wieczysta · 1 stanowisko" OnRemove="Remove">
                <TacitPrice Amount="1 290 zł" Period="netto, jednorazowo" Gross="1 586,70 zł brutto (VAT 23%)" Small />
            </TacitCartLine>
        </ul>
    </div>
    <aside aria-label="Podsumowanie zamówienia">
        <TacitOrderSummary Lines="@([new("Wartość netto", "1 290 zł"), new("VAT 23%", "296,70 zł")])" Total="1 586,70 zł">
            <TacitButton Href="checkout" Variant="TacitButtonVariant.Primary" Block>Przejdź do płatności</TacitButton>
        </TacitOrderSummary>
    </aside>
</div>
```

- **Kwoty to gotowe teksty.** Komponenty niczego nie liczą i nie zaokrąglają: aplikacja formatuje kwotę w kulturze strony.
- **Grupa opcji to `<TacitFieldset Legend>`**, dla `TacitRadio` i dla `TacitChoice`. Wszystkie opcje grupy mają to samo `Name`. `.t-choices--columns` układa kafelki obok siebie, gdy jest miejsce.
- **`TacitChoice` wyłącza się tylko przez `DisabledReason`**, bo sam wyszarzony kafelek nie mówi, co zrobić, żeby był dostępny. Wyłączona kontrolka nie trafia do formularza, ale `Checked` zostaje: odznacz dodatek razem ze zmianą wersji. Nie wstawiaj do kafelka linków, bo leżałyby pod klikalną nakładką.
- **`TacitCartLine`** to `<li>`, więc stoi w `<ul class="t-cart">`. W trybie interaktywnym podaj `OnRemove`, a w statycznym SSR `RemoveName` i `RemoveValue` w `<form method="post">`. Bez nich przycisku nie ma. Dodatek ma `Level="TacitCartLineLevel.AddOn"`. Usunięcie wersji razem z dodatkami to zadanie strony.
- **`TacitOrderSummary`** ogłasza nową kwotę do zapłaty (`aria-live`), więc renderuj go stale i zmieniaj parametry.
- **`TacitSteps`** ma `Current` liczony od 1; kroki nie są linkami.
- **`TacitCartLink`** stoi w slocie `Account` przed kontem. Nazwa linku to „Koszyk, 3 pozycje”, a pusty koszyk to „Koszyk”. Liczba mnoga zależy od języka, więc w aplikacji wielojęzycznej podaj `CountText` (i `Text`).
- Wzór: strony `/product` (interaktywna) i `/cart` (statyczny SSR) w `samples/Tacit.Brand.Sample`.

## Hex tylko w tokenach

Paczka dokłada do builda odbiorcy (także przechodnio, przez paczkę modułu UI) sprawdzenie zasady z ADR-C-0026: kolor wpisany jako hex jest tylko w `tacit-tokens.css`. Hex w wartości deklaracji w `*.razor.css` albo `*.cshtml.css` daje ostrzeżenie **TBRAND001** z plikiem i linią. Komentarze, napisy w cudzysłowie, selektory `#id` i całe `url(…)` są pomijane.

```xml
<!-- błąd zamiast ostrzeżenia, np. w Directory.Build.props biblioteki z UI -->
<WarningsAsErrors>$(WarningsAsErrors);TBRAND001</WarningsAsErrors>

<!-- wyłączenie -->
<TacitBrandHexCheck>false</TacitBrandHexCheck>
```
