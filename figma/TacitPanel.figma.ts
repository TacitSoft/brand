// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=124-632
// source=src/Tacit.Brand/TacitPanel.razor
// component=TacitPanel
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getBoolean('Show title') ? ` Title="${instance.getString('Title')}"` : ''

// The content is free in code; in Figma it is always a .t-facts list, one dt and dd per row.
const texts = instance.findLayers((node) => node.type === 'TEXT' && (node.name === 'dt' || node.name === 'dd'))
const facts = texts
	.flatMap((node) => (node.type === 'TEXT' ? [`\t\t<${node.name}>${node.textContent}</${node.name}>`] : []))
	.join('\n')

export default {
	example: figma.code`<TacitPanel${title}>
	<dl class="t-facts">
${facts}
	</dl>
</TacitPanel>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-panel',
	metadata: { nestable: true },
}
