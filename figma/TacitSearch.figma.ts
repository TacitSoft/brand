// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=97-141
// source=src/Tacit.Brand/TacitSearch.razor
// component=TacitSearch
import figma from 'figma'

const instance = figma.selectedInstance

// The text belongs to the nested TacitInput: a placeholder, or the typed value in State=Value.
const input = instance.findInstance('Pole')
const text = input.type === 'INSTANCE' ? input.getString('Text') : ''
const hasValue = instance.getEnum('State', { Default: false, Hover: false, Focus: false, Value: true })
const placeholder = hasValue ? '' : ` Placeholder="${text}"`
// Label is the hidden name of the field. It has no text in Figma, so say there what is being searched.
export default {
	example: figma.code`<TacitSearch Label="Szukaj"${placeholder} @bind-Value="query" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-search',
	metadata: { nestable: true },
}
