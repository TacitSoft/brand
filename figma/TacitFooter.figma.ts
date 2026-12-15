// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=70-78
// source=src/Tacit.Brand/TacitFooter.razor
// component=TacitFooter
import figma from 'figma'

const instance = figma.selectedInstance

// Breakpoint is the same markup at another width.
const copyright = instance.findText('Copyright')
const text = copyright.type === 'TEXT' ? copyright.textContent : ''
const links = instance
	.findLayers((node) => node.type === 'TEXT' && node.name !== 'Copyright')
	.flatMap((node) => (node.type === 'TEXT' ? [`new("${node.textContent}", "/…")`] : []))
	.join(', ')

export default {
	example: figma.code`<TacitFooter Links="@([${links}])">${text}</TacitFooter>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-footer',
	metadata: { nestable: false },
}
