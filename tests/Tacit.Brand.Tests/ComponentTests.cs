using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
using System.Linq.Expressions;
using Bunit;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Components.Routing;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Tacit.Brand.Tests;

public sealed class ButtonTests : BunitContext
{
	[Fact]
	public void Renders_button_with_type_button_by_default()
	{
		var cut = Render<TacitButton>(p => p.AddChildContent("Zapisz"));

		var button = cut.Find("button");
		Assert.Equal("button", button.GetAttribute("type"));
		Assert.Equal("t-btn", button.ClassName);
	}

	[Fact]
	public void Renders_link_when_href_is_set_and_merges_user_class()
	{
		var cut = Render<TacitButton>(p => p
			.Add(b => b.Href, "clients/new")
			.Add(b => b.Variant, TacitButtonVariant.Primary)
			.Add(b => b.Small, true)
			.AddUnmatched("class", "extra")
			.AddChildContent("Nowy klient"));

		var link = cut.Find("a");
		Assert.Equal("clients/new", link.GetAttribute("href"));
		Assert.Equal("t-btn t-btn--primary t-btn--sm extra", link.ClassName);
		Assert.Empty(cut.FindAll("button"));
	}

	[Fact]
	public void Busy_sets_aria_busy()
	{
		var cut = Render<TacitButton>(p => p.Add(b => b.Busy, true));

		Assert.Equal("true", cut.Find("button").GetAttribute("aria-busy"));
	}
}

public sealed class CalloutTests : BunitContext
{
	[Fact]
	public void Has_default_title_so_tone_is_not_conveyed_by_colour_alone()
	{
		var cut = Render<TacitCallout>(p => p.Add(c => c.Tone, TacitTone.Danger).AddChildContent("Nie zapisano."));

		Assert.Equal("t-callout t-callout--danger", cut.Find("div").ClassName);
		Assert.Equal("Błąd", cut.Find(".t-callout__title").TextContent);
		Assert.Null(cut.Find("div").GetAttribute("role"));
	}

	[Theory]
	[InlineData(TacitLive.Polite, "status")]
	[InlineData(TacitLive.Assertive, "alert")]
	public void Live_sets_role(TacitLive live, string role)
	{
		var cut = Render<TacitCallout>(p => p.Add(c => c.Live, live));

		Assert.Equal(role, cut.Find(".t-callout").GetAttribute("role"));
	}

	[Theory]
	[InlineData(TacitTone.Info, "circle")]
	[InlineData(TacitTone.Success, "circle")]
	[InlineData(TacitTone.Warning, "path")]
	[InlineData(TacitTone.Danger, "circle")]
	public void Icon_is_decorative_and_matches_tone(TacitTone tone, string firstShape)
	{
		var cut = Render<TacitCallout>(p => p.Add(c => c.Tone, tone).AddChildContent("Treść."));

		var icon = cut.Find(".t-callout > svg.t-callout__icon");
		Assert.Equal("true", icon.GetAttribute("aria-hidden"));
		Assert.Equal("false", icon.GetAttribute("focusable"));
		Assert.Equal(firstShape, icon.FirstElementChild!.LocalName);
		Assert.Equal("Treść.", cut.Find(".t-callout__body > div").TextContent);
	}

	[Fact]
	public void Empty_title_hides_title()
	{
		var cut = Render<TacitCallout>(p => p.Add(c => c.Title, ""));

		Assert.Empty(cut.FindAll(".t-callout__title"));
	}
}

public sealed class TableTests : BunitContext
{
	private sealed record Client(int Id, string Name);

	[Fact]
	public void Renders_scrollable_region_reachable_by_keyboard()
	{
		var cut = Render<TacitTable<Client>>(p => p
			.Add(t => t.Items, [new Client(1, "Portal"), new Client(2, "Sklep")])
			.Add(t => t.Label, "Klienci OAuth")
			.Add(t => t.Caption, "Zarejestrowani klienci")
			.Add(t => t.Header, "<th scope=\"col\">Nazwa</th>")
			.Add(t => t.Row, c => $"<th scope=\"row\">{c.Name}</th>"));

		var region = cut.Find(".t-table");
		Assert.Equal("region", region.GetAttribute("role"));
		Assert.Equal("Klienci OAuth", region.GetAttribute("aria-label"));
		Assert.Equal("0", region.GetAttribute("tabindex"));
		Assert.Equal("Zarejestrowani klienci", cut.Find("caption").TextContent);
		Assert.Equal(2, cut.FindAll("tbody tr").Count);
	}

	[Fact]
	public void Renders_empty_state_instead_of_empty_table()
	{
		var cut = Render<TacitTable<Client>>(p => p
			.Add(t => t.Items, [])
			.Add(t => t.Label, "Klienci OAuth")
			.Add(t => t.EmptyText, "Nie masz jeszcze klientów.")
			.Add(t => t.Row, c => c.Name));

		Assert.Empty(cut.FindAll("table"));
		Assert.Equal("Nie masz jeszcze klientów.", cut.Find(".t-empty").TextContent.Trim());
	}

