using Bunit;
using Microsoft.AspNetCore.Components;
using Xunit;

namespace Tacit.Brand.Tests;

public sealed class FieldsetTests : BunitContext
{
	private static RenderFragment Options => b =>
	{
		b.OpenElement(0, "input");
		b.AddAttribute(1, "type", "radio");
		b.AddAttribute(2, "name", "kind");
		b.CloseElement();
	};

	[Fact]
	public void Describes_group_with_hint_and_error_under_legend()
	{
		var cut = Render<TacitFieldset>(p => p
			.Add(f => f.Id, "kind")
			.Add(f => f.Legend, "Rodzaj zakupu")
			.Add(f => f.Hint, "Można zmienić przy odnowieniu.")
			.Add(f => f.Error, "Wybierz rodzaj zakupu.")
			.Add(f => f.Required, true)
			.Add(f => f.ChildContent, Options));

		cut.MarkupMatches(
			"""
			<fieldset class="t-fieldset" id="kind" aria-describedby="kind-hint kind-error" aria-invalid="true" tabindex="-1">
			  <legend data-required>Rodzaj zakupu</legend>
			  <span class="t-hint" id="kind-hint">Można zmienić przy odnowieniu.</span>
			  <span class="t-error" id="kind-error">Wybierz rodzaj zakupu.</span>
			  <input type="radio" name="kind">
			</fieldset>
			""");
	}

	[Fact]
	public void Plain_group_has_only_legend_and_options()
	{
		var cut = Render<TacitFieldset>(p => p
			.Add(f => f.Legend, "Wersja")
			.Add(f => f.ChildContent, Options));

		cut.MarkupMatches(
			"""
			<fieldset class="t-fieldset">
			  <legend>Wersja</legend>
			  <input type="radio" name="kind">
			</fieldset>
			""");
	}

	[Fact]
	public void Small_keeps_user_class_and_hint_id_without_id()
	{
		var cut = Render<TacitFieldset>(p => p
			.Add(f => f.Legend, "Zakresy")
			.Add(f => f.Hint, "Odznacz, czego nie chcesz udostępnić.")
			.Add(f => f.Small, true)
			.AddUnmatched("class", "consent-scopes")
			.Add(f => f.ChildContent, Options));

		var fieldset = cut.Find("fieldset");
		Assert.Equal(["t-fieldset", "t-fieldset--small", "consent-scopes"], fieldset.ClassList.ToArray());
		Assert.Equal("fieldset-Zakresy-hint", fieldset.GetAttribute("aria-describedby"));
		Assert.Equal("fieldset-Zakresy-hint", cut.Find(".t-hint").Id);
		Assert.False(fieldset.HasAttribute("tabindex"));
	}

	[Fact]
	public void Requires_legend()
	{
		var error = Assert.Throws<InvalidOperationException>(() =>
			Render<TacitFieldset>(p => p.Add(f => f.ChildContent, Options)));

		Assert.Contains("Legend", error.Message);
	}

	[Fact]
	public void Takes_legend_from_display_and_error_from_validation_with_summary_link()
	{
		var cut = Render<FieldsetForm>();

		var fieldset = cut.Find("fieldset");
		Assert.Equal("kindmodel-kind", fieldset.Id);
		Assert.Equal("Rodzaj zakupu", cut.Find("legend").TextContent);
		Assert.Equal("kindmodel-kind-hint", fieldset.GetAttribute("aria-describedby"));
		Assert.False(fieldset.HasAttribute("aria-invalid"));

		cut.Find("form").Submit();

		fieldset = cut.Find("fieldset");
		Assert.Equal("true", fieldset.GetAttribute("aria-invalid"));
		Assert.Equal("-1", fieldset.GetAttribute("tabindex"));
		Assert.Equal("kindmodel-kind-hint kindmodel-kind-error", fieldset.GetAttribute("aria-describedby"));
		Assert.Equal("Wybierz rodzaj zakupu.", cut.Find("#kindmodel-kind-error").TextContent);
		Assert.Equal("/#kindmodel-kind", cut.Find(".validation-errors a").GetAttribute("href"));
		Assert.False(cut.Instance.Submitted);

		cut.Find("#kind-yearly").Change("yearly");
		cut.Find("form").Submit();

		Assert.True(cut.Instance.Submitted);
		Assert.Empty(cut.FindAll(".t-fieldset .t-error"));
	}
}
