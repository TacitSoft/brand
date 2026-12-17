// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=140-31
// source=src/Tacit.Brand/TacitRadio.razor
// component=TacitRadio
import figma from 'figma'

const instance = figma.selectedInstance

// Texts go into attributes, so escape them.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

// Checked is the bound value and Focus is a visual state, so neither adds anything.
// Name and Value are not in the design; the options of one group share the Name, inside a <fieldset class="t-fieldset">.
const label = attribute(instance.getString('Etykieta'))
const hint = instance.getBoolean('Pokaż opis') ? ` Hint="${attribute(instance.getString('Opis'))}"` : ''

const example = figma.code`<TacitRadio Name="kind" Value="…" Label="${label}"${hint} @bind-Selected="kind" />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-radio',
	metadata: { nestable: true },
}
