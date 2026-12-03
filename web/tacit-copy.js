/*
 * Kopiowanie kodu do schowka: przycisk „Kopiuj” w bloku kodu (.t-code, komponent TacitCode.razor)
 * i w poleceniu (.t-command).
 *
 * Dołącz raz w <head>, z defer (w przeciwieństwie do tacit-theme.js nie musi blokować malowania):
 *     <script src="tacit-copy.js" defer></script>
 *
 * Znacznik (renderuje go TacitCode.razor):
 *     <button type="button" class="t-btn t-btn--sm" data-tacit-copy hidden
 *             data-tacit-copied="Skopiowano" data-tacit-selected="Zaznaczono kod, skopiuj go skrótem Ctrl+C">
 *       <svg aria-hidden="true" focusable="false">…</svg><span data-tacit-copy-label>Kopiuj</span>
 *     </button>
 *     <span class="t-visually-hidden" role="status" data-tacit-copy-status></span>
 * Kopiowany jest tekst elementu <code> w najbliższym .t-code albo .t-command; data-tacit-copy="id" wskazuje
 * inny element. Przycisk ma atrybut hidden i pokazuje go dopiero ten skrypt, żeby bez JS nie było martwych
 * przycisków. Komunikat trafia do regionu role="status" w tym samym bloku. Region musi być w znaczniku przed
 * kliknięciem, inaczej czytnik ekranu nic nie powie (WCAG 4.1.3).
 * Gdy schowek jest niedostępny (strona po http, brak zgody przeglądarki), skrypt zaznacza kod, żeby dało się
 * go skopiować klawiaturą, i mówi o tym w komunikacie.
 */
(() => {
	const BUTTON = '[data-tacit-copy]';
	const BLOCK = '.t-code, .t-command';
	const RESET_MS = 2000;

	function reveal() {
		for (const btn of document.querySelectorAll(BUTTON)) btn.hidden = false;
	}

	function source(btn) {
		const id = btn.dataset.tacitCopy;
		return id ? document.getElementById(id) : btn.closest(BLOCK)?.querySelector('code');
	}

	function announce(btn, text) {
		const status = btn.closest(BLOCK)?.querySelector('[data-tacit-copy-status]');
		if (!status) return;
		// Najpierw czyścimy: ten sam tekst wpisany drugi raz nie zostałby ogłoszony.
		status.textContent = '';
		requestAnimationFrame(() => { status.textContent = text; });
	}

	function select(node) {
		const range = document.createRange();
		range.selectNodeContents(node);
		const selection = window.getSelection();
		selection.removeAllRanges();
		selection.addRange(range);
	}

	async function copy(btn) {
		const code = source(btn);
		if (!code) return;
		const label = btn.querySelector('[data-tacit-copy-label]') ?? btn;
		label.dataset.tacitLabel ??= label.textContent;
		try {
			await navigator.clipboard.writeText(code.textContent);
		} catch {
			select(code);
			announce(btn, btn.dataset.tacitSelected || 'Zaznaczono kod, skopiuj go skrótem Ctrl+C');
			return;
		}
		const copied = btn.dataset.tacitCopied || 'Skopiowano';
		label.textContent = copied;
		announce(btn, copied);
		clearTimeout(btn.tacitReset);
		btn.tacitReset = setTimeout(() => { label.textContent = label.dataset.tacitLabel; }, RESET_MS);
	}

	// Delegacja na document: działa też dla bloków dorenderowanych później (enhanced navigation, tryby interaktywne).
	document.addEventListener('click', (event) => {
		const btn = event.target.closest?.(BUTTON);
		if (btn) copy(btn);
	});

	reveal();
	window.Blazor?.addEventListener?.('enhancedload', reveal);

	// Tryby interaktywne Blazora renderują znacznik od nowa i przycisk wraca z atrybutem hidden, bez żadnego
	// zdarzenia ładowania (to samo co w tacit-theme.js). Obserwator odsłania każdy nowy lub ponownie ukryty przycisk.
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
