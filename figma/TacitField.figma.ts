// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=20-22
// source=src/Tacit.Brand/TacitField.razor
// component=TacitField
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const required = instance.getBoolean('Required') ? ' Required' : ''
const hint = instance.getBoolean('Show hint') ? ` Hint="${instance.getString('Hint')}"` : ''
// In an EditForm the error comes from validation; Error is for a field outside EditForm.
const error = instance.getEnum('State', { Default: '', Invalid: ` Error="${instance.getString('Error')}"` })

// The nested control is TacitInput (Kind=Input with a value, so InputText) or TacitPassword swapped in its place.
const password = instance.findConnectedInstance('tacit-password')
const control =
	password && password.type === 'INSTANCE'
		? password.executeTemplate().example
		: figma.code`<InputText @bind-Value="model.Value" class="t-input" @attributes="field.Attributes" />`

export default {
	example: figma.code`<TacitField Label="${label}"${hint}${required}${error} Context="field">
	${control}
</TacitField>`,
	imports: ['@using Tacit.Brand', '@using Microsoft.AspNetCore.Components.Forms'],
	id: 'tacit-field',
	metadata: { nestable: true },
}
