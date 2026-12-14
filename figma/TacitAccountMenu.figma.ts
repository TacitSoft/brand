// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=202-570
// source=src/Tacit.Brand/TacitAccountMenu.razor
// component=TacitAccountMenu
import figma from 'figma'

const instance = figma.selectedInstance

// Breakpoint is the same component: on a phone the card opens under the bar at full width.
// The name and e-mail come from the signed-in user; logout is a POST form to the app's endpoint (ADR-C-0047).
const name = instance.getString('Imię i nazwisko')
const email = instance.getString('E-mail')

export default {
	example: figma.code`<TacitAccountMenu Name="${name}" Email="${email}" AccountHref="/konto" LogoutAction="/konto/wyloguj" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-account-menu',
	metadata: { nestable: true },
}
