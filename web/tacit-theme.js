/*
 * Przełącznik motywu Tacit (serwis Blazor).
 *
 * Dołącz w <head> jako zwykły, blokujący skrypt, PRZED arkuszami stylów:
 *     <script src="tacit-theme.js"></script>
 * Musi się wykonać przed pierwszym malowaniem strony, inaczej przy wybranym motywie innym niż systemowy
 * strona mignie w złych kolorach. Nie dawaj mu defer ani async.
 *
 * Wybór: "light" | "dark" | "system". "system" usuwa atrybut data-theme i zostawia decyzję CSS-owi
 * (prefers-color-scheme), więc bez JS strona też ma poprawny motyw, tylko bez ręcznego przełącznika.
 *
 * Serwis, przewodniki Starlight (/docs/) i referencja DocFX (/api/) leżą w jednej domenie (ADR-C-0026, pkt 4),
 * więc dzielą localStorage. Wybór zapisujemy pod kluczami wszystkich trzech narzędzi, żeby użytkownik
 * ustawiał motyw raz. W drugą stronę (zmiana w dokumentacji → serwis) działa tacit-theme-sync.js.
 *
 * Znacznik przełącznika (renderuje go komponent ThemeSwitch.razor z paczki Tacit.Brand):
 *     <div class="t-theme-switch" data-tacit-theme-switch hidden>
 *       <button type="button" class="t-theme-switch__cycle" data-tacit-theme-cycle aria-label="Motyw">…</button>
 *       <div class="t-segmented" role="group" aria-label="Motyw">
 *         <button type="button" data-tacit-theme="light" aria-pressed="false">…Jasny</button>
 *         <button type="button" data-tacit-theme="dark" aria-pressed="false">…Ciemny</button>
 *         <button type="button" data-tacit-theme="system" aria-pressed="false">…Systemowy</button>
 *       </div>
 *     </div>
 * Przełącznik ma atrybut hidden i pokazuje go dopiero ten skrypt, żeby bez JS nie było martwych przycisków.
 * Przycisk data-tacit-theme-cycle (w belce nagłówka) przechodzi po kolei jasny → ciemny → systemowy. Nazwę
 * „Motyw: Jasny” i ikonę (data-current) ustawia mu ten skrypt, a etykiety bierze z przycisków grupy.
 *
 * Przy okazji rozwijane w nagłówku (<details> w .t-header): Escape zamyka otwarte i oddaje fokus jego
 * przyciskowi, a kliknięcie obok zamyka. Język i konto mają wspólne name="t-header",
 * więc otwarte jest najwyżej jedno z nich; menu ☰ nie ma name, bo język siedzi w nim.
 */
