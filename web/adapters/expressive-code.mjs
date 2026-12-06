// Bloki kodu Starlight (Expressive Code) w palecie Tacit: kolorowanie składni z tokenów --tacit-color-syntax-*
// i ramka jak TacitCode z Figmy: pasek z nazwą języka oddzielony cienką linią i stały przycisk „Kopiuj”
// z ikoną i napisem w języku strony. Polecenie powłoki w jednej linii wygląda jak TacitCommand: bez paska,
// z przyciskiem w tej samej linii. Style tych elementów są w adapters/starlight.css.
//
// astro.config.mjs:
//   import { tacitExpressiveCode } from '@tacitsoft/brand/adapters/expressive-code.mjs';
//   starlight({ expressiveCode: tacitExpressiveCode(), ... })
//
// Expressive Code przelicza kolory motywu (kontrast, rozjaśnianie), więc potrzebuje wartości hex, a nie var().
// Bierzemy je z tacit-tokens.css przez resolve-tokens.mjs, żeby hex był tylko tam. Tło bloku różni się
// między motywami (--tacit-color-code-bg), więc motyw Expressive Code dostaje jaśniejsze z teł (gorszy przypadek
// dla kontrastu), a właściwe tło ustawia adapters/starlight.css przez zmienne --ec-*.
import { loadTokens } from './resolve-tokens.mjs';

// Zakresy TextMate dla ról palety. Węższy zakres wygrywa z szerszym, więc np. keyword.operator trafia
// do interpunkcji, a punctuation.definition.string do literałów.
const scopes = {
	keyword: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'constant.language', 'variable.language'],
	type: ['entity.name.type', 'entity.name.class', 'entity.name.interface', 'entity.name.struct', 'entity.other.inherited-class', 'support.type', 'support.class'],
	literal: ['string', 'constant.numeric', 'constant.character', 'punctuation.definition.string', 'string.quoted', 'markup.inline.raw'],
	comment: ['comment', 'punctuation.definition.comment'],
	punctuation: ['punctuation', 'keyword.operator', 'meta.brace'],
};

// Nazwa języka w pasku. Języki spoza listy dostają kod języka wielkimi literami, a zwykły tekst nie ma nazwy.
const languageNames = {
	cs: 'C#', csharp: 'C#', 'c#': 'C#', fs: 'F#', fsharp: 'F#', vb: 'VB',
	razor: 'Razor', cshtml: 'Razor', xml: 'XML', json: 'JSON', jsonc: 'JSON', yaml: 'YAML', yml: 'YAML',
	html: 'HTML', css: 'CSS', js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript',
	sql: 'SQL', http: 'HTTP', md: 'Markdown', markdown: 'Markdown',
	bash: 'Bash', sh: 'Shell', shell: 'Shell', zsh: 'Shell', console: 'Shell',
	powershell: 'PowerShell', ps1: 'PowerShell', pwsh: 'PowerShell', cmd: 'CMD',
	text: '', txt: '', plaintext: '', plain: '',
};

const shellLanguages = new Set(['bash', 'sh', 'shell', 'zsh', 'console', 'powershell', 'ps1', 'pwsh', 'cmd']);

// Napis na przycisku przed i po skopiowaniu, jak w TacitCode (Copied=No/Yes). Języki z ADR-C-0026.
const copyLabels = {
	en: ['Copy', 'Copied'],
	pl: ['Kopiuj', 'Skopiowano'],
	de: ['Kopieren', 'Kopiert'],
	fr: ['Copier', 'Copié'],
};

function findElement(node, predicate) {
	if (node.type === 'element' && predicate(node)) return node;
	for (const child of node.children ?? []) {
		const found = findElement(child, predicate);
		if (found) return found;
	}
	return null;
}

const hasClass = (node, name) => (node.properties?.className ?? []).includes(name);
const span = (className, text) => ({ type: 'element', tagName: 'span', properties: { className: [className] }, children: [{ type: 'text', value: text }] });

