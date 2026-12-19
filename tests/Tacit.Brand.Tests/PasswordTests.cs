using Bunit;
using Microsoft.AspNetCore.Components;
using Xunit;

namespace Tacit.Brand.Tests;

public sealed class PasswordTests : BunitContext
{
	private static RenderFragment<TacitFieldContext> Password => ctx => b =>
	{
		b.OpenComponent<TacitPassword>(0);
		b.AddAttribute(1, nameof(TacitPassword.ChildContent), (RenderFragment)(c =>
		{
			c.OpenElement(0, "input");
			c.AddAttribute(1, "type", "password");
			c.AddAttribute(2, "class", "t-input");
			c.AddAttribute(3, "name", "Input.Password");
			c.AddAttribute(4, "autocomplete", "current-password");
			c.AddMultipleAttributes(5, ctx.Attributes);
			c.CloseElement();
		}));
		b.CloseComponent();
	};

	[Fact]
	public void Hidden_toggle_with_constant_name_and_decorative_icons()
	{
		var cut = Render<TacitPassword>(p => p
			.Add(c => c.ChildContent, b =>
			{
				b.OpenElement(0, "input");
				b.AddAttribute(1, "type", "password");
				b.CloseElement();
			}));

		var button = cut.Find("div.t-password > input[type=password] + button");
		Assert.Equal("button", button.GetAttribute("type"));
		Assert.Equal("false", button.GetAttribute("aria-pressed"));
		Assert.True(button.HasAttribute("hidden"));
		Assert.True(button.HasAttribute("data-tacit-password"));
		Assert.Equal("Pokaż hasło", button.QuerySelector(".t-visually-hidden")!.TextContent);
		Assert.Equal(2, button.QuerySelectorAll("svg[aria-hidden=true][focusable=false]").Length);
		Assert.NotNull(button.QuerySelector("svg.t-password__show"));
		Assert.NotNull(button.QuerySelector("svg.t-password__hide"));
	}

	[Fact]
	public void Label_is_translatable_and_class_is_kept()
	{
		var cut = Render<TacitPassword>(p => p
			.Add(c => c.ShowPasswordLabel, "Show password")
			.AddUnmatched("class", "login-password")
			.Add(c => c.ChildContent, b => b.AddMarkupContent(0, "<input type=\"password\">")));

		Assert.Equal(["t-password", "login-password"], cut.Find("div").ClassList.ToArray());
		Assert.Equal("Show password", cut.Find("button .t-visually-hidden").TextContent);
	}

	[Fact]
	public void Inside_field_the_control_keeps_label_hint_and_autocomplete()
	{
		var cut = Render<TacitField>(p => p
			.Add(f => f.Id, "password")
			.Add(f => f.Label, "Hasło")
			.Add(f => f.Error, "Nieprawidłowe hasło.")
			.Add(f => f.ChildContent, Password));

		var input = cut.Find(".t-password > input");
		Assert.Equal("password", cut.Find("label").GetAttribute("for"));
		Assert.Equal("password", input.Id);
		Assert.Equal("password-error", input.GetAttribute("aria-describedby"));
		Assert.Equal("true", input.GetAttribute("aria-invalid"));
		Assert.Equal("current-password", input.GetAttribute("autocomplete"));
		Assert.Equal("Input.Password", input.GetAttribute("name"));
	}
}
