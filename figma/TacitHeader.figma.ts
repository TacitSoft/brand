// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=68-111
// source=src/Tacit.Brand/TacitHeader.razor
// component=TacitHeader
import figma from 'figma'

const instance = figma.selectedInstance

// Breakpoint is the same markup at another width: below 36em language and theme go to the ☰ menu (ADR-C-0047).
// The brand name and tag are fixed texts in Figma; set BrandTag to the application's tag.
const signedIn = instance.getEnum('Konto', { Zalogowany: true, Niezalogowany: false })
// Pokaż konto = off is a header without the Account slot, e.g. on sign-in pages.
const showAccount = instance.getBoolean('Pokaż konto')

const example = !showAccount
	? figma.code`<TacitHeader BrandTag="backoffice" Links="links">
	<TacitLanguageSwitch Items="languages" Current="pl" />
</TacitHeader>`
	: signedIn
		? figma.code`<TacitHeader BrandTag="backoffice" Links="links">
	<ChildContent><TacitLanguageSwitch Items="languages" Current="pl" /></ChildContent>
	<Account><TacitAccountMenu Name="@name" Email="@email" AccountHref="/konto" LogoutAction="/konto/wyloguj" /></Account>
</TacitHeader>`
		: figma.code`<TacitHeader BrandTag="backoffice" Links="links">
	<ChildContent><TacitLanguageSwitch Items="languages" Current="pl" /></ChildContent>
	<Account><TacitAccountLink Href="/konto/logowanie" Text="Zaloguj się" /></Account>
</TacitHeader>`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-header',
	metadata: { nestable: false },
}