// Dokłada do ramki z wtyczki frames nazwę języka i napis na przycisku kopiowania. Działa po wtyczce frames,
// bo wtyczki użytkownika Starlight dopisuje za wbudowanymi.
const tacitFrames = {
	name: 'tacit-frames',
	hooks: {
		postprocessRenderedBlock({ codeBlock, renderData, locale }) {
			const figure = findElement(renderData.blockAst, (n) => n.tagName === 'figure' && hasClass(n, 'frame'));
			if (!figure) return;
			const language = codeBlock.language.toLowerCase();
			const isCommand = shellLanguages.has(language) && codeBlock.getLines().length === 1 && !codeBlock.props.title;
			figure.properties.className.push(isCommand ? 'tacit-command' : 'tacit-code');

			const header = findElement(figure, (n) => n.tagName === 'figcaption' && hasClass(n, 'header'));
			const hasTitle = header && findElement(header, (n) => hasClass(n, 'title') && n.children.length > 0);
			const name = languageNames[language] ?? language.toUpperCase();
			if (header && !isCommand && !hasTitle && name) header.children.unshift(span('tacit-code__lang', name));

			const button = findElement(figure, (n) => n.tagName === 'button' && n.properties?.dataCode !== undefined);
			if (button) {
				const [copy, copied] = copyLabels[locale.split('-')[0]] ?? copyLabels.en;
				button.children.push(span('tacit-copy__label', copy), span('tacit-copy__copied', copied));
			}
		},
	},
};

export function tacitExpressiveCode() {
	const { resolve } = loadTokens();
	const color = (name) => resolve(`var(--tacit-color-${name})`, 'light');

	const theme = {
		name: 'tacit',
		type: 'dark',
		colors: {
			'editor.background': color('code-bg'),
			'editor.foreground': color('code-fg'),
		},
		tokenColors: [
			{ scope: scopes.keyword, settings: { foreground: color('syntax-keyword') } },
			{ scope: scopes.type, settings: { foreground: color('syntax-type') } },
			{ scope: scopes.literal, settings: { foreground: color('syntax-literal') } },
			{ scope: scopes.comment, settings: { foreground: color('syntax-comment'), fontStyle: 'italic' } },
			{ scope: scopes.punctuation, settings: { foreground: color('syntax-punctuation') } },
		],
	};

	return {
		themes: [theme],
		plugins: [tacitFrames],
		// Bez ramki terminala (kropki, pasek tytułu): blok powłoki to zwykły blok kodu albo TacitCommand.
		defaultProps: { frame: 'code' },
		styleOverrides: {
			borderRadius: 'var(--tacit-radius)',
			borderWidth: '0px',
			codeFontFamily: 'var(--tacit-font-mono)',
			uiFontFamily: 'var(--tacit-font-sans)',
			codePaddingBlock: 'var(--tacit-space-4)',
			codePaddingInline: 'var(--tacit-space-4)',
			frames: {
				frameBoxShadowCssValue: 'none',
				editorTabBarBackground: color('code-bg'),
				terminalTitlebarBackground: color('code-bg'),
				editorTabBarBorderColor: 'transparent',
				editorTabBarBorderBottomColor: 'rgb(255 255 255 / 0.12)',
				editorActiveTabBorderColor: 'transparent',
				editorActiveTabIndicatorTopColor: 'transparent',
				editorActiveTabIndicatorBottomColor: 'transparent',
				editorActiveTabForeground: color('code-muted'),
				terminalTitlebarForeground: color('code-muted'),
				terminalTitlebarBorderBottomColor: 'rgb(255 255 255 / 0.12)',
				inlineButtonForeground: color('code-fg'),
				inlineButtonBorder: 'rgb(255 255 255 / 0.35)',
				inlineButtonBorderOpacity: '1',
				tooltipSuccessBackground: color('success'),
				tooltipSuccessForeground: color('code-fg'),
			},
		},
	};
}
