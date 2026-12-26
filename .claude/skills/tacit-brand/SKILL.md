---
name: tacit-brand
description: How to build and review Blazor layouts, module pages and forms with Tacit.Brand — loading the brand assets in App.razor, the --tacit-* tokens and .t-* classes, the area layout (.t-area) with TacitNav fed by Tacit.Modulus.Blazor ModuleNavigation, the components TacitTable, TacitField, TacitValidationSummary, TacitButton, TacitCallout, TacitBreadcrumbs and TacitEmpty, TacitFieldset for option groups, TacitPassword with the show-password toggle, the purchase components (TacitRadio, TacitChoice, TacitPrice, TacitCartLine, TacitOrderSummary, TacitSteps, TacitCartLink), QuickGrid with Theme="tacit" and the translatable TacitPaginator from Tacit.Brand.QuickGrid, field labels from [Display], the hex-only-in-tokens rule and the TBRAND001 warning, and the WCAG 2.2 AA duties of the markup. Use it when a page needs a table or a sortable/paged QuickGrid, form field, validation summary, button, notice, breadcrumbs, empty state, area menu, cart, price or checkout, when styling a component, when building the header (theme, language, account link), when Bootstrap or a hard-coded colour appears, and when someone asks why TBRAND001 fires, why the module menu looks different, or why the skip link jumps to the home page.
---
# Using Tacit.Brand

This skill covers **consuming** `Tacit.Brand`: hosts and libraries that render Tacit pages in Blazor.
- Component usage and parameters: [`src/Tacit.Brand/README.md`](../../../src/Tacit.Brand/README.md). The XML doc comments and the `.razor` files take precedence over this skill.
- Every `.t-*` class, the tokens, theming and distribution: [`web/README.md`](../../../web/README.md).
- Accessibility duties and how to test them: [`web/DOSTEPNOSC.md`](../../../web/DOSTEPNOSC.md).
- A full `App.razor`, `MainLayout.razor` and area layout: [`src/Tacit.Brand/App.razor.example`](../../../src/Tacit.Brand/App.razor.example). A running app with every component: `samples/Tacit.Brand.Sample`.
- Decisions: ADR-C-0026 (shared brand tokens, hex only in tokens) and ADR-C-0031 point 9 (module pages from several libraries look like one app) in `TacitSoft/adr`.

## Mental model

- **One source of values.** Colours, fonts, spacing, radii and sizes are CSS custom properties `--tacit-*` in `tacit-tokens.css`. Everything else uses `var(--tacit-…)`. Colours are `light-dark(…)` pairs, so dark mode costs no extra code.
- **One stylesheet of components.** `tacit-site.css` holds the reset, layout and the `.t-*` classes, inside `@layer tacit.*`, so a component's scoped CSS wins without `!important`.
- **Components are markup only.** The Razor components render `.t-*` markup with the right `aria-*` wiring. They have no styles or scripts of their own and work in static SSR and Interactive Server. Unmatched attributes (`id`, `class`, `aria-*`, `@onclick`) go to the root element; `class` is appended to the `.t-*` classes.
- **The host loads the brand once.** A module library ships only its own scoped `*.razor.css`; it never links the brand stylesheets or a second design system.
- Default texts are Polish. In a multilingual app pass texts from `IStringLocalizer` (`Label`, `EmptyText`, `Title`, `ThemeSwitch` labels, `TacitNav.SummaryLabel`, the account link text).

## Setting up a host

```xml
<PackageReference Include="Tacit.Brand" Version="0.9.*" />
```

```razor
@* _Imports.razor *@
@using Tacit.Brand

@* App.razor, <head>: the brand assets in their order, then the app's own styles, then <HeadOutlet /> *@
<TacitHead />
```