	[Fact]
	public void Empty_state_keeps_additional_attributes()
	{
		var cut = Render<TacitTable<Client>>(p => p
			.Add(t => t.Items, [])
			.Add(t => t.Label, "Klienci OAuth")
			.Add(t => t.Row, c => c.Name)
			.AddUnmatched("id", "clients")
			.AddUnmatched("class", "wide"));

		var empty = cut.Find(".t-empty");
		Assert.Equal("clients", empty.Id);
		Assert.Equal("t-empty wide", empty.ClassName);
	}
}

public sealed class BreadcrumbsTests : BunitContext
{
	[Fact]
	public void Last_item_is_current_page_without_link()
	{
		var cut = Render<TacitBreadcrumbs>(p => p.Add(b => b.Items,
			[new TacitBreadcrumb("Klienci OAuth", "clients"), new TacitBreadcrumb("Portal", "clients/1")]));

		Assert.Equal("Okruszki", cut.Find("nav").GetAttribute("aria-label"));
		var items = cut.FindAll("li");
		Assert.Equal("clients", items[0].QuerySelector("a")!.GetAttribute("href"));
		Assert.Equal("page", items[1].GetAttribute("aria-current"));
		Assert.Null(items[1].QuerySelector("a"));
	}
}

public sealed class HeaderTests : BunitContext
{
	[Fact]
	public void Renders_brand_main_nav_with_current_page_theme_switch_and_end_content()
	{
		Services.GetRequiredService<NavigationManager>().NavigateTo("katalog/tacit-results");

		var cut = Render<TacitHeader>(p => p
			.Add(h => h.BrandTag, "backoffice")
			.Add(h => h.Links, [new TacitLink("Start", "", NavLinkMatch.All), new TacitLink("Katalog", "katalog")])
			.AddChildContent("<span id=\"end\">koniec</span>"));

		Assert.Equal("t-header", cut.Find("header").ClassName);
		var brand = cut.Find("a.t-brand");
		Assert.Equal("", brand.QuerySelector("img")!.GetAttribute("alt"));
		Assert.Equal("backoffice", brand.QuerySelector(".t-brand__tag")!.TextContent);
		Assert.Equal("Tacit backoffice", System.Text.RegularExpressions.Regex.Replace(brand.TextContent, @"\s+", " ").Trim());
		Assert.Equal("Główna", cut.Find("nav.t-nav").GetAttribute("aria-label"));
		Assert.Equal("Katalog", cut.Find(".t-nav a[aria-current=page]").TextContent);
		Assert.NotNull(cut.Find(".t-header__end > #end ~ [data-tacit-theme-switch]"));
	}

	[Fact]
	public void End_content_is_rendered_once_inside_the_phone_menu()
	{
		var cut = Render<TacitHeader>(p => p.AddChildContent("<span id=\"end\">koniec</span>"));

		var menu = cut.Find("header > .t-header__inner > details.t-header__menu");
		Assert.False(menu.HasAttribute("name"));
		var button = menu.QuerySelector(":scope > summary.t-header__menu-button")!;
		Assert.Equal("Menu", button.QuerySelector(".t-visually-hidden")!.TextContent);
		Assert.Equal("true", button.QuerySelector("svg")!.GetAttribute("aria-hidden"));
		Assert.NotNull(menu.QuerySelector(":scope > .t-header__end > #end ~ [data-tacit-theme-switch]"));
		Assert.Single(cut.FindAll("#end"));
		Assert.False(menu.HasAttribute("open"));
		Assert.Empty(cut.FindAll(".t-header__account"));
	}

	[Fact]
	public void Account_stays_in_the_bar_after_the_menu_so_focus_order_matches_the_screen()
	{
		var cut = Render<TacitHeader>(p => p
			.AddChildContent("<span id=\"language\"></span>")
			.Add(h => h.Account, b => b.AddMarkupContent(0, "<span id=\"account\"></span>")));

		var account = cut.Find("header > .t-header__inner > details.t-header__menu + .t-header__account");
		Assert.NotNull(account.QuerySelector(":scope > #account"));
		Assert.Empty(cut.FindAll(".t-header__menu #account"));
	}

	[Fact]
	public void Language_and_account_open_inside_the_open_phone_menu()
	{
		// KAN-603: <details> o tej samej nazwie zamykają się nawzajem. Gdyby menu ☰ było w grupie języka,
		// otwarcie języka na telefonie zamknęłoby menu, a z nim listę języków.
		var cut = Render<TacitHeader>(p => p
			.AddChildContent<TacitLanguageSwitch>(l => l
				.Add(x => x.Items, [new TacitLanguage("pl", "/pl/"), new TacitLanguage("en", "/en/")])
				.Add(x => x.Current, "pl"))
			.Add(h => h.Account, b =>
			{
				b.OpenComponent<TacitAccountMenu>(0);
				b.AddAttribute(1, nameof(TacitAccountMenu.Name), "Anna Nowak");
				b.AddAttribute(2, nameof(TacitAccountMenu.LogoutAction), "/konto/wyloguj");
				b.CloseComponent();
			}));

		var language = cut.Find(".t-header__menu details.t-language-switch");
		var account = cut.Find(".t-header__account > details.t-account-menu");
		Assert.Equal("t-header", language.GetAttribute("name"));
		Assert.Equal(language.GetAttribute("name"), account.GetAttribute("name"));
		foreach (var details in cut.FindAll("header details"))
		{
			var name = details.GetAttribute("name");
			for (var parent = details.ParentElement; parent is not null; parent = parent.ParentElement)
			{
				if (parent.LocalName == "details" && name is not null)
					Assert.NotEqual(name, parent.GetAttribute("name"));
			}
		}
	}

