// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=88-18
// source=src/Tacit.Brand/TacitChips.razor
// component=TacitChips
import figma from 'figma'

const instance = figma.selectedInstance

// One chip in Figma is one item of TacitChips: put neighbouring chips into a single Items list.
// Hover is a visual state. Pressed is the chip whose Value equals Selected.
const label = instance.getString('Label')
const value = label === 'Wszystko' ? 'null' : '"…"'
const count = instance.getBoolean('Pokaż licznik') ? `, ${instance.getString('Licznik')}` : ''

export default {
	example: figma.code`<TacitChips Label="…" Items="@([new("${label}", ${value}${count})])" QueryParameter="…" Selected="@selected" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-chip',
	metadata: { nestable: true },
}
