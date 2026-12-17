using Bunit;
using Microsoft.AspNetCore.Components;
using Xunit;

namespace Tacit.Brand.Tests;

public sealed class RadioTests : BunitContext
{
	[Fact]
	public void Puts_radio_inside_label_with_hint_described()
	{
		var cut = Render<TacitRadio>(p => p
			.Add(c => c.Name, "kind")
			.Add(c => c.Value, "yearly")
			.Add(c => c.Label, "Subskrypcja roczna")
			.Add(c => c.Hint, "Każda nowa wersja.")
			.Add(c => c.Selected, "yearly"));

		cut.MarkupMatches(
			"""
			<div class="t-field t-field--check">
			  <label class="t-check" for="kind-yearly">
			    <input type="radio" id="kind-yearly" name="kind" value="yearly" checked aria-describedby="kind-yearly-hint">
			    <span class="t-check__text">Subskrypcja roczna</span>
			  </label>
			  <span class="t-hint" id="kind-yearly-hint">Każda nowa wersja.</span>
			</div>
			""");
	}

	[Fact]
	public void Change_selects_own_value()
	{
		string? selected = "yearly";
		var cut = Render<TacitRadio>(p => p
			.Add(c => c.Name, "kind")
			.Add(c => c.Value, "perpetual")
			.Add(c => c.Label, "Licencja wieczysta")
			.Add(c => c.Selected, selected)
			.Add(c => c.SelectedChanged, v => selected = v));

		Assert.False(cut.Find("input").HasAttribute("checked"));
		Assert.False(cut.Find("input").HasAttribute("aria-describedby"));

		cut.Find("input").Change("perpetual");

		Assert.Equal("perpetual", selected);
	}
}

public sealed class ChoiceTests : BunitContext
{
	[Fact]
	public void Radio_is_named_by_title_and_described_by_text_and_price()
	{
		var cut = Render<TacitChoice>(p => p
			.Add(c => c.Name, "edition")
			.Add(c => c.Value, "all")
			.Add(c => c.Title, "Całość")
			.Add(c => c.Description, "Klient i serwer razem.")
			.Add(c => c.Includes, ["Klient", "Serwer"])
			.Add(c => c.Price, "1 690 zł")
			.Add(c => c.Period, "netto")
			.Add(c => c.Saving, "Taniej o 290 zł")
			.Add(c => c.Selected, "all"));

		cut.MarkupMatches(
			"""
			<div class="t-choice">
			  <input type="radio" class="t-choice__input" id="edition-all" name="edition" value="all" checked aria-describedby="edition-all-text edition-all-price">
			  <div class="t-choice__body">
			    <label class="t-choice__title" for="edition-all">Całość</label>
			    <p class="t-choice__text" id="edition-all-text">Klient i serwer razem.</p>
			    <ul class="t-tags" aria-label="Zawiera"><li>Klient</li><li>Serwer</li></ul>
			  </div>
			  <div class="t-choice__price" id="edition-all-price">
			    <span class="t-choice__amount">1 690 zł</span>
			    <span class="t-choice__period">netto</span>
			    <span class="t-badge t-badge--success">Taniej o 290 zł</span>
			  </div>
			</div>
			""");
	}

	[Fact]
	public void Reason_disables_control_and_describes_it()
	{
		var cut = Render<TacitChoice>(p => p
			.Add(c => c.Type, TacitChoiceType.Check)
			.Add(c => c.Name, "openapi")
			.Add(c => c.Title, "Generowanie OpenAPI")
			.Add(c => c.DisabledReason, "Wymaga wersji Serwer albo Całość."));

		var input = cut.Find("input[type=checkbox]");
		Assert.True(input.HasAttribute("disabled"));
		Assert.Equal("openapi-reason", input.GetAttribute("aria-describedby"));
		Assert.Equal("Wymaga wersji Serwer albo Całość.", cut.Find("#openapi-reason").TextContent);
		Assert.Empty(cut.FindAll(".t-choice__price"));
	}

	[Fact]
	public void Check_and_radio_report_changes()
	{
		var isChecked = false;
		var check = Render<TacitChoice>(p => p
			.Add(c => c.Type, TacitChoiceType.Check)
			.Add(c => c.Name, "openapi")
			.Add(c => c.Title, "OpenAPI")
			.Add(c => c.CheckedChanged, v => isChecked = v));
		Assert.Equal("true", check.Find("input").GetAttribute("value"));
		check.Find("input").Change(true);
		Assert.True(isChecked);
		check.Find("input").Change(false);
		Assert.False(isChecked);

		string? selected = null;
		var radio = Render<TacitChoice>(p => p
			.Add(c => c.Name, "edition")
			.Add(c => c.Value, "client")
			.Add(c => c.Title, "Klient")
			.Add(c => c.SelectedChanged, v => selected = v));
		radio.Find("input").Change("client");
		Assert.Equal("client", selected);
	}