	[Theory]
	[InlineData("", "/")]
	[InlineData("katalog", "/katalog")]
	[InlineData("/pl/", "/pl/")]
	[InlineData("https://tacit.dev/", "https://tacit.dev/")]
	public void Brand_link_and_logo_do_not_depend_on_base_href(string brandHref, string expected)
	{
		var cut = Render<TacitHeader>(p => p.Add(h => h.BrandHref, brandHref));

		var brand = cut.Find("a.t-brand");
		Assert.Equal(expected, brand.GetAttribute("href"));
		Assert.Equal("/_content/Tacit.Brand/icons/icon-rounded.svg", brand.QuerySelector("img")!.GetAttribute("src"));
	}

	[Theory]
	[InlineData("Anna Nowak", "AN")]
	[InlineData("Jan Maria Rokita", "JR")]
	[InlineData("łukasz żak", "ŁŻ")]
	[InlineData("anna.nowak@example.com", "AN")]
	[InlineData("operator", "O")]
	public void Avatar_takes_initials_of_the_first_and_last_word(string name, string initials)
	{
		var cut = Render<TacitAvatar>(p => p.Add(a => a.Name, name));

		var avatar = cut.Find("span.t-avatar");
		Assert.Equal(initials, avatar.TextContent);
		Assert.Equal("true", avatar.GetAttribute("aria-hidden"));
	}

	[Theory]
	[InlineData(null)]
	[InlineData("  ")]
	public void Avatar_without_a_name_renders_nothing(string? name)
	{
		var cut = Render<TacitAvatar>(p => p.Add(a => a.Name, name));

		Assert.Empty(cut.Markup.Trim());
	}

	[Fact]
	public void Account_link_with_avatar_shows_initials_instead_of_the_icon()
	{
		var cut = Render<TacitAccountLink>(p => p.Add(a => a.Href, "konto").Add(a => a.Text, "Anna Nowak").Add(a => a.ShowAvatar, true));

		var link = cut.Find("a.t-header__action");
		Assert.Equal("AN", link.QuerySelector(".t-avatar.t-avatar--sm")!.TextContent);
		Assert.Empty(link.QuerySelectorAll("svg"));
		Assert.Equal("Anna Nowak", link.QuerySelector(".t-header__action-label")!.TextContent);
	}

	[Fact]
	public void Account_menu_shows_who_is_signed_in_and_logs_out_with_a_post_form()
	{
		var cut = Render<TacitAccountMenu>(p => p
			.Add(a => a.Name, "Anna Nowak")
			.Add(a => a.Email, "anna.nowak@example.com")
			.Add(a => a.AccountHref, "konto")
			.Add(a => a.LogoutAction, "/konto/wyloguj"));

		var menu = cut.Find("details.t-header__pop.t-account-menu");
		Assert.Equal("t-header", menu.GetAttribute("name"));
		var button = menu.QuerySelector(":scope > summary.t-header__action")!;
		Assert.Equal("AN", button.QuerySelector(".t-avatar.t-avatar--sm")!.TextContent);
		Assert.Equal("Anna Nowak", button.QuerySelector(".t-header__action-label")!.TextContent);

		var panel = menu.QuerySelector(".t-header__pop-panel")!;
		Assert.Equal("group", panel.GetAttribute("role"));
		Assert.Equal("Konto", panel.GetAttribute("aria-label"));
		Assert.Equal("anna.nowak@example.com", panel.QuerySelector(".t-account-menu__email")!.TextContent);
		Assert.Equal("konto", panel.QuerySelector(".t-header__list a")!.GetAttribute("href"));

		var form = panel.QuerySelector("form.t-header__logout")!;
		Assert.Equal("post", form.GetAttribute("method"));
		Assert.Equal("/konto/wyloguj", form.GetAttribute("action"));
		Assert.False(form.HasAttribute("data-enhance"));
		Assert.Equal("Wyloguj się", form.QuerySelector("button[type=submit]")!.TextContent);
	}

	[Fact]
	public void Account_menu_without_name_email_and_account_page_keeps_a_label_and_logout()
	{
		var cut = Render<TacitAccountMenu>(p => p.Add(a => a.Name, " ").Add(a => a.LogoutAction, "wyloguj"));

		Assert.Empty(cut.FindAll(".t-avatar"));
		Assert.Equal("Konto", cut.Find("summary .t-header__action-label").TextContent);
		Assert.Empty(cut.FindAll(".t-account-menu__email"));
		Assert.Empty(cut.FindAll(".t-header__list a"));
		Assert.Single(cut.FindAll("form.t-header__logout"));
	}

