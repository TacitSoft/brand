namespace Tacit.Brand;

/// <summary>Składanie atrybutu class: klasy komponentu plus klasa podana przez użytkownika.</summary>
internal static class Css
{
	public static string Join(params string?[] classes) =>
		string.Join(' ', classes.Where(c => !string.IsNullOrWhiteSpace(c)));

	/// <summary>Klasa z atrybutów przekazanych komponentowi (class="…"), żeby nie nadpisała klas .t-*.</summary>
	public static string? From(IReadOnlyDictionary<string, object>? attributes) =>
		attributes is not null && attributes.TryGetValue("class", out var value) ? Convert.ToString(value) : null;

	/// <summary>
	/// Identyfikator kontrolki z nazwy pola i wartości („edition-client”). Litery i cyfry zostają, wielkość liter też.
	/// Inny znak staje się kodem „_” i czterech cyfr szesnastkowych („a.b” → „a_002eb”), bo spacja rozdziela
	/// identyfikatory w aria-describedby. Łącznik zostaje w wartości, a w nazwie jest kodowany, więc pierwszy łącznik
	/// oddziela nazwę od wartości. Różne pary dają zawsze różne identyfikatory, inaczej etykieta jednej opcji
	/// wskazywałaby drugą („a.b” i „a-b”, „A” i „a”).
	/// </summary>
	public static string Id(string name, string? value) =>
		string.IsNullOrEmpty(value) ? Encode(name, keepHyphen: false) : $"{Encode(name, keepHyphen: false)}-{Encode(value, keepHyphen: true)}";

	private static string Encode(string text, bool keepHyphen) =>
		string.Concat(text.Select(c => char.IsLetterOrDigit(c) || (keepHyphen && c == '-')
			? c.ToString()
			: $"_{(int)c:x4}"));
}
