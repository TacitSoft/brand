// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=141-28
// source=src/Tacit.Brand/TacitSteps.razor
// component=TacitSteps
import figma from 'figma'

const instance = figma.selectedInstance

// The steps are nested TacitSteps/Item instances. Current is the 1-based number of the one with State=Current.
const steps = instance
	.findLayers((node) => node.type === 'INSTANCE' && node.name === 'TacitSteps/Item')
	.flatMap((node) =>
		node.type === 'INSTANCE'
			? [{ label: node.getString('Etykieta'), current: node.getEnum('State', { Done: false, Current: true, Upcoming: false }) }]
			: [],
	)
// A C# string literal: JSON.stringify escapes quotes, backslashes and line breaks the same way C# reads them.
const items = steps.map((step) => JSON.stringify(step.label)).join(', ')
const current = Math.max(1, steps.findIndex((step) => step.current) + 1)

const example = figma.code`<TacitSteps Items="@([${items}])" Current="${String(current)}" />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-steps',
	metadata: { nestable: true },
}