	[Fact]
	public void Without_links_and_theme_switch_renders_only_brand_and_end()
	{
		var cut = Render<TacitHeader>(p => p.Add(h => h.ShowThemeSwitch, false));

		Assert.Empty(cut.FindAll("nav"));
		Assert.Empty(cut.FindAll("[data-tacit-theme-switch]"));
		Assert.Empty(cut.FindAll(".t-brand__tag"));
	}

	[Fact]
	public void Theme_switch_has_one_cycling_button_for_the_bar_and_three_named_buttons_for_the_menu()
	{
		var cut = Render<ThemeSwitch>(p => p.Add(t => t.GroupLabel, "Theme").Add(t => t.Dark, "Dark"));

		var root = cut.Find("[data-tacit-theme-switch]");
		Assert.True(root.HasAttribute("hidden"));
		var cycle = root.QuerySelector(":scope > button.t-theme-switch__cycle[data-tacit-theme-cycle]")!;
		Assert.Equal("Theme", cycle.GetAttribute("aria-label"));
		Assert.Equal(["light", "dark", "system"], cycle.QuerySelectorAll("svg[aria-hidden=true]").Select(s => s.GetAttribute("data-for")!));
		Assert.Null(cycle.GetAttribute("data-tacit-theme"));

		var group = root.QuerySelector(":scope > .t-segmented[role=group]")!;
		Assert.Equal("Theme", group.GetAttribute("aria-label"));
		Assert.Equal(["light", "dark", "system"], group.QuerySelectorAll("button[aria-pressed=false]").Select(b => b.GetAttribute("data-tacit-theme")!));
		Assert.Equal("Dark", group.QuerySelector("[data-tacit-theme=dark] .t-theme-switch__label")!.TextContent);
	}

	[Fact]
	public void Language_switch_names_each_language_in_itself_and_marks_current()
	{
		var cut = Render<TacitLanguageSwitch>(p => p
			.Add(l => l.Items, [new TacitLanguage("pl", "/pl/"), new TacitLanguage("en", "/en/", "English")])
			.Add(l => l.Current, "PL"));

		var details = cut.Find("details.t-header__pop.t-language-switch");
		Assert.Equal("t-header", details.GetAttribute("name"));
		var button = details.QuerySelector(":scope > summary.t-header__pop-button")!;
		Assert.Equal("Język: PL", System.Text.RegularExpressions.Regex.Replace(button.TextContent, @"\s+", " ").Trim());

		Assert.Equal("Język", details.QuerySelector("nav.t-header__pop-panel")!.GetAttribute("aria-label"));
		var links = cut.FindAll("a");
		Assert.Equal(["Polski", "English"], links.Select(a => a.TextContent));
		Assert.Equal(["en", "en"], [links[1].GetAttribute("lang")!, links[1].GetAttribute("hreflang")!]);
		Assert.Equal("page", links[0].GetAttribute("aria-current"));
		Assert.False(links[1].HasAttribute("aria-current"));
	}

	[Theory]
	[InlineData("de", null, "Deutsch")]
	[InlineData("uk", null, "Українська")]
	[InlineData("cs", null, "Čeština")]
	[InlineData("pl", "polszczyzna", "polszczyzna")]
	[InlineData("zz-nieznany", null, "ZZ-NIEZNANY")]
	public void Language_name_is_its_own_native_name_unless_given(string code, string? text, string expected) =>
		Assert.Equal(expected, TacitLanguageSwitch.NameOf(new TacitLanguage(code, "/", text)));

	[Theory]
	[InlineData("Anna Nowak", "Anna Nowak")]
	[InlineData(null, "Konto")]
	[InlineData("  ", "Konto")]
	public void Account_link_label_is_never_empty(string? text, string expected)
	{
		var cut = Render<TacitAccountLink>(p => p.Add(a => a.Href, "konto").Add(a => a.Text, text));

		var link = cut.Find("a");
		Assert.Equal("t-btn t-btn--sm t-header__action", link.ClassName);
		Assert.Equal("true", link.QuerySelector("svg")!.GetAttribute("aria-hidden"));
		Assert.Equal(expected, link.QuerySelector(".t-header__action-label")!.TextContent);
	}

	[Fact]
	public void Skip_link_keeps_current_path_so_base_href_does_not_send_it_home()
	{
		Services.GetRequiredService<NavigationManager>().NavigateTo("backoffice/clients?strona=2");

		var cut = Render<TacitSkipLink>();

		var link = cut.Find("a.t-skip-link");
		Assert.Equal("/backoffice/clients?strona=2#main", link.GetAttribute("href"));
		Assert.Equal("Przejdź do treści", link.TextContent);
	}

	[Fact]
	public void Footer_renders_text_and_links()
	{
		var cut = Render<TacitFooter>(p => p
			.Add(f => f.Links, [new TacitLink("Prywatność", "prywatnosc")])
			.AddChildContent("© Tacit"));

		Assert.Equal("© Tacit", cut.Find(".t-footer__inner > span").TextContent);
		Assert.Equal("prywatnosc", cut.Find(".t-footer ul a").GetAttribute("href"));
	}
}

