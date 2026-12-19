// Sprawdza kontrast par kolorów z tacit-tokens.css w obu motywach według WCAG 2.2.
// Uruchom po każdej zmianie koloru:   node web/tools/check-contrast.mjs
// Kończy się kodem 1, gdy któraś para nie spełnia progu, więc nadaje się do CI.
import { loadTokens } from '../adapters/resolve-tokens.mjs';

const { resolve } = loadTokens();

function luminance(hex) {
	const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
		.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
}

const TEXT = 4.5; // WCAG 1.4.3: zwykły tekst
const UI = 3; // WCAG 1.4.11: elementy interfejsu, fokus, ikony niosące informację

// [kolor pierwszego planu, tło, próg, opis]
const pairs = [
	['fg', 'bg', TEXT, 'tekst na tle strony'],
	['fg', 'surface', TEXT, 'tekst na karcie'],
	['fg', 'surface-sunken', TEXT, 'tekst na tle zagłębionym'],
	['fg-muted', 'bg', TEXT, 'tekst pomocniczy na tle strony'],
	['fg-muted', 'surface', TEXT, 'tekst pomocniczy na karcie'],
	['fg-muted', 'surface-sunken', TEXT, 'tekst pomocniczy na tle zagłębionym'],
	['link', 'bg', TEXT, 'link na tle strony'],
	['link', 'surface', TEXT, 'link na karcie'],
	['link-hover', 'surface', TEXT, 'link po najechaniu'],
	['on-primary', 'primary', TEXT, 'przycisk główny'],
	['on-primary', 'primary-hover', TEXT, 'przycisk główny po najechaniu'],
	['on-primary-soft', 'primary-soft', TEXT, 'tag, odznaka, zaznaczony filtr'],
	['fg', 'primary-soft', TEXT, 'tytuł i cena zaznaczonego kafelka'],
	['fg-muted', 'primary-soft', TEXT, 'opis zaznaczonego kafelka'],
	['on-primary-soft', 'surface', TEXT, 'tag w zaznaczonym kafelku'],
	['accent-text', 'surface', TEXT, 'tekst akcentu na karcie'],
	['accent-text', 'accent-soft', TEXT, 'odznaka „Nowość”'],
	['success', 'surface', TEXT, 'tekst sukcesu'],
	['success', 'success-soft', TEXT, 'komunikat sukcesu'],
	['danger', 'surface', TEXT, 'komunikat błędu pod polem'],
	['danger', 'bg', TEXT, 'komunikat błędu na tle strony'],
	['danger', 'danger-soft', TEXT, 'komunikat błędu w ramce'],
	['fg', 'danger-soft', TEXT, 'tekst w ramce błędu'],
	['surface', 'danger', TEXT, 'przycisk niebezpieczny'],
	['warning', 'warning-soft', TEXT, 'komunikat ostrzeżenia'],
	['fg', 'success-soft', TEXT, 'tekst w komunikacie sukcesu'],
	['fg', 'warning-soft', TEXT, 'tekst w komunikacie ostrzeżenia'],
	['info', 'info-soft', TEXT, 'komunikat informacyjny'],
	['fg', 'info-soft', TEXT, 'tekst w komunikacie'],
	['code-fg', 'code-bg', TEXT, 'blok kodu'],
	['code-muted', 'code-bg', TEXT, 'nazwa języka nad blokiem kodu'],
	['syntax-keyword', 'code-bg', TEXT, 'słowo kluczowe w bloku kodu'],
	['syntax-type', 'code-bg', TEXT, 'nazwa typu w bloku kodu'],
	['syntax-literal', 'code-bg', TEXT, 'tekst i liczba w bloku kodu'],
	['syntax-comment', 'code-bg', TEXT, 'komentarz w bloku kodu'],
	['syntax-punctuation', 'code-bg', TEXT, 'interpunkcja w bloku kodu'],
	['fg', 'code-inline-bg', TEXT, 'kod w tekście'],
	['fg', 'selection', TEXT, 'zaznaczony tekst'],
	['line-strong', 'surface', UI, 'ramka pola formularza na karcie'],
	['line-strong', 'bg', UI, 'ramka pola formularza na tle strony'],
	['focus', 'bg', UI, 'pierścień fokusu na tle strony'],
	['focus', 'surface', UI, 'pierścień fokusu na karcie'],
	['primary', 'bg', UI, 'krawędź przycisku głównego'],
	['primary', 'surface', UI, 'ramka zaznaczonego kafelka'],
	['primary', 'primary-soft', UI, 'kontrolka w zaznaczonym kafelku'],
	['danger', 'surface', UI, 'czerwona ramka błędnego pola'],
];

// Nagłówek jest ciemny w obu motywach (color-scheme: dark), więc liczymy go raz, w wariancie ciemnym.
const headerPairs = [
	['header-fg', 'header-bg', TEXT, 'nazwa i aktywny link w nagłówku'],
	['header-muted', 'header-bg', TEXT, 'linki w nagłówku'],
	['header-accent', 'header-bg', UI, 'znacznik aktywnej sekcji'],
	['header-bg', 'header-accent', TEXT, 'liczba pozycji w koszyku'],
	['focus', 'header-bg', UI, 'fokus w nagłówku'],
	['on-primary', 'primary', TEXT, 'wybrany przycisk przełącznika w nagłówku'],
	['primary', 'header-bg', UI, 'tło wybranego przycisku przełącznika na granacie'],
];

let failures = 0;
function check(mode, list, label = mode) {
	console.log(`\n${label}`);
	for (const [fg, bg, min, what] of list) {
		const a = resolve(`var(--tacit-color-${fg})`, mode);
		const b = resolve(`var(--tacit-color-${bg})`, mode);
		const ratio = contrast(a, b);
		const ok = ratio >= min;
		if (!ok) failures++;
		console.log(`${ok ? 'OK  ' : 'BŁĄD'} ${ratio.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} na ${bg}  ${a}/${b}  ${what}`);
	}
}

check('light', pairs, 'Motyw jasny');
check('dark', pairs, 'Motyw ciemny');
check('dark', headerPairs, 'Nagłówek (oba motywy)');

console.log(failures ? `\n${failures} par poniżej progu WCAG.` : '\nWszystkie pary spełniają WCAG 2.2 AA.');
process.exitCode = failures ? 1 : 0;
