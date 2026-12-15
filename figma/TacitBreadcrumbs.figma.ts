// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=70-5
// source=src/Tacit.Brand/TacitBreadcrumbs.razor
// component=TacitBreadcrumbs
import figma from 'figma'

const instance = figma.selectedInstance

// The last item is the current page: no address.
const first = `new("${instance.getString('Poziom 1')}", "/…"), `
const second = instance.getBoolean('Pokaż poziom 2') ? `new("${instance.getString('Poziom 2')}", "/…"), ` : ''
const current = `new("${instance.getString('Bieżąca')}")`

export default {
	example: figma.code`<TacitBreadcrumbs Items="@([${first}${second}${current}])" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-breadcrumbs',
	metadata: { nestable: true },
}
