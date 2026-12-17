// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=149-440
// source=src/Tacit.Brand/TacitCartLine.razor
// component=TacitCartLine
import figma from 'figma'

const instance = figma.selectedInstance

// Texts go into attributes, so escape them.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/@/g, '@@')

// The line is an <li>: put it in <ul class="t-cart">. In static SSR use RemoveName and RemoveValue instead of OnRemove.
const name = attribute(instance.getString('Nazwa'))
const description = attribute(instance.getString('Specyfikacja'))
const level = instance.getEnum('Level', { Item: '', AddOn: ' Level="TacitCartLineLevel.AddOn"' })
const price = instance.findInstance('TacitPrice')
const priceCode = price && price.type === 'INSTANCE' ? price.executeTemplate().example : null

const example = figma.code`<TacitCartLine Name="${name}" Description="${description}"${level} OnRemove="() => Remove(line)">
	${priceCode}
</TacitCartLine>`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-cart-line',
	metadata: { nestable: true },
}
