// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=141-54
// source=src/Tacit.Brand/TacitCartLink.razor
// component=TacitCartLink
import figma from 'figma'

const instance = figma.selectedInstance

// Goes in the Account slot of TacitHeader, before the account. No number in the design means an empty cart.
const count = instance.getBoolean('Pokaż liczbę') ? ` Count="${instance.getString('Liczba')}"` : ''

const example = figma.code`<TacitCartLink Href="…"${count} />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-cart-link',
	metadata: { nestable: true },
}
