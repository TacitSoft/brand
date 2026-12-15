// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=193-500
// source=src/Tacit.Brand/TacitHeader.razor
// component=TacitHeader
import figma from 'figma'

// Screens with the menu open hold this panel next to TacitHeader. In code TacitHeader renders it,
// so the snippet is only a comment. Without it Figma returns the whole panel as HTML.
export default {
	example: figma.code`@* Otwarte menu ☰ (język i motyw) renderuje TacitHeader, nic tu nie dodawaj. *@`,
	id: 'tacit-header-menu',
	metadata: { nestable: true },
}
