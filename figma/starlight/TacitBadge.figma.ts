// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=40-11
// source=web/adapters/starlight.css
// component=Badge
import figma from 'figma'

const instance = figma.selectedInstance

// Variant colours in adapters/starlight.css: default and note = primary-soft, tip = accent-soft.
// Default is the component's default variant, so it adds nothing.
const variant = instance.getEnum('Tone', {
	Default: '',
	Accent: ' variant="tip"',
	Success: ' variant="success"',
	Danger: ' variant="danger"',
})
const label = instance.getString('Label').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

export default {
	example: figma.code`<Badge text="${label}"${variant} />`,
	imports: ["import { Badge } from '@astrojs/starlight/components';"],
	id: 'starlight-badge',
	metadata: { nestable: true },
}
