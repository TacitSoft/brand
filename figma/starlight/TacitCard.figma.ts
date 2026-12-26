// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=96-54
// source=web/adapters/starlight.css
// component=LinkCard
import figma from 'figma'

const instance = figma.selectedInstance

// LinkCard renders title and description as HTML, so < & and " are written as entities.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

// LinkCard has no kicker, badge, tags or footer (docs/figma.md), so only the title and description go into code.
// Hover and Focus are visual states of the same markup.
const title = attribute(instance.getString('Tytuł'))
const description = attribute(instance.getString('Opis'))

export default {
	example: figma.code`<LinkCard title="${title}" description="${description}" href="/docs/en/…/" />`,
	imports: ["import { LinkCard } from '@astrojs/starlight/components';"],
	id: 'starlight-link-card',
	metadata: { nestable: true },
}