- Remove Bootstrap and `app.css` styling from the Blazor template. Two design systems mean two sources of truth.
- `<TacitHead />` renders, in this order: `tacit-theme.js` blocking (without it the page flashes in the wrong theme), `tacit-copy.js` and `tacit-password.js` deferred, a preload of the four Latin fonts (`newsreader-latin`, `newsreader-latin-ext`, `public-sans-latin`, `public-sans-latin-ext`; without it every page load paints with the fallback font and swaps a moment later), the stylesheets fonts → tokens → site through `Assets[...]`, the theme colour and the icons. URLs start at the app root (with `PathBase`), not at `<base href>`, so it also works on pages with CSP `base-uri 'none'`. `CopyScript`, `PasswordScript`, `PreloadFonts` and `Icons` (all `true`) turn off parts the app supplies itself. Put the app's own styles after it and `<HeadOutlet />` last.
- Icons are under `_content/Tacit.Brand/icons/` (`TacitHead` links `favicon.ico`, `icon-rounded.svg` and `icon-rounded-180.png`). `MapStaticAssets` and `@Assets[...]` fingerprint and compress the files; no bundler is needed.
- `MainLayout` follows `App.razor.example`: `.t-page` with `<TacitSkipLink />` first, `<TacitHeader Links>` (brand, main nav, `ThemeSwitch`) holding `<TacitLanguageSwitch Items Current>` in `<ChildContent>` and the account in `<Account>`, then `<main id="main" tabindex="-1" class="t-wrap t-main">` and `<TacitFooter Links>`. Do not hand-write `.t-header` or `.t-footer` markup. For translated theme labels pass `ShowThemeSwitch="false"` and put your own `<ThemeSwitch …/>` last in the header content (after the language); `NavLabel` must differ from the area menu's `Label`.
- The header is sticky and one row from 64em; below that it wraps into two rows and scrolls away. From 36em the bar reads language, theme, account: the language is one "🌐 PL ▾" button with a list of native names, the theme is one round icon that cycles light → dark → system (`tacit-theme.js` names it "Motyw: Jasny"), the account opens a card. From 80em a decorative trace miniature appears before `.t-header__end`; it is CSS only, needs no markup and yields space first when the header is crowded.
- The account goes in the header's `<Account>` slot inside `<AuthorizeView>` (the package has no authorization dependency). Signed in: `<TacitAccountMenu Name Email AccountHref LogoutAction />` — the initials and name open a card with the e-mail, "Moje konto" and logout (a POST form with an antiforgery token; the app's endpoint validates it — never a logout link, never a separate logout button in the bar). Guest: `<TacitAccountLink Href Text="Zaloguj się" />`. An empty name (`Identity.Name` null with JWT/OIDC) falls back to `Label`/`FallbackText` ("Konto"); translate the texts in multilingual apps.
- Below 36em the header shows the brand, **a ☰ menu button and the account** (ADR-C-0047): language and theme sit in `<details class="t-header__menu">`; from 36em `::details-content` shows them in the bar, below that ☰ opens a panel with the same content stacked (Język, Motyw). The account stays outside the menu, so tapping the initials opens the account card. Rendered once, no JS; language and account share `name="t-header"` (one of them open at a time), the ☰ menu has no `name` because the language switch sits inside it (sharing one would close the menu together with the language list), Escape and an outside click close them via `tacit-theme.js`. Pass a translated `MenuLabel`. Do not build a phone menu, a `<select>` language picker or a separate mobile header yourself.
- The logo and `BrandHref` resolve from the app base, not `<base href>`, so `TacitHeader` also works on pages with CSP `base-uri 'none'` and under a path base; `Links` and child content hrefs are the app's.
- `<TacitSkipLink />` builds the `href` from the **current path plus `#main`**, because with `<base href="/">` a bare `#main` goes to the home page.
- `Routes.razor` has `<FocusOnNavigate RouteData="routeData" Selector="h1" />`, so a screen reader announces each page after enhanced navigation.
- Starlight and DocFX use the npm package `@tacitsoft/brand` with its adapters, not the NuGet package. Setup is in `web/README.md`.

