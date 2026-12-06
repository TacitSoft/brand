// Odczyt tokenów z tacit-tokens.css i rozwiązywanie ich do wartości hex w danym motywie.
// Dla narzędzi, które potrzebują konkretnych kolorów zamiast var(--tacit-*): Expressive Code
// (adapters/expressive-code.mjs) i sprawdzanie kontrastu (tools/check-contrast.mjs).
// Dzięki temu hex zostaje tylko w tacit-tokens.css (ADR-C-0026).
import { readFileSync } from 'node:fs';

const tokensFile = new URL('../tacit-tokens.css', import.meta.url);

export function loadTokens() {
	const css = readFileSync(tokensFile, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
	// Bierzemy tylko główny blok :root z tokenami (ten z --tacit-brand-navy), bez wariantów @media.
	const block = css.split(/(?=:root\s*\{)/).find((part) => part.includes('--tacit-brand-navy'));
	const tokens = Object.fromEntries([...block.matchAll(/(--tacit-[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

	// resolve('var(--tacit-color-fg)', 'light') -> '#14202F'
	function resolve(value, mode, depth = 0) {
		if (depth > 20) throw new Error(`Cykl w tokenach: ${value}`);
		value = value.trim();
		const ld = value.match(/^light-dark\((.*)\)$/s);
		if (ld) {
			const [light, dark] = splitArgs(ld[1]);
			return resolve(mode === 'light' ? light : dark, mode, depth + 1);
		}
		const v = value.match(/^var\((--[\w-]+)\)$/);
		if (v) {
			if (!(v[1] in tokens)) throw new Error(`Brak tokenu ${v[1]}`);
			return resolve(tokens[v[1]], mode, depth + 1);
		}
		if (/^#[0-9a-f]{6}$/i.test(value)) return value.toUpperCase();
		throw new Error(`Nieobsługiwana wartość: ${value}`);
	}

	return { tokens, resolve };
}

function splitArgs(s) {
	let level = 0;
	for (let i = 0; i < s.length; i++) {
		if (s[i] === '(') level++;
		else if (s[i] === ')') level--;
		else if (s[i] === ',' && level === 0) return [s.slice(0, i), s.slice(i + 1)];
	}
	throw new Error(`light-dark bez dwóch argumentów: ${s}`);
}
