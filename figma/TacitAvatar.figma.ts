// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=192-437
// source=src/Tacit.Brand/TacitAvatar.razor
// component=TacitAvatar
import figma from 'figma'

const instance = figma.selectedInstance

// The initials are computed from Name, so the „Inicjały” property is not a parameter.
const small = instance.getEnum('Size', { Small: ' Small', Default: '' })

export default {
	example: figma.code`<TacitAvatar Name="@name"${small} />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-avatar',
	metadata: { nestable: true },
}
