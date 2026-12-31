// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=341-9
// source=web/icons/libraries/diagnostics.svg
// component=LibraryCard
import figma from 'figma'

// A library symbol on its own is not markup: it is the icon key of LibraryCard (LibraryCard.figma.ts reads it
// through the Ikona instance swap). A new library icon gets its own template here, with its entry in LibraryCard.astro.
export default {
	example: figma.code`diagnostics`,
	id: 'starlight-library-icon-diagnostics',
	metadata: { nestable: true },
}
