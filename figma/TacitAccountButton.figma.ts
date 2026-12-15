// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=201-572
// source=src/Tacit.Brand/TacitAccountMenu.razor
// component=TacitAccountMenu
import figma from 'figma'

const instance = figma.selectedInstance

// The button and its card (TacitAccountMenu) are one component. „Otwarte” is the state of <details>.
const name = instance.getString('Imię i nazwisko')

export default {
	example: figma.code`<TacitAccountMenu Name="${name}" Email="@email" AccountHref="/konto" LogoutAction="/konto/wyloguj" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-account-button',
	metadata: { nestable: true },
}
