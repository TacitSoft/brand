using Bunit;
using Xunit;

namespace Tacit.Brand.Tests;

public sealed class HeadTests : BunitContext
{
	[Fact]
	public void Renders_theme_script_first_then_preloads_then_styles_in_order()
	{
		var cut = Render<TacitHead>();

		var order = cut.FindAll("script, link").Select(e => e.TagName == "SCRIPT"
			? "script " + e.GetAttribute("src")
			: e.GetAttribute("rel") + " " + e.GetAttribute("href")).ToList();

		Assert.Equal(
		[
			"script /_content/Tacit.Brand/tacit-theme.js",
			"script /_content/Tacit.Brand/tacit-copy.js",
			"script /_content/Tacit.Brand/tacit-password.js",
			"preload /_content/Tacit.Brand/fonts/newsreader-latin.woff2",
			"preload /_content/Tacit.Brand/fonts/newsreader-latin-ext.woff2",
			"preload /_content/Tacit.Brand/fonts/public-sans-latin.woff2",
			"preload /_content/Tacit.Brand/fonts/public-sans-latin-ext.woff2",
			"stylesheet /_content/Tacit.Brand/tacit-fonts.css",
			"stylesheet /_content/Tacit.Brand/tacit-tokens.css",
			"stylesheet /_content/Tacit.Brand/tacit-site.css",
			"icon /_content/Tacit.Brand/icons/favicon.ico",
			"icon /_content/Tacit.Brand/icons/icon-rounded.svg",
			"apple-touch-icon /_content/Tacit.Brand/icons/icon-rounded-180.png",
		], order);
	}

	[Fact]
	public void Theme_script_blocks_and_copy_and_password_scripts_are_deferred()
	{
		var cut = Render<TacitHead>();

		var scripts = cut.FindAll("script");
		Assert.False(scripts[0].HasAttribute("defer"));
		Assert.False(scripts[0].HasAttribute("async"));
		Assert.True(scripts[1].HasAttribute("defer"));
		Assert.True(scripts[2].HasAttribute("defer"));
	}

	[Fact]
	public void Font_preloads_are_cors_requests_so_the_stylesheet_reuses_them()
	{
		var cut = Render<TacitHead>();

		Assert.All(cut.FindAll("link[rel=preload]"), l =>
		{
			Assert.Equal("font", l.GetAttribute("as"));
			Assert.Equal("font/woff2", l.GetAttribute("type"));
			Assert.True(l.HasAttribute("crossorigin"));
		});
	}

	[Fact]
	public void Parameters_drop_copy_and_password_scripts_preloads_and_icons()
	{
		var cut = Render<TacitHead>(p => p
			.Add(h => h.CopyScript, false)
			.Add(h => h.PasswordScript, false)
			.Add(h => h.PreloadFonts, false)
			.Add(h => h.Icons, false));

		Assert.Single(cut.FindAll("script"));
		Assert.Empty(cut.FindAll("link[rel=preload]"));
		Assert.Empty(cut.FindAll("link[rel~=icon], meta[name=theme-color]"));
		Assert.Equal(3, cut.FindAll("link[rel=stylesheet]").Count);
	}
}
