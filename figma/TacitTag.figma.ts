// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=40-12
// source=src/Tacit.Brand/TacitTags.razor
// component=TacitTags
import figma from 'figma'

const instance = figma.selectedInstance

// One tag in Figma is one item of TacitTags: put neighbouring tags into a single Items list.
const label = instance.getString('Label')

export default {
	example: figma.code`<TacitTags Items="@(["${label}"])" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-tag',
	metadata: { nestable: true },
}
