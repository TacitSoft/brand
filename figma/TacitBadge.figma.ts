// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=40-11
// source=src/Tacit.Brand/TacitBadge.razor
// component=TacitBadge
import figma from 'figma'

const instance = figma.selectedInstance

// Tone=Default is the parameter's default value, so it adds nothing.
const tone = instance.getEnum('Tone', {
	Default: '',
	Accent: ' Tone="TacitBadgeTone.Accent"',
	Success: ' Tone="TacitBadgeTone.Success"',
	Danger: ' Tone="TacitBadgeTone.Danger"',
})
const label = instance.getString('Label')

export default {
	example: figma.code`<TacitBadge${tone}>${label}</TacitBadge>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-badge',
	metadata: { nestable: true },
}
