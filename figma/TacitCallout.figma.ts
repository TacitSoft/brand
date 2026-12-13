// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=30-16
// source=src/Tacit.Brand/TacitCallout.razor
// component=TacitCallout
import figma from 'figma'

const instance = figma.selectedInstance

// Tone=Info is the parameter's default value, so it adds nothing.
const tone = instance.getEnum('Tone', {
	Info: '',
	Success: ' Tone="TacitTone.Success"',
	Warning: ' Tone="TacitTone.Warning"',
	Danger: ' Tone="TacitTone.Danger"',
})
// The title shown in Figma is the tone's default title; Show title = off is Title="" in code.
const title = instance.getBoolean('Show title') ? '' : ' Title=""'
const text = instance.getString('Text')

export default {
	example: figma.code`<TacitCallout${tone}${title}>${text}</TacitCallout>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-callout',
	metadata: { nestable: true },
}