	[Fact]
	public void Radio_requires_value() =>
		Assert.Throws<InvalidOperationException>(() => Render<TacitChoice>(p => p
			.Add(c => c.Name, "edition")
			.Add(c => c.Title, "Klient")));

	[Fact]
	public void Id_has_no_spaces_or_dots() =>
		Assert.Equal("Order_002eEdition-Tacit_002eNuntius_0020Server", Css.Id("Order.Edition", "Tacit.Nuntius Server"));

	[Fact]
	public void Id_keeps_plain_names_readable() =>
		Assert.Equal("cart-nuntius-openapi", Css.Id("cart", "nuntius-openapi"));

	[Theory]
	[InlineData("edition", "a.b", "edition", "a-b")]
	[InlineData("edition", "A", "edition", "a")]
	[InlineData("edition", "a_b", "edition", "a-b")]
	[InlineData("x-a", "b", "x", "a-b")]
	[InlineData("x-y", null, "x", "y")]
	public void Different_pairs_give_different_ids(string name1, string? value1, string name2, string? value2) =>
		Assert.NotEqual(Css.Id(name1, value1), Css.Id(name2, value2));
}

public sealed class PriceTests : BunitContext
{
	[Fact]
	public void Renders_amount_period_and_gross()
	{
		var cut = Render<TacitPrice>(p => p
			.Add(c => c.Amount, "1 200 zł")
			.Add(c => c.Period, "netto / rok")
			.Add(c => c.Gross, "1 476 zł brutto (VAT 23%)"));

		cut.MarkupMatches(
			"""
			<div class="t-price">
			  <div class="t-price__main"><span class="t-price__amount">1 200 zł</span><span class="t-price__period">netto / rok</span></div>
			  <div class="t-price__gross">1 476 zł brutto (VAT 23%)</div>
			</div>
			""");
	}

	[Fact]
	public void Old_price_is_deleted_text_with_hidden_label()
	{
		var cut = Render<TacitPrice>(p => p
			.Add(c => c.Amount, "1 200 zł")
			.Add(c => c.Before, "1 500 zł")
			.Add(c => c.Discount, "−20%")
			.Add(c => c.Small, true));

		Assert.Equal("t-price t-price--sm", cut.Find("div").ClassName);
		Assert.Equal("1 500 zł", cut.Find("del").TextContent);
		Assert.Equal("Cena przed rabatem: 1 500 zł", cut.Find("del").ParentElement!.TextContent);
		Assert.Equal("−20%", cut.Find(".t-badge--success").TextContent);
	}
}

public sealed class CartLineTests : BunitContext
{
	[Fact]
	public void Interactive_remove_names_the_item()
	{
		var removed = false;
		var cut = Render<TacitCartLine>(p => p
			.Add(c => c.Name, "Tacit.Diagnostics")
			.Add(c => c.Description, "Licencja wieczysta")
			.Add(c => c.OnRemove, () => removed = true)
			.AddChildContent("cena"));

		cut.MarkupMatches(
			"""
			<li class="t-cart__line">
			  <div class="t-cart__item"><h3 class="t-cart__name">Tacit.Diagnostics</h3><p class="t-cart__text">Licencja wieczysta</p></div>
			  <div class="t-cart__price">cena</div>
			  <button type="button" class="t-btn t-btn--ghost t-btn--sm t-cart__remove">Usuń<span class="t-visually-hidden"> Tacit.Diagnostics</span></button>
			</li>
			""");
		Assert.Equal("Usuń Tacit.Diagnostics", cut.Find("button").TextContent);

		cut.Find("button").Click();

		Assert.True(removed);
	}

	[Fact]
	public void Static_remove_submits_the_form_field()
	{
		var cut = Render<TacitCartLine>(p => p
			.Add(c => c.Name, "OpenAPI")
			.Add(c => c.Level, TacitCartLineLevel.AddOn)
			.Add(c => c.RemoveName, "remove")
			.Add(c => c.RemoveValue, "42"));

		Assert.Contains("t-cart__line--addon", cut.Find("li").ClassList);
		Assert.Equal("OpenAPI", cut.Find("h4").TextContent);
		var button = cut.Find("button");
		Assert.Equal("submit", button.GetAttribute("type"));
		Assert.Equal("remove", button.GetAttribute("name"));
		Assert.Equal("42", button.GetAttribute("value"));
	}

