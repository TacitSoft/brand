// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=282-156
// source=src/Tacit.Brand/TacitPassword.razor
// component=TacitPassword
import figma from 'figma'

// Visible and State are states of the script and of the field, so they add nothing to the code.
// The password field stands in TacitField in place of TacitInput, so the control takes field.Attributes.
export default {
	example: figma.code`<TacitPassword>
	<InputText @bind-Value="model.Password" type="password" class="t-input" autocomplete="current-password" @attributes="field.Attributes" />
</TacitPassword>`,
	imports: ['@using Tacit.Brand', '@using Microsoft.AspNetCore.Components.Forms'],
	id: 'tacit-password',
	metadata: { nestable: true },
}