## Which component for what

| Need | Use | Notes |
|---|---|---|
| A data table | `<TacitTable Items Label RowKey>` with `Header`, `Row`, `Empty` | `Label` names the scroll region. Column headers `<th scope="col">`, the naming cell `<th scope="row">`. Shows `.t-empty` when there are no items, also for `Items="null"`. |
| A data grid with sorting, paging or virtualization | `<QuickGrid Theme="tacit">` inside `<div class="t-datagrid">` → `<div class="t-table" role="region" aria-label tabindex="0">`, with `<TacitPaginator State>` (package `Tacit.Brand.QuickGrid`) after the `.t-table` div | .NET 11 QuickGrid sorts and pages in static SSR through URL links. Tacit.Brand styles it with CSS only and does not reference the QuickGrid package; `Tacit.Brand.QuickGrid` (net11.0) adds `TacitPaginator`. Use `TacitTable` when there is nothing to sort or page: QuickGrid cannot render `<th scope="row">` or an empty state. |
| A form field | `<TacitField For Hint Required Context="field">` around any input with `@attributes="field.Attributes"` | Gives the control `id`, `aria-describedby`, `aria-required`, `aria-invalid`. The label comes from `[Display(Name)]` (also with `ResourceType`), then `[DisplayName]` on the model property, the same order as .NET 11's `DisplayName` component; `Label` overrides it. `Context="field"` because `EditForm` takes `context`. Without `EditForm`: `Id` instead of `For`, error in `Error`, and `Label` is required. |
| The error list above a form | `<TacitValidationSummary />` instead of `<ValidationSummary />` | Links field errors to controls; takes focus after a failed interactive submit. |
| An action | `<TacitButton @onclick Variant>` | Renders `<button type="button">`. `Type="submit"` in a form. At most one `Primary` per view. `Danger` for irreversible actions. |
| Navigation styled as a button | `<TacitButton Href>` | Renders `<a>`. |
| A notice | `<TacitCallout Tone Title>` | Without `Title` it shows the tone's title, because the kind of message must not be colour only. |
| A status that changes (saved, N results) | `<TacitCallout Live="TacitLive.Polite">` rendered **always**, changing only its content | `Polite` → `role="status"`, `Assertive` → `role="alert"` (only for errors that stop work). |
| Breadcrumbs | `<TacitBreadcrumbs Items>` with `TacitBreadcrumb(Text, Href)` | The last item is the current page: no link, `aria-current="page"`. |
| An area menu | `<TacitNav class="t-area__nav" Label Items>` with `TacitNavItem` | Groups in order of first appearance, ungrouped items on top. Renders nothing without items. Below 64em the lists collapse into a `<details>` whose summary shows `SummaryLabel` (default "Menu", pass a translation; not `Label`, which the landmark already announces); from 64em they are always expanded. The menu closes after navigation. |
| A code sample to copy | `<TacitCode Language Label Code>` | Bar with the language and a "Kopiuj" button handled by `tacit-copy.js` (hidden without it). Pass the code in `Code` as a string, not as child content (Razor indentation would leak into `<pre>`). One-line install commands use `<TacitCommand Command>` with the same button. |
| A password field | `<TacitPassword>` around `<InputText type="password" class="t-input" autocomplete="current-password" @attributes="field.Attributes" />` inside `TacitField` (static SSR: a plain `<input type="password" name=…>`) | Adds the "Pokaż hasło" toggle (`aria-pressed`, constant name, `ShowPasswordLabel` to translate) handled by `tacit-password.js`; hidden without JS, back to `password` on submit. Keep `autocomplete`. Replaces a "repeat password" field; never build a custom eye button. |
| A group of options (radios, tiles, several checkboxes answering one question) | `<TacitFieldset Legend Hint Error Required Small>` or `<TacitFieldset For>` inside `EditForm` | Renders `<fieldset>` + `<legend>` with the hint and the group error under the legend, linked by `aria-describedby`; `aria-invalid` on error, and `TacitValidationSummary` links to the group. `Small` sizes the legend like a field label (a group that is one field of a form); without it the legend is a small section heading. `Required` is only the asterisk (`<fieldset>` takes no `aria-required`). Never hand-write `<fieldset class="t-fieldset">`. |
| A checkbox in a form | `<TacitCheck For Hint Required Context="field">` around `<InputCheckbox @attributes="field.Attributes" />` | Same parameters and validation wiring as `TacitField`; the control sits inside the label, hint and error are indented under the text. A box that must be ticked: `Required` plus `[Range(typeof(bool), "true", "true")]` on the model. |
| A search or filter box | `<TacitSearch Label @bind-Value>` (interactive) or `<TacitSearch Label Name="q" Value>` in `<form method="get" role="search">` (static SSR) | `Label` is a visually hidden name, not just a placeholder. Announce the result count in an always-rendered `role="status"`. |
| A side-column block | `<TacitPanel Title HeadingLevel>` in `<aside class="t-stack">` inside `.t-split` | Title is a heading (2–6, default 3), one level below the section heading. |
| No data | `<TacitEmpty>` | Say what to do next, with a link. |
| Error page (404, 500) | `<TacitErrorPage Eyebrow Title Text>` with actions inside | Defaults are for 404. Wire it with `<Router NotFoundPage>` and `UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true)` so static SSR returns 404 with this page. Give it a `<PageTitle>`. |
| A status label next to a name ("Nowość", "publiczny", "wycofany") | `<TacitBadge Tone>` | Short label, not a sentence (a sentence is a `TacitCallout`). The text carries the meaning; `TacitBadgeTone.Danger` is outlined. |
| Tags (categories, technologies) | `<TacitTags Items Label>` | Not interactive; a clickable filter is `.t-chip` with `aria-pressed`. |
| Filters above a list | `<TacitChips Label Items QueryParameter Selected>` with `TacitChip(Text, Value, Count)` | Single choice, first item "Wszystko" with `Value: null`. With `QueryParameter` the chips are links that swap the query parameter (works in static SSR, read it with `[SupplyParameterFromQuery]`); without it they are `aria-pressed` buttons with `@bind-Selected`, interactive modes only. Announce the new result count in a `role="status"` region. |
| A card in a grid (product, module, service) | `<TacitCard Title Href Kicker Description Tags Footer HeadingLevel>` with an optional `<Badge>` inside `<div class="t-grid">` | The title is the only link and the whole card is clickable; never wrap the card in `<a>`. `HeadingLevel` (2–6, default 3) is one below the heading above the grid. No links or buttons in `Footer` or `ChildContent` when `Href` is set: the title's overlay covers them. |
| One option out of a few, without a price | `<TacitRadio Name Value Label Hint @bind-Selected>` | Always inside `<TacitFieldset Legend>`; the options share `Name`. |
| Choosing an edition or an add-on | `<TacitChoice Name Value Title Description Includes Price Period Saving @bind-Selected>` in `<div class="t-choices">`; add-on: `Type="TacitChoiceType.Check"` with `@bind-Checked` | Radio tiles go in a `<TacitFieldset>` too. Disable only through `DisabledReason`, and clear the add-on yourself when its edition changes. No links inside. |
| A price | `<TacitPrice Amount Period Gross Before Discount Small>` | Amounts are preformatted texts; the component calculates nothing. |
| A cart | `<TacitCartLine Name Description Level OnRemove>` in `<ul class="t-cart">`, with `<TacitPrice Small>` inside | Static SSR: `RemoveName`/`RemoveValue` in a `<form method="post">` instead of `OnRemove`. Removing an edition must also remove its add-ons (the page does it). |
| The amount to pay | `<TacitOrderSummary Lines Total Note>` with the one primary button inside, in the `<aside>` of `.t-split` | `Total` is a live region: render it always and change the parameters. |
| Checkout progress | `<TacitSteps Items Current>` | `Current` is 1-based. Steps are not links. |
| The cart in the header | `<TacitCartLink Href Count>` in `<Account>`, before the account | Pass `Text` and `CountText` in a multilingual app (plural forms). |
| Anything else (facts, links, badges) | Plain markup with the `.t-*` classes from `web/README.md` | Do not invent a parallel class or component. |

