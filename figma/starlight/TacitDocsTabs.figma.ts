// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=298-177
// source=web/adapters/starlight.css
// component=Tabs
import figma from 'figma'

const instance = figma.selectedInstance

// Starlight shows the panel of the selected tab; the Panel slot holds that panel, e.g. TacitCommand or TacitCode.
// The other tabs get an empty TabItem to fill in. syncKey keeps the choice the same across the page.
const tabs = instance
	.findLayers((node) => node.type === 'INSTANCE' && node.name === 'TacitDocsTab')
	.flatMap((node) =>
		node.type === 'INSTANCE'
			? [{ label: node.getString('Etykieta').replace(/"/g, '&quot;'), selected: node.getEnum('Wybrana', { Tak: true, Nie: false }) }]
			: [],
	)
const empty = (tab) => `\t<TabItem label="${tab.label}">\n\n\t</TabItem>`
const selected = Math.max(0, tabs.findIndex((tab) => tab.selected))
const before = tabs.slice(0, selected).map((tab) => `${empty(tab)}\n`).join('')
const after = tabs.slice(selected + 1).map((tab) => `\n${empty(tab)}`).join('')
const label = tabs[selected]?.label ?? '…'

export default {
	example: figma.code`<Tabs syncKey="…">
${before}	<TabItem label="${label}">

${instance.getSlot('Panel')}

	</TabItem>${after}
</Tabs>`,
	imports: ["import { Tabs, TabItem } from '@astrojs/starlight/components';"],
	id: 'starlight-tabs',
	metadata: { nestable: true },
}