public sealed class CodeTests : BunitContext
{
	[Fact]
	public void Renders_bar_with_language_hidden_copy_button_and_status_region()
	{
		var cut = Render<TacitCode>(p => p
			.Add(c => c.Language, "HTTP")
			.Add(c => c.Code, "POST /payments HTTP/1.1\n    Host: api.example.com")
			.AddUnmatched("class", "extra"));

		Assert.Equal("t-code extra", cut.Find("div").ClassName);
		Assert.Equal("HTTP", cut.Find(".t-code__lang").TextContent);
		var button = cut.Find("button[data-tacit-copy]");
		Assert.True(button.HasAttribute("hidden"));
		Assert.Equal("button", button.GetAttribute("type"));
		Assert.Equal("Skopiowano", button.GetAttribute("data-tacit-copied"));
		Assert.Equal("Kopiuj", button.QuerySelector("[data-tacit-copy-label]")!.TextContent);
		Assert.Equal("true", button.QuerySelector("svg")!.GetAttribute("aria-hidden"));
		Assert.Equal("status", cut.Find("[data-tacit-copy-status]").GetAttribute("role"));
		Assert.Equal("POST /payments HTTP/1.1\n    Host: api.example.com", cut.Find("pre > code").TextContent);
	}

	[Fact]
	public void Scrollable_block_is_named_region_reachable_by_keyboard_and_language_is_optional()
	{
		var cut = Render<TacitCode>(p => p.Add(c => c.Code, "dotnet build").Add(c => c.Label, "Polecenie"));

		Assert.Empty(cut.FindAll(".t-code__lang"));
		var pre = cut.Find("pre");
		Assert.Equal("0", pre.GetAttribute("tabindex"));
		Assert.Equal("region", pre.GetAttribute("role"));
		Assert.Equal("Polecenie", pre.GetAttribute("aria-label"));
	}
}

public sealed class BadgeTests : BunitContext
{
	[Theory]
	[InlineData(TacitBadgeTone.Default, "t-badge")]
	[InlineData(TacitBadgeTone.Accent, "t-badge t-badge--accent")]
	[InlineData(TacitBadgeTone.Success, "t-badge t-badge--success")]
	[InlineData(TacitBadgeTone.Danger, "t-badge t-badge--danger")]
	public void Badge_tone_maps_to_modifier_class(TacitBadgeTone tone, string expected)
	{
		var cut = Render<TacitBadge>(p => p.Add(b => b.Tone, tone).AddChildContent("Nowość"));

		var badge = cut.Find("span");
		Assert.Equal(expected, badge.ClassName);
		Assert.Equal("Nowość", badge.TextContent);
	}

	[Fact]
	public void Tags_render_list_with_optional_label_and_nothing_without_items()
	{
		var cut = Render<TacitTags>(p => p.Add(t => t.Items, ["OAuth 2.1", "PKCE"]).Add(t => t.Label, "Technologie"));

		var list = cut.Find("ul.t-tags");
		Assert.Equal("Technologie", list.GetAttribute("aria-label"));
		Assert.Equal(["OAuth 2.1", "PKCE"], list.QuerySelectorAll("li").Select(li => li.TextContent));

		var empty = Render<TacitTags>(p => p.Add(t => t.Items, []));
		Assert.Empty(empty.FindAll("ul"));
	}
}

public sealed class CardTests : BunitContext
{
	[Fact]
	public void Card_renders_preview_markup_with_title_as_the_only_link()
	{
		var cut = Render<TacitCard>(p => p
			.Add(c => c.Title, "Tacit.Results")
			.Add(c => c.Href, "products/results")
			.Add(c => c.HeadingLevel, 2)
			.Add(c => c.Kicker, "Biblioteka")
			.Add(c => c.Description, "Obsługa błędów bez wyjątków.")
			.Add(c => c.Tags, ["Result pattern", "Async pipeline"])
			.Add(c => c.Footer, ["v1.0.2", "MIT"])
			.Add(c => c.Badge, "<span class=\"t-badge t-badge--accent\">Nowość</span>"));

		cut.MarkupMatches(
			"""
			<article class="t-card">
			  <div class="t-card__head"><span class="t-kicker">Biblioteka</span><span class="t-badge t-badge--accent">Nowość</span></div>
			  <h2><a class="t-card__link" href="products/results">Tacit.Results</a></h2>
			  <p>Obsługa błędów bez wyjątków.</p>
			  <ul class="t-tags"><li>Result pattern</li><li>Async pipeline</li></ul>
			  <div class="t-card__foot"><span>v1.0.2</span><span>MIT</span></div>
			</article>
			""");
		Assert.Single(cut.FindAll("a"));
	}

	[Fact]
	public void Card_without_href_kicker_or_footer_renders_only_the_heading()
	{
		var cut = Render<TacitCard>(p => p.Add(c => c.Title, "Moduł").Add(c => c.AdditionalAttributes, new Dictionary<string, object> { ["class"] = "wide" }));

		cut.MarkupMatches("""<article class="t-card wide"><h3>Moduł</h3></article>""");
	}

