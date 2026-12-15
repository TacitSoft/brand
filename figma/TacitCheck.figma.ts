// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=97-119
// source=src/Tacit.Brand/TacitCheck.razor
// component=TacitCheck
import figma from 'figma'

const instance = figma.selectedInstance

// Checked is the bound value and Focus is a visual state, so neither adds anything.
const label = instance.getString('Etykieta')

export default {
	example: figma.code`<TacitCheck Label="${label}" Context="field">
	<InputCheckbox @bind-Value="model.Value" @attributes="field.Attributes" />
</TacitCheck>`,
	imports: ['@using Tacit.Brand', '@using Microsoft.AspNetCore.Components.Forms'],
	id: 'tacit-check',
	metadata: { nestable: true },
}
