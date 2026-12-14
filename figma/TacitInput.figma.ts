// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=19-43
// source=src/Tacit.Brand/TacitField.razor
// component=TacitInput
import figma from 'figma'

const instance = figma.selectedInstance

// TacitInput is the .t-input / .t-select / .t-textarea class on a Blazor input component, not a component of its own.
// Hover, Focus and Invalid are visual states: Invalid comes from EditForm validation.
const kind = instance.getEnum('Kind', { Input: 'Input', Select: 'Select', Textarea: 'Textarea' })
const isPlaceholder = instance.getEnum('Content', { Placeholder: true, Value: false })
const text = instance.getString('Text')
const placeholder = isPlaceholder ? ` placeholder="${text}"` : ''
// A select shows its placeholder as an empty first option and its value as the chosen option.
const option = isPlaceholder ? `<option value="">${text}</option>` : `<option>${text}</option>`

const example =
	kind === 'Select'
		? figma.code`<InputSelect @bind-Value="model.Value" class="t-select">
	${option}
</InputSelect>`
		: kind === 'Textarea'
			? figma.code`<InputTextArea @bind-Value="model.Value" class="t-textarea"${placeholder} />`
			: figma.code`<InputText @bind-Value="model.Value" class="t-input"${placeholder} />`

export default {
	example,
	imports: ['@using Microsoft.AspNetCore.Components.Forms'],
	id: 'tacit-input',
	metadata: { nestable: true },
}
