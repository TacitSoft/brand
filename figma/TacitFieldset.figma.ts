// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=283-230
// source=src/Tacit.Brand/TacitFieldset.razor
// component=TacitFieldset
import figma from 'figma'

const instance = figma.selectedInstance

// Texts go into attributes, so escape them.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

const legend = attribute(instance.getString('Legend'))
const hint = instance.getBoolean('Show hint') ? ` Hint="${attribute(instance.getString('Hint'))}"` : ''
const required = instance.getBoolean('Required') ? ' Required' : ''
const small = instance.getEnum('Size', { Default: '', Small: ' Small' })
// In an EditForm the error comes from validation (For); Error is for a group outside EditForm.
const error = instance.getEnum('State', { Default: '', Invalid: ` Error="${attribute(instance.getString('Error'))}"` })

// The options (TacitCheck, TacitRadio, TacitChoice) come from the Options slot with their own mappings.
export default {
	example: figma.code`<TacitFieldset Legend="${legend}"${hint}${required}${small}${error}>
	${instance.getSlot('Options')}
</TacitFieldset>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-fieldset',
	metadata: { nestable: true },
}
