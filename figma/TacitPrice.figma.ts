// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=140-82
// source=src/Tacit.Brand/TacitPrice.razor
// component=TacitPrice
import figma from 'figma'

const instance = figma.selectedInstance

// Texts go into attributes, so escape them.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

// Amounts are ready texts, formatted by the application in the culture of the page.
const amount = attribute(instance.getString('Kwota'))
const period = instance.getBoolean('Pokaż okres') ? ` Period="${attribute(instance.getString('Okres'))}"` : ''
const gross = instance.getBoolean('Pokaż brutto') ? ` Gross="${attribute(instance.getString('Brutto'))}"` : ''
const small = instance.getEnum('Size', { Large: '', Small: ' Small' })
const discounted = instance.getEnum('Discount', { No: false, Yes: true })
const before = discounted ? ` Before="${attribute(instance.getString('Cena przed rabatem'))}"` : ''
const badge = discounted ? instance.findInstance('TacitBadge') : null
const discount = badge && badge.type === 'INSTANCE' ? ` Discount="${attribute(badge.getString('Label'))}"` : ''

const example = figma.code`<TacitPrice Amount="${amount}"${period}${gross}${before}${discount}${small} />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-price',
	metadata: { nestable: true },
}