	[Theory]
	[InlineData(1)]
	[InlineData(7)]
	public void Card_rejects_heading_level_outside_2_to_6(int level)
	{
		Assert.Throws<ArgumentOutOfRangeException>(() => Render<TacitCard>(p => p.Add(c => c.Title, "X").Add(c => c.HeadingLevel, level)));
	}
}

public sealed class ErrorPageTests : BunitContext
{
	[Fact]
	public void Error_page_defaults_to_404_with_actions_in_a_cluster()
	{
		var cut = Render<TacitErrorPage>(p => p.AddChildContent("<a class=\"t-btn\" href=\"\">Strona główna</a>"));

		cut.MarkupMatches(
			"""
			<section class="t-hero t-hero--error">
			  <span class="t-eyebrow">Błąd 404</span>
			  <h1>Tej strony nie ma</h1>
			  <p class="t-lead">Adres mógł się zmienić albo strona została usunięta. Sprawdź adres albo zacznij od strony głównej.</p>
			  <div class="t-cluster"><a class="t-btn" href="">Strona główna</a></div>
			</section>
			""");
	}

	[Fact]
	public void Error_page_takes_custom_texts_and_skips_empty_parts()
	{
		var cut = Render<TacitErrorPage>(p => p
			.Add(e => e.Eyebrow, "Błąd 500")
			.Add(e => e.Title, "Coś poszło nie tak")
			.Add(e => e.Text, null)
			.Add(e => e.AdditionalAttributes, new Dictionary<string, object> { ["class"] = "wide" }));

		cut.MarkupMatches("""<section class="t-hero t-hero--error wide"><span class="t-eyebrow">Błąd 500</span><h1>Coś poszło nie tak</h1></section>""");
	}
}

public sealed class CommandTests : BunitContext
{
	[Fact]
	public void Renders_scrollable_named_command_with_hidden_copy_button_and_status()
	{
		var cut = Render<TacitCommand>(p => p.Add(c => c.Command, "dotnet add package Tacit.Results"));

		Assert.Equal("t-command", cut.Find("div").ClassName);
		var code = cut.Find(".t-command > code");
		Assert.Equal("dotnet add package Tacit.Results", code.TextContent);
		Assert.Equal("0", code.GetAttribute("tabindex"));
		Assert.Equal("Polecenie", code.GetAttribute("aria-label"));
		var button = cut.Find("button[data-tacit-copy]");
		Assert.True(button.HasAttribute("hidden"));
		Assert.Equal("Kopiuj", button.QuerySelector("[data-tacit-copy-label]")!.TextContent);
		Assert.Equal("status", cut.Find("[data-tacit-copy-status]").GetAttribute("role"));
	}
}

public sealed class ChipsTests : BunitContext
{
	private static readonly TacitChip[] Chips =
	[
		new("Wszystko", null, 3),
		new("Poufne", "poufny", 2),
		new("Publiczne", "publiczny", 1),
	];

	[Fact]
	public void Query_mode_renders_links_that_swap_the_parameter_and_keep_others()
	{
		Services.GetRequiredService<NavigationManager>().NavigateTo("clients?strona=2&rodzaj=poufny");

		var cut = Render<TacitChips>(p => p
			.Add(c => c.Label, "Rodzaj")
			.Add(c => c.Items, Chips)
			.Add(c => c.QueryParameter, "rodzaj")
			.Add(c => c.Selected, "poufny"));

		var group = cut.Find(".t-chips");
		Assert.Equal("group", group.GetAttribute("role"));
		Assert.Equal("Rodzaj", group.GetAttribute("aria-label"));
		Assert.Empty(cut.FindAll("button"));
		var links = cut.FindAll("a.t-chip");
		Assert.Equal("http://localhost/clients?strona=2", links[0].GetAttribute("href"));
		Assert.Equal("http://localhost/clients?strona=2&rodzaj=publiczny", links[2].GetAttribute("href"));
		Assert.Equal("true", links[1].GetAttribute("aria-current"));
		Assert.False(links[0].HasAttribute("aria-current"));
		Assert.Equal("Poufne 2", links[1].TextContent);
		Assert.Equal("2", links[1].QuerySelector(".t-chip__count")!.TextContent);
	}

	[Fact]
	public void Button_mode_marks_all_when_nothing_selected_and_reports_the_new_value()
	{
		string? reported = "brak";
		var cut = Render<TacitChips>(p => p
			.Add(c => c.Label, "Rodzaj")
			.Add(c => c.Items, Chips)
			.Add(c => c.SelectedChanged, (string? v) => reported = v));

		var buttons = cut.FindAll("button.t-chip");
		Assert.Equal(["true", "false", "false"], buttons.Select(b => b.GetAttribute("aria-pressed")!));
		Assert.All(buttons, b => Assert.Equal("button", b.GetAttribute("type")));

		buttons[2].Click();

		Assert.Equal("publiczny", reported);
		Assert.Equal("true", cut.FindAll("button.t-chip")[2].GetAttribute("aria-pressed"));
	}

