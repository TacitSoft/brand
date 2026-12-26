// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=126-6
// source=web/starlight/LibraryCard.astro
// component=LibraryCard
import figma from 'figma'

// The library tile on the start page is a LinkCard with the library's symbol (LibraryCard.astro).
// In Figma it is not a component yet (KAN-611), so the mapping sits on the icon: Icon/Library/Results = icon="results".
// Title and description are written as HTML, so < and & go in as entities.
export default {
	example: figma.code`<LibraryCard
	icon="results"
	title="Tacit.Results"
	description="…"
	href="/docs/en/results/"
/>`,
	imports: ["import LibraryCard from '@tacitsoft/brand/starlight/LibraryCard.astro';"],
	id: 'starlight-library-card-results',
	metadata: { nestable: true },
}
