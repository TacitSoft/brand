// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=70-65
// source=src/Tacit.Brand/TacitNav.razor
// component=TacitNav
import figma from 'figma'

const instance = figma.selectedInstance

// State is the same markup: below 64em the list folds under the „Menu” button. Current is set by NavLink.
// Layers come in document order, so a group title applies to the items after it.
const layers = instance.findLayers((node) => node.name === 'Tytuł grupy' || node.name === 'TacitNav/Item')
let group = ''
const items = []
for (const layer of layers) {
	if (layer.type === 'TEXT') group = `, "${layer.textContent}"`
	else if (layer.type === 'INSTANCE') items.push(`\tnew("${layer.getString('Label')}", "/…"${group}),`)
}

// State=Collapsed shows no items.
const example = items.length
	? figma.code`<TacitNav class="t-area__nav" Label="Menu obszaru" Items="@([
${items.join('\n')}
])" />`
	: figma.code`<TacitNav class="t-area__nav" Label="Menu obszaru" Items="items" />`

export default {
	example,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-nav',
	metadata: { nestable: false },
}
