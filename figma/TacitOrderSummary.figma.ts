// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=140-96
// source=src/Tacit.Brand/TacitOrderSummary.razor
// component=TacitOrderSummary
import figma from 'figma'

const instance = figma.selectedInstance

// Texts go into attributes, so escape them.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

// The button and the note are fixed texts in Figma.
const net = attribute(instance.getString('Netto'))
const vat = attribute(instance.getString('VAT'))
const total = attribute(instance.getString('Do zapłaty'))
const note = instance.getBoolean('Pokaż uwagę') ? ' Note="Fakturę VAT wystawimy na dane z konta."' : ''

const example = figma.code`<TacitOrderSummary Lines="@([new("Wartość netto", "${net}"), new("VAT 23%", "${vat}")])" Total="${total}"${note}>
	<TacitButton Href="…" Variant="TacitButtonVariant.Primary" Block>Przejdź do płatności</TacitButton>
</TacitOrderSummary>`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-order-summary',
	metadata: { nestable: true },
}
