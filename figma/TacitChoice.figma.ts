// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=140-51
// source=src/Tacit.Brand/TacitChoice.razor
// component=TacitChoice
import figma from 'figma'

const instance = figma.selectedInstance

// Texts go into attributes, so escape them.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

// Selected is the bound value. Name and Value are not in the design; Radio tiles of one group share the Name.
const radio = instance.getEnum('Type', { Radio: true, Check: false })
const title = attribute(instance.getString('Tytuł'))
const description = attribute(instance.getString('Opis'))
const price = instance.getBoolean('Pokaż cenę')
	? ` Price="${attribute(instance.getString('Kwota'))}" Period="${attribute(instance.getString('Okres'))}"`
	: ''
const tagLabels = instance.getBoolean('Pokaż zawartość')
	? instance
			.findLayers((node) => node.type === 'INSTANCE' && node.name === 'TacitTag')
			// A C# string literal: JSON.stringify escapes quotes, backslashes and line breaks the same way C# reads them.
			.flatMap((node) => (node.type === 'INSTANCE' ? [JSON.stringify(node.getString('Label'))] : []))
			.join(', ')
	: ''
const includes = tagLabels ? ` Includes="@([${tagLabels}])"` : ''
const badge = instance.getBoolean('Pokaż oszczędność') ? instance.findInstance('Oszczędność') : null
const saving = badge && badge.type === 'INSTANCE' ? ` Saving="${attribute(badge.getString('Label'))}"` : ''
// A tile is disabled only together with its reason.
const disabled = instance.getEnum('State', { Default: false, Disabled: true })
const reason = disabled ? ` DisabledReason="${attribute(instance.getString('Wymaga'))}"` : ''

const example = radio
	? figma.code`<TacitChoice Name="edition" Value="…" Title="${title}"
	Description="${description}"${includes}${price}${saving}${reason} @bind-Selected="edition" />`
	: figma.code`<TacitChoice Type="TacitChoiceType.Check" Name="…" Title="${title}"
	Description="${description}"${includes}${price}${saving}${reason} @bind-Checked="addOn" />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-choice',
	metadata: { nestable: true },
}