	[Fact]
	public void Item_with_own_href_is_a_link_and_count_is_optional()
	{
		var cut = Render<TacitChips>(p => p
			.Add(c => c.Label, "Rodzaj")
			.Add(c => c.Items, [new TacitChip("Wszystko", null), new TacitChip("Archiwum", "archiwum", Href: "archiwum")]));

		Assert.Single(cut.FindAll("button"));
		Assert.Equal("archiwum", cut.Find("a.t-chip").GetAttribute("href"));
		Assert.Empty(cut.FindAll(".t-chip__count"));
	}
}

public sealed class NavTests : BunitContext
{
	[Fact]
	public void Groups_items_in_order_with_labelled_lists_and_marks_current_page()
	{
		Services.GetRequiredService<NavigationManager>().NavigateTo("clients");

		var cut = Render<TacitNav>(p => p
			.Add(n => n.Label, "Backoffice")
			.Add(n => n.Items,
			[
				new TacitNavItem("Klienci OAuth", "clients", "Tożsamość"),
				new TacitNavItem("Pulpit", "", Match: NavLinkMatch.All),
				new TacitNavItem("Klucze", "keys", "Kryptografia"),
				new TacitNavItem("Zgody", "consents", "Tożsamość"),
			]));

		var nav = cut.Find("nav.t-sidenav");
		Assert.Equal("Backoffice", nav.GetAttribute("aria-label"));

		var lists = cut.FindAll(".t-sidenav__body > ul, .t-sidenav__body > div > ul");
		Assert.Equal(["Pulpit"], lists[0].QuerySelectorAll("a").Select(a => a.TextContent));
		Assert.Equal(["Klienci OAuth", "Zgody"], lists[1].QuerySelectorAll("a").Select(a => a.TextContent));
		Assert.Equal(["Klucze"], lists[2].QuerySelectorAll("a").Select(a => a.TextContent));

		var titleId = lists[1].GetAttribute("aria-labelledby");
		Assert.Equal("Tożsamość", cut.Find($"#{titleId}").TextContent);

		var current = cut.Find("a[aria-current=page]");
		Assert.Equal("Klienci OAuth", current.TextContent);
	}

	[Fact]
	public void Collapses_the_lists_under_a_summary_other_than_the_landmark_label()
	{
		var cut = Render<TacitNav>(p => p
			.Add(n => n.Label, "Backoffice")
			.Add(n => n.Items, [new TacitNavItem("Pulpit", "", Match: NavLinkMatch.All)]));

		// Zwinięte domyślnie: od 64em rozwija je CSS (::details-content), poniżej otwiera użytkownik.
		var details = cut.Find("nav.t-sidenav > details.t-sidenav__details");
		Assert.False(details.HasAttribute("open"));
		// Nazwę obszaru czytnik ogłasza z landmarku, więc przycisk mówi, co robi.
		Assert.Equal("Menu", cut.Find("details > summary.t-sidenav__summary").TextContent);
		Assert.Single(cut.FindAll("details > .t-sidenav__body a"));

		cut.Render(p => p.Add(n => n.SummaryLabel, "Area menu"));
		Assert.Equal("Area menu", cut.Find("summary").TextContent);
	}

	[Fact]
	public void Renders_nothing_without_items()
	{
		var cut = Render<TacitNav>(p => p.Add(n => n.Label, "Backoffice").Add(n => n.Items, []));

		Assert.Empty(cut.FindAll("nav"));
	}
}

public sealed class FieldTests : BunitContext
{
	[Fact]
	public void Connects_label_hint_and_control()
	{
		var cut = Render<ClientForm>();

		var input = cut.Find("#clientmodel-name");
		Assert.Equal("clientmodel-name", cut.Find("label").GetAttribute("for"));
		Assert.Equal("clientmodel-name-hint", input.GetAttribute("aria-describedby"));
		Assert.Equal("true", input.GetAttribute("aria-required"));
		Assert.False(input.HasAttribute("required"));
		Assert.False(input.HasAttribute("aria-invalid"));
		Assert.True(cut.Find("label").HasAttribute("data-required"));
		Assert.Empty(cut.FindAll(".validation-errors"));
	}

	[Fact]
	public void Failed_submit_shows_errors_linked_to_fields_and_summary_with_links()
	{
		var cut = Render<ClientForm>();
		cut.Find("#clientmodel-uri").Change("nie-adres");

		cut.Find("form").Submit();

		var name = cut.Find("#clientmodel-name");
		Assert.Equal("true", name.GetAttribute("aria-invalid"));
		Assert.Equal("clientmodel-name-hint clientmodel-name-error", name.GetAttribute("aria-describedby"));
		Assert.Equal("Podaj nazwę.", cut.Find("#clientmodel-name-error").TextContent);

		var summary = cut.Find(".validation-errors");
		Assert.Equal("-1", summary.GetAttribute("tabindex"));
		Assert.Equal("Popraw 2 pola:", summary.QuerySelector("strong")!.TextContent);
		var links = summary.QuerySelectorAll("a").Select(a => a.GetAttribute("href")).ToList();
		Assert.Equal(["/#clientmodel-name", "/#clientmodel-uri"], links);
		Assert.False(cut.Instance.Submitted);
	}