## A sortable, paged grid (QuickGrid)

The host references `Tacit.Brand.QuickGrid` (net11.0), which brings `Tacit.Brand` and `Microsoft.AspNetCore.Components.QuickGrid` 11.x (sorting and paging in static SSR). The grid's styles come from `tacit-site.css` in Tacit.Brand; the package adds `TacitPaginator`.

```xml
<PackageReference Include="Tacit.Brand.QuickGrid" Version="0.9.*" />
```

```razor
@* _Imports.razor *@
@using Microsoft.AspNetCore.Components.QuickGrid
@using Tacit.Brand.QuickGrid
```

```razor
<div class="t-datagrid">
    <div class="t-table" role="region" aria-label="Dziennik zdarzeń" tabindex="0">
        <QuickGrid Items="events" Theme="tacit" Pagination="pagination">
            <PropertyColumn Property="e => e.At" Title="Czas" Format="yyyy-MM-dd HH:mm" Sortable="true" IsDefaultSortColumn="true" />
            <PropertyColumn Property="e => e.Actor" Title="Kto" Sortable="true" />
            <PropertyColumn Property="e => e.DurationMs" Title="Czas trwania [ms]" Align="Align.End" Sortable="true" />
            <TemplateColumn Title="Akcje">
                <TacitButton Href="@($"events/{context.Id}")" Variant="TacitButtonVariant.Ghost" Small>Szczegóły<span class="t-visually-hidden"> @context.At</span></TacitButton>
            </TemplateColumn>
        </QuickGrid>
    </div>
    <TacitPaginator State="pagination" />
</div>

@code {
    private readonly PaginationState pagination = new() { ItemsPerPage = 20 };
}
```

