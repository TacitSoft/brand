// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=119-817
// source=src/Tacit.Brand/TacitErrorPage.razor
// component=TacitErrorPage
import figma from 'figma'

const instance = figma.selectedInstance

const eyebrow = instance.getString('Eyebrow')
const title = instance.getString('Title')
const text = instance.getString('Text')
// The buttons are ChildContent. As links they also need Href.
const buttons = instance.findConnectedInstances((node) => node.codeConnectId() === 'tacit-button')
const first = buttons[0] ? figma.code`
	${buttons[0].executeTemplate().example}` : ''
const second = buttons[1] ? figma.code`
	${buttons[1].executeTemplate().example}` : ''

export default {
	example: figma.code`<TacitErrorPage Eyebrow="${eyebrow}" Title="${title}" Text="${text}">${first}${second}
</TacitErrorPage>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-error-page',
	metadata: { nestable: false },
}