	[Fact]
	public void Summary_looks_like_danger_callout_with_decorative_icon()
	{
		var cut = Render<ClientForm>();

		cut.Find("form").Submit();

		var summary = cut.Find(".validation-errors");
		Assert.Equal(["t-callout", "t-callout--danger", "validation-errors"], summary.ClassList.ToArray());
		var icon = summary.QuerySelector(":scope > svg.t-callout__icon")!;
		Assert.Equal("true", icon.GetAttribute("aria-hidden"));
		Assert.Equal("false", icon.GetAttribute("focusable"));
		Assert.NotNull(summary.QuerySelector(":scope > .t-callout__body > strong.t-callout__title + ul"));
	}

	[Fact]
	public void Summary_keeps_other_errors_with_the_same_message()
	{
		var cut = Render<ClientForm>();
		var context = cut.FindComponent<EditForm>().Instance.EditContext!;
		var store = new ValidationMessageStore(context);

		cut.InvokeAsync(() =>
		{
			store.Add(context.Field(nameof(ClientForm.ClientModel.Name)), "Błąd.");
			store.Add(context.Field("Unregistered"), "Błąd.");
			store.Add(new FieldIdentifier(context.Model, ""), "Błąd.");
			context.NotifyValidationStateChanged();
		});

		var items = cut.FindAll(".validation-errors li");
		Assert.Equal(3, items.Count);
		Assert.Equal("/#clientmodel-name", items[0].QuerySelector("a")!.GetAttribute("href"));
		Assert.All(items.Skip(1), li => Assert.Null(li.QuerySelector("a")));
		Assert.Equal("Popraw 3 pola:", cut.Find(".validation-errors strong").TextContent);
	}

	[Fact]
	public void Error_parameter_works_without_edit_form()
	{
		var cut = Render<TacitField>(p => p
			.Add(f => f.Id, "q")
			.Add(f => f.Label, "Szukaj")
			.Add(f => f.Error, "Wpisz co najmniej 2 znaki.")
			.Add(f => f.ChildContent, ctx => b =>
			{
				b.OpenElement(0, "input");
				b.AddMultipleAttributes(1, ctx.Attributes);
				b.CloseElement();
			}));

		var input = cut.Find("input");
		Assert.Equal("q", input.Id);
		Assert.Equal("q-error", input.GetAttribute("aria-describedby"));
		Assert.Equal("true", input.GetAttribute("aria-invalid"));
		Assert.Equal("Wpisz co najmniej 2 znaki.", cut.Find("#q-error").TextContent);
	}

	[Fact]
	public void Requires_for_or_id()
	{
		Assert.Throws<InvalidOperationException>(() => Render<TacitField>(p => p.Add(f => f.Label, "Nazwa")));
	}

	[Fact]
	public void Label_comes_from_display_attribute_before_display_name()
	{
		var model = new LabelledModel();

		Assert.Equal("Nazwa klienta", LabelOf(() => model.Name));
		Assert.Equal("Adres strony", LabelOf(() => model.Website));
		Assert.Equal("Opis", LabelOf(() => model.Description));
		Assert.Equal("Kontakt", LabelOf(() => model.Contact));
	}

	[Fact]
	public void Label_parameter_wins_over_attribute()
	{
		var model = new LabelledModel();

		Assert.Equal("Nazwa", LabelOf(() => model.Name, "Nazwa"));
	}

	[Fact]
	public void Requires_label_without_display_attribute()
	{
		var model = new LabelledModel();

		var error = Assert.Throws<InvalidOperationException>(() => LabelOf(() => model.Plain));
		Assert.Contains("'Plain'", error.Message);
	}

	private string LabelOf(Expression<Func<object?>> field, string? label = null) =>
		Render<TacitField>(p => p
			.Add(f => f.For, field)
			.Add(f => f.Label, label)
			.Add(f => f.ChildContent, ctx => b => b.AddMarkupContent(0, "<input>")))
			.Find("label").TextContent;

	private sealed class LabelledModel
	{
		[Display(Name = "Nazwa klienta")]
		public string? Name { get; set; }

		[Display(Name = "Adres strony"), DisplayName("Strona")]
		public string? Website { get; set; }

		[DisplayName("Opis")]
		public string? Description { get; set; }

		[Display(Name = nameof(LabelResources.Contact), ResourceType = typeof(LabelResources))]
		public string? Contact { get; set; }

		public string? Plain { get; set; }
	}

	public static class LabelResources
	{
		public static string Contact => "Kontakt";
	}

	[Theory]
	[InlineData(1, "Popraw 1 pole:")]
	[InlineData(3, "Popraw 3 pola:")]
	[InlineData(5, "Popraw 5 pól:")]
	[InlineData(12, "Popraw 12 pól:")]
	[InlineData(22, "Popraw 22 pola:")]
	public void Summary_title_uses_polish_plural(int count, string expected)
	{
		Assert.Equal(expected, TacitValidationSummary.DefaultTitle(count));
	}
}