- `TacitPaginator` replaces QuickGrid's `<Paginator />`, whose texts ("Page 2 of 5", "Go to next page") are hard-coded English (WCAG 3.1.2 on a non-English page). Its texts default to Polish; in a multilingual app pass `Label`, `FirstPageLabel`, `PreviousPageLabel`, `NextPageLabel`, `LastPageLabel` from `IStringLocalizer`, and `Summary` (`Func<int, string>`) and `PageText` (`Func<int, int, string>`) as functions, because plural forms depend on the language.
- When the grid has `QueryParameterNameOptions`, pass the same object to `TacitPaginator`: QuickGrid keeps the page parameter name internal, and a mismatch makes the links change a parameter the grid does not read.
- The paginator goes after the `.t-table` div, not inside it, so it does not scroll sideways with a wide grid.
- `Class` on a column lands on both `<th>` and `<td>`; `t-mono` there turns the header monospace too.
- No items means an empty `<tbody>`, not `.t-empty`: render `<TacitEmpty>` instead of the grid when the source is known to be empty.

## Area layout and the module menu

A host's area layout (the one passed to `AddModuleBlazor(...)` in Tacit.Modulus.Blazor) puts the menu next to the content:

```razor
@inherits LayoutComponentBase
@layout MainLayout

<div class="t-area">
    <ModuleNavigation Area="backoffice" Context="groups">
        <TacitNav class="t-area__nav" Label="Backoffice"
                  Items="groups.SelectMany(g => g.Items).Select(i => new TacitNavItem(i.Title, i.Href, i.Group, i.Match))" />
    </ModuleNavigation>
    <div class="t-stack">@Body</div>
</div>
```

