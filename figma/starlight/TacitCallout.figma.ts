// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=30-16
// source=web/adapters/starlight.css
// component=Aside
import figma from 'figma'

const instance = figma.selectedInstance

// Tone mapping from docs/figma.md: note = Info, tip = Success, caution = Warning, danger = Danger.
// The directive works in .md and .mdx; <Aside type="…"> from '@astrojs/starlight/components' renders the same.
const type = instance.getEnum('Tone', {
	Info: 'note',
	Success: 'tip',
	Warning: 'caution',
	Danger: 'danger',
})
// A Starlight aside always has a title: the tone's translated default, or a custom one as :::tip[Title].
// Show title = off has no Markdown form; in the docs it is only the missing-translation notice Starlight renders itself.
const text = instance.getString('Text')

export default {
	example: figma.code`:::${type}
${text}
:::`,
	id: 'starlight-aside',
	metadata: { nestable: true },
}