(() => {
	const KEYS = {
		tacit: 'tacit-theme',          // "light" | "dark" | "system"
		starlight: 'starlight-theme',  // "light" | "dark" | brak klucza = auto
		docfx: 'theme',                // "light" | "dark" | "auto"
	};
	const VALID = ['light', 'dark', 'system'];
	const root = document.documentElement;

	function storage(fn) {
		try {
			return fn(window.localStorage);
		} catch {
			return null; // tryb prywatny, zablokowane ciasteczka: działamy bez zapamiętywania
		}
	}

	function read() {
		return storage((s) => {
			const own = s.getItem(KEYS.tacit);
			if (VALID.includes(own)) return own;
			// Użytkownik mógł wybrać motyw najpierw w dokumentacji.
			const sl = s.getItem(KEYS.starlight);
			if (sl === 'light' || sl === 'dark') return sl;
			const dfx = s.getItem(KEYS.docfx);
			if (dfx === 'light' || dfx === 'dark') return dfx;
			return null;
		}) ?? 'system';
	}

	function write(pref) {
		storage((s) => {
			s.setItem(KEYS.tacit, pref);
			if (pref === 'system') s.removeItem(KEYS.starlight);
			else s.setItem(KEYS.starlight, pref);
			s.setItem(KEYS.docfx, pref === 'system' ? 'auto' : pref);
		});
	}

	function apply(pref) {
		if (pref === 'light' || pref === 'dark') root.setAttribute('data-theme', pref);
		else root.removeAttribute('data-theme');
		syncSwitches(pref);
	}

	function syncSwitches(pref = read()) {
		for (const sw of document.querySelectorAll('[data-tacit-theme-switch]')) {
			sw.hidden = false;
			for (const btn of sw.querySelectorAll('[data-tacit-theme]')) {
				btn.setAttribute('aria-pressed', String(btn.dataset.tacitTheme === pref));
			}
			const cycle = sw.querySelector('[data-tacit-theme-cycle]');
			if (cycle) {
				const group = sw.querySelector('[role="group"]')?.getAttribute('aria-label') ?? '';
				const label = sw.querySelector(`[data-tacit-theme="${pref}"]`)?.textContent.trim() ?? pref;
				cycle.dataset.current = pref;
				cycle.setAttribute('aria-label', group ? `${group}: ${label}` : label);
				cycle.title = cycle.getAttribute('aria-label');
			}
		}
	}

	// Natychmiast, jeszcze w <head>: ustawia atrybut przed malowaniem.
	apply(read());

	// Delegacja na document: działa też dla przełącznika dorenderowanego później (enhanced navigation).
	document.addEventListener('click', (event) => {
		const cycle = event.target.closest?.('[data-tacit-theme-cycle]');
		const btn = event.target.closest?.('[data-tacit-theme]');
		const pref = cycle ? VALID[(VALID.indexOf(read()) + 1) % VALID.length] : btn?.dataset.tacitTheme;
		if (!VALID.includes(pref)) return;
		write(pref);
		apply(pref);
	});

	// Rozwijane w nagłówku: kliknięcie poza otwartym je zamyka.
	document.addEventListener('click', (event) => {
		for (const details of document.querySelectorAll('.t-header details[open]')) {
			if (!details.contains(event.target)) details.open = false;
		}
	});

	// Escape zamyka najgłębsze otwarte rozwijane i wraca fokusem na jego przycisk, jeśli ten jest widoczny
	// (menu nagłówka od 36em nie ma przycisku).
	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		const open = [...document.querySelectorAll('.t-header details[open]')];
		const details = open.findLast((d) => d.contains(document.activeElement)) ?? open.at(-1);
		if (!details) return;
		details.open = false;
		const summary = details.querySelector(':scope > summary');
		if (summary?.checkVisibility?.() ?? true) summary?.focus();
	});

	// Zmiana w innej karcie tej samej domeny (np. w otwartej dokumentacji).
	window.addEventListener('storage', (event) => {
		if (Object.values(KEYS).includes(event.key)) apply(read());
	});

	function afterLoad() {
		syncSwitches();
		// Blazor enhanced navigation podmienia DOM bez przeładowania strony: przywróć stan przycisków
		// i atrybut na <html> (synchronizacja DOM może go nadpisać wartością z serwera).
		window.Blazor?.addEventListener?.('enhancedload', () => apply(read()));
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afterLoad, { once: true });
	else afterLoad();

	// Tryby interaktywne Blazora (Server, WebAssembly) przy starcie renderują znacznik od nowa, zamiast przejąć
	// ten z prerenderingu: przełącznik wraca z atrybutem hidden i aria-pressed="false", a nie pada ani
	// DOMContentLoaded, ani enhancedload. To samo przy przełączniku dorenderowanym później w obwodzie.
	// Obserwator odsłania i synchronizuje każdy przełącznik, który pojawi się w DOM albo dostanie hidden z powrotem.
	const SWITCH = '[data-tacit-theme-switch]';
	new MutationObserver((mutations) => {
		for (const m of mutations) {
			if (m.type === 'attributes') {
				if (m.target.hidden && m.target.matches(SWITCH)) return syncSwitches();
				continue;
			}
			for (const node of m.addedNodes) {
				if (node.nodeType === Node.ELEMENT_NODE && (node.matches(SWITCH) || node.querySelector(SWITCH))) {
					return syncSwitches();
				}
			}
		}
	}).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