- `<ModuleNavigation>` **without child content** renders its own plain `<nav><ul>` markup without `.t-sidenav`, so module menus look different from the rest of the app. Always pass the visible items to `<TacitNav>` as above.
- `ModuleNavigation` decides visibility, authorization and order; `TacitNavItem` deliberately has no area, order or policy.
- Ordering can differ from `ModuleNavigation`'s own when an ungrouped item has a higher `Order` than grouped ones, because `TacitNav` puts ungrouped items on top.
- `.t-area` is two columns (15rem menu + content) from 64em (1024 px) **only when a `.t-area__nav` child is present**; otherwise the content takes the full width. Below 64em the menu sits above the content.
- `Label` must differ from the header navigation's label. Two area menus on one page need different `IdPrefix` values.
- Hand-written menus use the same `<TacitNav>` with a `TacitNavItem[]`. The area's home page uses `Match: NavLinkMatch.All`.
- Do not write `<nav class="t-sidenav">` markup by hand. Since 0.5 the lists sit in `<details class="t-sidenav__details">` > `<summary class="t-sidenav__summary">` + `<div class="t-sidenav__body">`; older hand-written markup loses its spacing and does not collapse.

## Styling rules

- Colours, fonts and spacing come from `var(--tacit-*)`. **A hex colour is written only in `tacit-tokens.css`**, never in a component's `*.razor.css` or `*.cshtml.css`.
- Use **semantic** tokens (`--tacit-color-fg`, `--tacit-color-fg-muted`, `--tacit-color-primary`, `--tacit-color-surface`, `--tacit-color-line`, `--tacit-color-danger`, `--tacit-color-accent-text`…), not palette steps (`--tacit-navy-600`). Palette steps do not switch with the theme.
- The brand orange is decoration only in the light theme (2:1 on white). For accent-coloured text use `--tacit-color-accent-text`.
- Need a colour that has no token? It belongs in `tacit-tokens.css` in the `brand` repo, checked with `node web/tools/check-contrast.mjs` — not a local hex or `rgb(...)` in a component.
- Override a `.t-*` class from scoped CSS or an unlayered rule; no `!important` is needed because the brand styles are layered.

### TBRAND001

The package adds a build step (also transitively, through a module UI package) that warns **TBRAND001** for every hex colour in a declaration value in `*.razor.css` / `*.cshtml.css`, with file and line. Comments, quoted strings, `url(...)` and `#id` selectors are ignored.

- Fix it by replacing the hex with a token. Do not silence it by writing `rgb()`, `hsl()` or a named colour instead — that breaks the same rule.
- A library with UI should make it an error: `<WarningsAsErrors>$(WarningsAsErrors);TBRAND001</WarningsAsErrors>` in `Directory.Build.props`.
- `<TacitBrandHexCheck>false</TacitBrandHexCheck>` turns it off; only for projects that are not Tacit UI (for example a third-party theme you vendor).

## Implementing a Figma design

