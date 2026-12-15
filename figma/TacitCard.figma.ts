// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=96-54
// source=src/Tacit.Brand/TacitCard.razor
// component=TacitCard
import figma from 'figma'

const instance = figma.selectedInstance

// A description often holds code such as Result<T>, so escape it for an attribute.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

// Hover and Focus are visual states of the same markup.
const title = attribute(instance.getString('Tytuł'))
const kicker = attribute(instance.getString('Rodzaj'))
const description = attribute(instance.getString('Opis'))
const footer = ['Stopka 1', 'Stopka 2', 'Stopka 3']
	.map((name) => instance.getString(name))
	.filter(Boolean)
	.map((text) => `"${text}"`)
	.join(', ')
const tagLabels = instance.getBoolean('Pokaż tagi')
	? instance
			.findLayers((node) => node.type === 'INSTANCE' && node.name === 'TacitTag')
			.flatMap((node) => (node.type === 'INSTANCE' ? [`"${node.getString('Label')}"`] : []))
			.join(', ')
	: ''
const tags = tagLabels ? ` Tags="@([${tagLabels}])"` : ''
const badge = instance.getBoolean('Pokaż odznakę') ? instance.findInstance('TacitBadge') : null
const badgeCode = badge && badge.type === 'INSTANCE' ? badge.executeTemplate().example : null

const example = badgeCode
	? figma.code`<TacitCard Title="${title}" Href="/…" Kicker="${kicker}"
	Description="${description}"${tags} Footer="@([${footer}])">
	<Badge>${badgeCode}</Badge>
</TacitCard>`
	: figma.code`<TacitCard Title="${title}" Href="/…" Kicker="${kicker}"
	Description="${description}"${tags} Footer="@([${footer}])" />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-card',
	metadata: { nestable: true },
}
