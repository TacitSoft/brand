// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=359-1890
// source=web/starlight/LibraryCard.astro
// component=LibraryCard
import figma from 'figma'

const instance = figma.selectedInstance

// LibraryCard passes title and description to LinkCard, which renders them as HTML, so < & and " are written as entities.
const attribute = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

// The symbol is the Ikona instance swap; each Icon/Library/* template (LibraryIcon.figma.ts) gives its key in LibraryCard.astro.
const icon = instance.getInstanceSwap('Ikona')
const key = icon && icon.type === 'INSTANCE' ? icon.executeTemplate().example : figma.code`results`
const title = attribute(instance.getString('Tytuł'))
const description = attribute(instance.getString('Opis'))

export default {
	example: figma.code`<LibraryCard icon="${key}" title="${title}" description="${description}" href="/docs/en/…/" />`,
	imports: ["import LibraryCard from '@tacitsoft/brand/starlight/LibraryCard.astro';"],
	id: 'starlight-library-card',
	metadata: { nestable: true },
}
