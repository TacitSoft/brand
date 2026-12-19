/*
 * „Pokaż hasło”: przycisk w polu hasła (.t-password, komponent TacitPassword.razor) przełącza type kontrolki
 * między password i text.
 *
 * Dołącz raz w <head>, z defer (robi to TacitHead):
 *     <script src="tacit-password.js" defer></script>
 *
 * Znacznik (renderuje go TacitPassword.razor):
 *     <div class="t-password">
 *       <input type="password" class="t-input" autocomplete="current-password" …>
 *       <button type="button" class="t-password__toggle" aria-pressed="false" data-tacit-password hidden>
 *         <svg class="t-password__show" aria-hidden="true">…</svg><svg class="t-password__hide" aria-hidden="true">…</svg>
 *         <span class="t-visually-hidden">Pokaż hasło</span>
 *       </button>
 *     </div>
 * Nazwa przycisku się nie zmienia, stan niesie aria-pressed. Po kliknięciu myszą albo dotyku fokus wraca do pola
 * z kursorem tam, gdzie był, żeby można było pisać dalej. Z klawiatury (Spacja, Enter) fokus zostaje na przycisku,
 * żeby czytnik ekranu ogłosił nowy stan („Pokaż hasło, przełącznik, wciśnięty”). Przycisk ma atrybut hidden i pokazuje go dopiero ten skrypt, żeby bez JS nie było martwego
 * przycisku. Przy wysyłaniu formularza każde odsłonięte pole wraca do type="password", żeby przeglądarka nie
 * zapamiętała hasła jako zwykłego tekstu (także w formularzu z enhanced navigation Blazora).
 */
(() => {
	const BUTTON = '[data-tacit-password]';

	const input = (btn) => btn.closest('.t-password')?.querySelector('input');

	function set(btn, visible, focusField = false) {
		const field = input(btn);
		if (!field) return;
		// Zmiana type może wyzerować kursor, więc zapamiętujemy go przed zmianą.
		const { selectionStart: start, selectionEnd: end, selectionDirection: direction } = field;
		field.type = visible ? 'text' : 'password';
		btn.setAttribute('aria-pressed', String(visible));
		if (focusField) {
			field.focus();
			if (start !== null) field.setSelectionRange(start, end, direction ?? 'none');
		}
	}

	// Odsłania przyciski i zgrywa aria-pressed z polem: tryby interaktywne Blazora mogą wyrenderować przycisk
	// od nowa (hidden, aria-pressed="false") przy polu, które zostało odsłonięte.
	function reveal() {
		for (const btn of document.querySelectorAll(BUTTON)) {
			btn.hidden = false;
			btn.setAttribute('aria-pressed', String(input(btn)?.type === 'text'));
		}
	}

	// Delegacja na document: działa też dla pól dorenderowanych później (enhanced navigation, tryby interaktywne).
	document.addEventListener('click', (event) => {
		const btn = event.target.closest?.(BUTTON);
		// detail = 0 przy aktywacji klawiaturą; wtedy fokus zostaje na przycisku.
		if (btn) set(btn, btn.getAttribute('aria-pressed') !== 'true', event.detail > 0);
	});

	// Faza przechwytywania: przed obsługą wysyłania przez Blazora i zanim przeglądarka zapamięta formularz.
	document.addEventListener('submit', (event) => {
		for (const btn of event.target.querySelectorAll?.(BUTTON) ?? []) set(btn, false);
	}, true);

	reveal();
	window.Blazor?.addEventListener?.('enhancedload', reveal);

	new MutationObserver((mutations) => {
		for (const m of mutations) {
			if (m.type === 'attributes') {
				if (m.target.hidden && m.target.matches(BUTTON)) return reveal();
				continue;
			}
			for (const node of m.addedNodes) {
				if (node.nodeType === Node.ELEMENT_NODE && (node.matches(BUTTON) || node.querySelector(BUTTON))) {
					return reveal();
				}
			}
		}
	}).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