	[Fact]
	public void Has_no_button_without_remove_and_rejects_bad_level()
	{
		Assert.Empty(Render<TacitCartLine>(p => p.Add(c => c.Name, "X")).FindAll("button"));
		Assert.Throws<ArgumentOutOfRangeException>(() => Render<TacitCartLine>(p => p
			.Add(c => c.Name, "X")
			.Add(c => c.HeadingLevel, 1)));
	}
}

public sealed class OrderSummaryTests : BunitContext
{
	[Fact]
	public void Renders_lines_live_total_action_and_note()
	{
		var cut = Render<TacitOrderSummary>(p => p
			.Add(c => c.Lines, [new("Wartość netto", "2 190 zł"), new("VAT 23%", "503,70 zł")])
			.Add(c => c.Total, "2 693,70 zł")
			.Add(c => c.Note, "Fakturę wystawimy na dane z konta.")
			.AddChildContent("<button>Zapłać</button>"));

		cut.MarkupMatches(
			"""
			<div class="t-panel t-order">
			  <h2>Podsumowanie</h2>
			  <dl class="t-order__lines">
			    <div><dt>Wartość netto</dt><dd>2 190 zł</dd></div>
			    <div><dt>VAT 23%</dt><dd>503,70 zł</dd></div>
			  </dl>
			  <p class="t-order__total" aria-live="polite" aria-atomic="true"><span class="t-order__label">Do zapłaty</span> <span class="t-order__amount">2 693,70 zł</span></p>
			  <button>Zapłać</button>
			  <p class="t-order__note">Fakturę wystawimy na dane z konta.</p>
			</div>
			""");
	}
}

public sealed class StepsTests : BunitContext
{
	private static readonly string[] Steps = ["Koszyk", "Logowanie", "Płatność"];

	[Fact]
	public void Marks_done_and_current_steps()
	{
		var cut = Render<TacitSteps>(p => p.Add(c => c.Items, Steps).Add(c => c.Current, 2));

		var items = cut.FindAll("ol > li");
		Assert.Equal(3, items.Count);
		Assert.Contains("(zrobione)", items[0].QuerySelector(".t-visually-hidden")!.TextContent);
		Assert.NotNull(items[0].QuerySelector("svg"));
		Assert.Equal("step", items[1].GetAttribute("aria-current"));
		Assert.Single(cut.FindAll("[aria-current]"));
		Assert.Null(items[2].QuerySelector(".t-visually-hidden"));
		Assert.Equal("3", items[2].QuerySelector(".t-steps__number")!.TextContent.Trim());
		Assert.All(cut.FindAll(".t-steps__number"), n => Assert.Equal("true", n.GetAttribute("aria-hidden")));

		var compact = cut.Find(".t-steps__compact");
		Assert.Equal("Krok 2 z 3: Logowanie", compact.TextContent);
		Assert.Equal("true", compact.GetAttribute("aria-hidden"));
	}

	[Theory]
	[InlineData(0)]
	[InlineData(4)]
	public void Rejects_current_out_of_range(int current) =>
		Assert.Throws<ArgumentOutOfRangeException>(() => Render<TacitSteps>(p => p.Add(c => c.Items, Steps).Add(c => c.Current, current)));
}

public sealed class CartLinkTests : BunitContext
{
	[Fact]
	public void Name_includes_item_count()
	{
		var cut = Render<TacitCartLink>(p => p.Add(c => c.Href, "cart").Add(c => c.Count, 2));

		var link = cut.Find("a.t-header__action");
		Assert.Equal("cart", link.GetAttribute("href"));
		Assert.Equal("Koszyk, 2 pozycje", link.GetAttribute("aria-label"));
		Assert.Equal("2", cut.Find(".t-header__count").TextContent);
		Assert.Equal("true", cut.Find("svg").GetAttribute("aria-hidden"));
	}

	[Fact]
	public void Empty_cart_has_label_without_count()
	{
		var cut = Render<TacitCartLink>(p => p.Add(c => c.Href, "cart"));

		Assert.False(cut.Find("a").HasAttribute("aria-label"));
		Assert.Equal("Koszyk", cut.Find(".t-header__action-label").TextContent);
		Assert.Empty(cut.FindAll(".t-header__count"));
	}

	[Theory]
	[InlineData(1, "1 pozycja")]
	[InlineData(4, "4 pozycje")]
	[InlineData(5, "5 pozycji")]
	[InlineData(12, "12 pozycji")]
	[InlineData(14, "14 pozycji")]
	[InlineData(21, "21 pozycji")]
	[InlineData(22, "22 pozycje")]
	[InlineData(112, "112 pozycji")]
	public void Polish_plural(int count, string expected) => Assert.Equal(expected, TacitCartLink.PolishCount(count));
}
