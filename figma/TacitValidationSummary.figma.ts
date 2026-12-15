// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=43-103
// source=src/Tacit.Brand/TacitValidationSummary.razor
// component=TacitValidationSummary
import figma from 'figma'

const instance = figma.selectedInstance

// The title and the items are the form's validation messages, so no Figma property becomes a parameter.
export default {
	example: figma.code`<TacitValidationSummary />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-validation-summary',
	metadata: { nestable: true },
}
