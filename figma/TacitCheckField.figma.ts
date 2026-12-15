// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=124-682
// source=src/Tacit.Brand/TacitCheck.razor
// component=TacitCheck
import figma from 'figma'

const instance = figma.selectedInstance

// In code the label, the hint and the error are all parameters of TacitCheck.
const check = instance.findInstance('TacitCheck')
const label = check.type === 'INSTANCE' ? check.getString('Etykieta') : ''
const hint = instance.getString('Hint')
// In an EditForm the error comes from validation; Error is for a field outside EditForm.
const invalid = instance.getEnum('State', { Default: false, Invalid: true })
const errorText = invalid ? instance.findText('Błąd') : null
const error = errorText && errorText.type === 'TEXT' ? ` Error="${errorText.textContent}"` : ''

export default {
	example: figma.code`<TacitCheck Label="${label}" Hint="${hint}"${error} Context="field">
	<InputCheckbox @bind-Value="model.Value" @attributes="field.Attributes" />
</TacitCheck>`,
	imports: ['@using Tacit.Brand', '@using Microsoft.AspNetCore.Components.Forms'],
	id: 'tacit-check-field',
	metadata: { nestable: true },
}
