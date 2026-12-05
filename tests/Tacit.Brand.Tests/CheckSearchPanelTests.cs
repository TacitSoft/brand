using System.ComponentModel.DataAnnotations;
using Bunit;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Forms;
using Xunit;

namespace Tacit.Brand.Tests;

public sealed class CheckTests : BunitContext
{
	private static RenderFragment<TacitFieldContext> Checkbox => ctx => b =>
	{
		b.OpenElement(0, "input");
		b.AddAttribute(1, "type", "checkbox");
		b.AddMultipleAttributes(2, ctx.Attributes);
		b.CloseElement();
	};

	[Fact]
	public void Puts_control_inside_label_with_hint_and_error_described()
	{
		var cut = Render<TacitCheck>(p => p
			.Add(c => c.Id, "consent")
			.Add(c => c.Label, "Wymagaj zgody")
			.Add(c => c.Hint, "Ekran zgody przy pierwszym logowaniu.")
			.Add(c => c.Error, "Zaznacz pole.")
			.Add(c => c.Required, true)
			.Add(c => c.ChildContent, Checkbox));

		cut.MarkupMatches(
			"""
			<div class="t-field t-field--check">
			  <label class="t-check" for="consent" data-required>
			    <input type="checkbox" id="consent" aria-describedby="consent-hint consent-error" aria-required="true" aria-invalid="true">
			    <span class="t-check__text">Wymagaj zgody</span>
			  </label>
			  <span class="t-hint" id="consent-hint">Ekran zgody przy pierwszym logowaniu.</span>
			  <span class="t-error" id="consent-error">Zaznacz pole.</span>
			</div>
			""");
	}

	[Fact]
	public void Takes_label_and_validation_from_edit_context()
	{
		var model = new ConsentModel();
		var context = new EditContext(model);
		var store = new ValidationMessageStore(context);

		var cut = Render<CascadingValue<EditContext>>(p => p
			.Add(c => c.Value, context)
			.AddChildContent<TacitCheck>(c => c
				.Add(f => f.For, () => model.Accepted)
				.Add(f => f.ChildContent, Checkbox)));

		Assert.Equal("Akceptuję regulamin", cut.Find(".t-check__text").TextContent);
		Assert.Equal("consentmodel-accepted", cut.Find("input").Id);

		cut.InvokeAsync(() =>
		{
			store.Add(context.Field(nameof(ConsentModel.Accepted)), "Zaakceptuj regulamin.");
			context.NotifyValidationStateChanged();
		});

		Assert.Equal("true", cut.Find("input").GetAttribute("aria-invalid"));
		Assert.Equal("Zaakceptuj regulamin.", cut.Find("#consentmodel-accepted-error").TextContent);
	}

	private sealed class ConsentModel
	{
		[Display(Name = "Akceptuję regulamin")]
		public bool Accepted { get; set; }
	}
}

public sealed class SearchTests : BunitContext
{
	[Fact]
	public void Has_hidden_label_decorative_icon_and_search_input()
	{
		var cut = Render<TacitSearch>(p => p
			.Add(s => s.Label, "Szukaj klienta")
			.Add(s => s.Name, "q")
			.Add(s => s.Value, "portal"));

		var label = cut.Find("label.t-search");
		Assert.Equal("Szukaj klienta", label.QuerySelector(".t-visually-hidden")!.TextContent);
		Assert.Equal("true", label.QuerySelector("svg")!.GetAttribute("aria-hidden"));
		var input = cut.Find("input");
		Assert.Equal("search", input.GetAttribute("type"));
		Assert.Equal("q", input.GetAttribute("name"));
		Assert.Equal("portal", input.GetAttribute("value"));
		Assert.Equal("Szukaj klienta", input.GetAttribute("placeholder"));
	}

	[Fact]
	public void Input_updates_bound_value()
	{
		string? value = null;
		var cut = Render<TacitSearch>(p => p
			.Add(s => s.Label, "Szukaj")
			.Add(s => s.ValueChanged, v => value = v));

		cut.Find("input").Input("abc");

		Assert.Equal("abc", value);
	}
}

public sealed class PanelTests : BunitContext
{
	[Fact]
	public void Renders_title_heading_at_given_level_and_content()
	{
		var cut = Render<TacitPanel>(p => p
			.Add(c => c.Title, "Szczegóły")
			.Add(c => c.HeadingLevel, 2)
			.AddChildContent("<p>Treść</p>"));

		cut.MarkupMatches("""<div class="t-panel"><h2>Szczegóły</h2><p>Treść</p></div>""");
	}

	[Fact]
	public void Skips_heading_without_title_and_rejects_bad_level()
	{
		var cut = Render<TacitPanel>(p => p.AddChildContent("<p>Treść</p>"));
		cut.MarkupMatches("""<div class="t-panel"><p>Treść</p></div>""");

		Assert.Throws<ArgumentOutOfRangeException>(() => Render<TacitPanel>(p => p.Add(c => c.HeadingLevel, 1)));
	}
}
