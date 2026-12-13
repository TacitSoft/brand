// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=7-99
// source=src/Tacit.Brand/TacitButton.razor
// component=TacitButton
import figma from 'figma'

const instance = figma.selectedInstance

// Variant=Default is the parameter's default value, so it adds nothing.
const variant = instance.getEnum('Variant', {
	Default: '',
	Primary: ' Variant="TacitButtonVariant.Primary"',
	Ghost: ' Variant="TacitButtonVariant.Ghost"',
	Danger: ' Variant="TacitButtonVariant.Danger"',
})
const small = instance.getEnum('Size', { Default: '', Small: ' Small' })
// Hover and Focus are visual states of the same markup.
const disabled = instance.getEnum('State', { Default: '', Hover: '', Focus: '', Disabled: ' Disabled' })
const busy = instance.getBoolean('Busy', { true: ' Busy', false: '' })
const label = instance.getString('Label')

export default {
	example: figma.code`<TacitButton${variant}${small}${disabled}${busy}>${label}</TacitButton>`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-button',
	metadata: { nestable: true },
}
