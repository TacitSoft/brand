// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=53-24
// source=src/Tacit.Brand/TacitTable.razor
// component=TacitTable
import figma from 'figma'

const instance = figma.selectedInstance

// A cell of the Header or Row template of TacitTable. The table itself is not a component in Figma.
const type = instance.getEnum('Type', {
	Header: 'header',
	'Row header': 'rowHeader',
	Text: 'text',
	Mono: 'mono',
	'Mono small': 'monoSmall',
	Badge: 'badge',
	Action: 'action',
})
const text = instance.getString('Text')
// Badge and Action hold a component instead of text.
const child = type === 'badge' ? instance.findInstance('TacitBadge') : type === 'action' ? instance.findInstance('TacitButton') : null
const content = child && child.type === 'INSTANCE' ? child.executeTemplate().example : text

const example =
	type === 'header'
		? figma.code`<th scope="col">${text}</th>`
		: type === 'rowHeader'
			? figma.code`<th scope="row">${text}</th>`
			: type === 'mono'
				? figma.code`<td class="t-mono">${text}</td>`
				: type === 'monoSmall'
					? figma.code`<td class="t-mono t-small">${text}</td>`
					: figma.code`<td>${content}</td>`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-table-cell',
	metadata: { nestable: true },
}