The Figma library "Tacit.Brand – Design System" has Code Connect mappings with the label `Blazor` (ADR-C-0048). For a mapped component, Dev Mode and the Figma MCP server return Razor instead of React + Tailwind: `get_design_context` wraps it in `<CodeConnectSnippet data-snippet-language="Blazor">`, for example `<TacitButton Variant="TacitButtonVariant.Primary">Zaloguj się</TacitButton>`. Use that snippet as it is and drop the wrapper. For a component without a mapping, follow the component description in Figma, which names the `.razor` file and the `.t-*` class. For a documentation page (Starlight) the Razor snippet is the wrong code: the Figma plan allows one Code Connect framework, so the `Starlight` mappings are not published. Take the Markdown/MDX equivalent of TacitCallout, TacitCard, TacitBadge, TacitCode, TacitCommand, TacitDocsTabs, TacitHero and Icon/Library/* from the table "Code Connect `Starlight`" in `docs/figma.md` or from the template in `figma/starlight/` in the `brand` repo, for example TacitCallout Tone=Warning = `:::caution`. `docs/figma.md` in the `brand` repo lists which components are mapped.

When you add or change a component in the `brand` repo, add or update its template `figma/<Component>.figma.ts` in the same PR. Map every Figma property to a component parameter, and map purely visual states such as Hover and Focus to nothing. Check the output with `npx @figma/code-connect connect preview figma/<Component>.figma.ts --all`. The release workflow publishes the templates when a version is tagged.

## Common mistakes

1. **Rendering `<ModuleNavigation />` with no content** in a Tacit area layout. The menu loses `.t-sidenav` styling and grouping. Wrap `<TacitNav>` as shown above.
2. **Hard-coded colours** in scoped CSS, including `rgb()`, `hsl()` and named colours used to get around TBRAND001. Use a semantic token.
3. **Palette tokens** (`--tacit-navy-600`) in components. They do not follow the dark theme. Use semantic tokens.
4. **Loading the brand stylesheets, Bootstrap or another CSS framework from a module library.** The host loads the brand once; a module ships only scoped CSS.
5. **`<label>`/`<input>`/`<span class="validation-message">` written by hand** next to `EditForm` instead of `<TacitField>`. The hint and error are then not connected through `aria-describedby`, and `aria-invalid` is missing.
6. **Forgetting `@attributes="field.Attributes"`** on the control inside `<TacitField>`. The label's `for` then points at nothing.
7. **Adding the `required` attribute** to a control. It turns on browser validation next to `EditForm`. `Required` on `TacitField` gives the asterisk and `aria-required`; the rule comes from `[Required]` on the model.
8. **Two forms with the same model on one page** without `Id` on `TacitField`. The generated ids (`clientmodel-name`) collide.
9. **Using `<ValidationSummary />`.** It has no links to fields and does not take focus. Use `<TacitValidationSummary />`.
10. **Rendering a live `TacitCallout` conditionally** (`@if (saved) { <TacitCallout Live=…> }`). A live region must exist before its content changes, or screen readers say nothing. Render it always, or wrap it in an always-rendered `<div role="status">`.
11. **`<div @onclick>` or `<a @onclick>` for an action.** Use `<TacitButton>` (a `<button>`). Use `Href` only for navigation.
12. **Relying on `Busy` to stop double submits.** It sets `aria-busy` and a spinner but does not block clicks; ignore the second click in the handler.
13. **Repeated "Edit" links in table rows** without a hidden suffix. Add `<span class="t-visually-hidden"> @item.Name</span>` so links differ in a screen reader's link list (WCAG 2.4.4).
14. **A table with `<td>` headers or without `Label`.** Use `<th scope="col">` and `<th scope="row">`, and give `TacitTable` a `Label`.
15. **A bare `href="#main"` skip link** or `#id` links in an app with `<base href="/">`. They navigate to the home page. Use `<TacitSkipLink />`, and prefix the current path in other `#id` links, as `TacitValidationSummary` does for its field links.
16. **Icon-only buttons without `aria-label`**, and decorative images or logos next to their name without `alt=""`.
17. **Writing a new table, field or button component in a module library.** ADR-C-0031 point 9 wants module pages to look like one app; extend Tacit.Brand instead.
18. **QuickGrid without `Theme="tacit"` or outside `.t-datagrid` > `.t-table`.** The default theme brings its own fonts, black SVG icons and a grey paginator, and a wide grid pushes the page sideways. Styling QuickGrid in a module's scoped CSS has the same effect as rule 17.
19. **QuickGrid's `<Paginator />` on a page.** Its texts are English and cannot be changed. Use `<TacitPaginator>` from `Tacit.Brand.QuickGrid`.
20. **`OnRowClick` as the only way to open a row.** QuickGrid's clickable rows (`tr.row-clickable`) get no focus and no role, so keyboard and screen-reader users cannot reach the action (WCAG 2.1.1). Keep a link or `<TacitButton>` in a cell; the row click only shortens it.
21. **.NET 11's `<Label For>` with `Input*` instead of `<TacitField>`.** It connects the label only: no hint or error through `aria-describedby`, no `aria-invalid`, no link from `TacitValidationSummary`. Same problem as rule 5.
22. **The field name written both in `[Display]` and in `Label`.** Keep it in `[Display(Name)]` on the model and leave `Label` out, so the field label, the validation message and other views say the same thing.
23. **A hand-written account link whose label is only `@context.User.Identity?.Name`.** With JWT/OIDC schemes that do not map the Name claim the link has no accessible name, and below 36em no visible text either. Use `<TacitAccountLink>`, which falls back to "Konto".
24. **`TacitNav` with `SummaryLabel` equal to `Label`** (or left Polish in an English app). The screen reader then announces the area name twice; the summary says what the button does ("Menu").

## Accessibility duties left to the page

The components cover labels, descriptions, live regions, landmarks and `aria-current`. The page author still owns:
- one `<h1>` per page and no skipped heading levels,
- a unique `<PageTitle>` in the form "Page name · Tacit",
- `lang` on the page and on fragments in another language,
- descriptive link texts,
- a different `aria-label` on every `<nav>`,
- `aria-pressed` on toggle buttons and filters.

Check new pages by keyboard only, at 200% zoom and 320 px width, with axe (zero serious/critical findings), and with a screen reader — steps in `web/DOSTEPNOSC.md`.

## Scope

Out of scope of the package: WebAssembly/Auto render modes are not tested; there are no icon, modal, tab, toast or date-picker components — build those from `.t-*` classes or propose them for Tacit.Brand. Removing or renaming a token, a `.t-*` class, a component or a parameter is a major version of the packages.

## Review checklist

- [ ] `App.razor` has `<TacitHead />` in `<head>` before the app's own styles, not a hand-written list of Tacit.Brand scripts, preloads and styles; no Bootstrap or second design system.
- [ ] Module libraries ship only scoped `*.razor.css` and link no global stylesheet.
- [ ] No hex, `rgb()`, `hsl()` or named colour in scoped CSS; only semantic `var(--tacit-color-…)` tokens. TBRAND001 is an error in libraries with UI.
- [ ] The header has the theme switch, a language switch with `lang`/`hreflang` and an account link whose label is never empty.
- [ ] Area layouts use `.t-area` with `<TacitNav class="t-area__nav">` (no hand-written `.t-sidenav` markup); module menus pass `<ModuleNavigation Context="groups">` items to `<TacitNav>`; `SummaryLabel` is translated in non-Polish apps.
- [ ] Forms use `<TacitField>` with `field.Attributes` on the control and `<TacitValidationSummary />`; no `required` attribute; `Id` given when a model appears twice.
- [ ] Tables use `<TacitTable>` with `Label`, `RowKey`, `<th scope>` cells and an `Empty` text that says what to do next.
- [ ] QuickGrid has `Theme="tacit"`, sits in `.t-datagrid` > `.t-table` with `aria-label`, pages with `<TacitPaginator>` (same `QueryParameterNameOptions` as the grid), and every `OnRowClick` action is also a link or button in a cell.
- [ ] Actions are `<TacitButton>` (`<button>`), navigation is `Href` (`<a>`); at most one `Primary` per view; handlers guard against double clicks.
- [ ] Changing statuses are always-rendered live regions; `Assertive` only for blocking errors.
- [ ] The skip link and in-page links include the current path; `FocusOnNavigate` targets `h1`.
- [ ] Each page has one `<h1>`, a unique `<PageTitle>`, distinct `<nav>` labels, and passes the keyboard, zoom and axe checks in `web/DOSTEPNOSC.md`.
