// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=124-632
// source=src/Tacit.Brand/TacitPanel.razor
// component=TacitPanel
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getBoolean('Show title') ? ` Title="${instance.getString('Title')}"` : ''

// The default content is a .t-facts list, one dt and dd per row. Anything else comes from the Content slot.
const facts = instance
	.findLayers((node) => node.type === 'TEXT' && (node.name === 'dt' || node.name === 'dd'))
	.flatMap((node) => (node.type === 'TEXT' ? [`\t\t<${node.name}>${node.textContent}</${node.name}>`] : []))
	.join('\n')

const example = facts
	? figma.code`<TacitPanel${title}>
	<dl class="t-facts">
${facts}
	</dl>
</TacitPanel>`
	: figma.code`<TacitPanel${title}>
	${instance.getSlot('Content')}
</TacitPanel>`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-panel',
	metadata: { nestable: true },
}
