using Microsoft.AspNetCore.Components.Routing;

namespace Tacit.Brand;

/// <summary>Wariant przycisku <see cref="TacitButton"/>.</summary>
public enum TacitButtonVariant
{
	/// <summary>Drugorzędny: obramowany, tło powierzchni.</summary>
	Default,

	/// <summary>Główna akcja strony. Najwyżej jeden na widok.</summary>
	Primary,

	/// <summary>Tekstowy, bez ramki.</summary>
	Ghost,

	/// <summary>Akcja nieodwracalna, np. usunięcie.</summary>
	Danger,
}

/// <summary>Ton komunikatu <see cref="TacitCallout"/>.</summary>
public enum TacitTone
{
	Info,
	Success,
	Warning,
	Danger,
}

/// <summary>Ton odznaki <see cref="TacitBadge"/>.</summary>
public enum TacitBadgeTone
{
	/// <summary>Zwykła etykieta stanu (np. „poufny”).</summary>
	Default,

	/// <summary>Wyróżnienie: nowość, wersja zapoznawcza.</summary>
	Accent,

	/// <summary>Stan aktywny, poprawny.</summary>
	Success,

	/// <summary>Wycofany, zablokowany: obramowanie zamiast tła.</summary>
	Danger,
}

/// <summary>Czy komunikat jest regionem na żywo, który czytnik ekranu ogłasza po zmianie treści.</summary>
public enum TacitLive
{
	/// <summary>Zwykły komunikat, obecny od wczytania strony.</summary>
	None,

	/// <summary>role="status": ogłoszenie po zakończeniu bieżącej wypowiedzi czytnika (wynik zapisu, liczba wyników).</summary>
	Polite,

	/// <summary>role="alert": ogłoszenie od razu. Tylko dla błędów, które przerywają pracę.</summary>
	Assertive,
}

/// <summary>Pozycja okruszków. Ostatnia pozycja listy to bieżąca strona i jej adres jest pomijany.</summary>
/// <param name="Text">Tekst pozycji.</param>
/// <param name="Href">Adres, null dla pozycji bez linku.</param>
public sealed record TacitBreadcrumb(string Text, string? Href = null);

/// <summary>
/// Pozycja menu obszaru <see cref="TacitNav"/>. Pola odpowiadają pozycji z <c>ModuleNavigationBuilder</c>
/// (Tacit.Modulus.Blazor) bez obszaru, kolejności i polityki: te rozstrzyga ten, kto buduje listę.
/// </summary>
/// <param name="Title">Tytuł widoczny w menu.</param>
/// <param name="Href">Adres strony, względny do <c>&lt;base href&gt;</c>.</param>
/// <param name="Group">Grupa w menu, null dla pozycji bez grupy (na górze menu).</param>
/// <param name="Match">Kiedy pozycja jest bieżąca. Dla strony głównej obszaru użyj <see cref="NavLinkMatch.All"/>.</param>
public sealed record TacitNavItem(string Title, string Href, string? Group = null, NavLinkMatch Match = NavLinkMatch.Prefix);

/// <summary>Link nawigacji głównej w <see cref="TacitHeader"/> albo w stopce <see cref="TacitFooter"/>.</summary>
/// <param name="Text">Tekst linku.</param>
/// <param name="Href">Adres, względny do <c>&lt;base href&gt;</c> albo bezwzględny.</param>
/// <param name="Match">Kiedy link w nagłówku jest bieżący. Dla strony głównej użyj <see cref="NavLinkMatch.All"/>.</param>
public sealed record TacitLink(string Text, string Href, NavLinkMatch Match = NavLinkMatch.Prefix);

/// <summary>Filtr w <see cref="TacitChips"/>.</summary>
/// <param name="Text">Etykieta: jedno, dwa słowa („Biblioteki”).</param>
/// <param name="Value">Wartość filtra, null dla „Wszystko”.</param>
/// <param name="Count">Liczba wyników po wybraniu filtra. Podaj przy wszystkich filtrach w grupie albo przy żadnym.</param>
/// <param name="Href">Własny adres filtra, gdy nie wystarcza <c>QueryParameter</c>.</param>
public sealed record TacitChip(string Text, string? Value, int? Count = null, string? Href = null);

/// <summary>Język w <see cref="TacitLanguageSwitch"/>.</summary>
/// <param name="Code">Kod języka (BCP 47, np. „pl”, „en”), trafia do lang i hreflang.</param>
/// <param name="Href">Adres tej samej strony w tym języku.</param>
/// <param name="Text">Nazwa na liście, domyślnie nazwa języka w nim samym z CultureInfo („Polski”, „English”).</param>
public sealed record TacitLanguage(string Code, string Href, string? Text = null);

/// <summary>Rodzaj kafelka <see cref="TacitChoice"/>.</summary>
public enum TacitChoiceType
{
	/// <summary>Jedna opcja z grupy, np. wersja biblioteki.</summary>
	Radio,

	/// <summary>Niezależny dodatek, zaznaczany osobno.</summary>
	Check,
}

/// <summary>Poziom pozycji koszyka <see cref="TacitCartLine"/>.</summary>
public enum TacitCartLineLevel
{
	/// <summary>Samodzielna pozycja, np. wersja biblioteki.</summary>
	Item,

	/// <summary>Dodatek do pozycji nad nim, z wcięciem.</summary>
	AddOn,
}

/// <summary>Wiersz podsumowania <see cref="TacitOrderSummary"/>.</summary>
/// <param name="Text">Etykieta („Wartość netto”, „VAT 23%”).</param>
/// <param name="Amount">Kwota sformatowana w kulturze strony.</param>
public sealed record TacitOrderLine(string Text, string Amount);
