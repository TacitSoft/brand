// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=53-25
// source=src/Tacit.Brand/TacitEmpty.razor
// component=TacitEmpty
import figma from 'figma'

const instance = figma.selectedInstance

const message = instance.getString('Message').trim()
const link = instance.getBoolean('Show link') ? ` <a href="/…">${instance.getString('Link')}</a>.` : ''

export default {
	example: figma.code`<TacitEmpty>${message}${link}</TacitEmpty>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-empty',
	metadata: { nestable: true },
}
