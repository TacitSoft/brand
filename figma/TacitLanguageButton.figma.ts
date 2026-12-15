// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=201-559
// source=src/Tacit.Brand/TacitLanguageSwitch.razor
// component=TacitLanguageSwitch
import figma from 'figma'

const instance = figma.selectedInstance

// The button and its list (TacitLanguageMenu) are one component. „Otwarte” is the state of <details>.
const code = instance.getString('Kod języka').toLowerCase()

export default {
	example: figma.code`<TacitLanguageSwitch Items="languages" Current="${code}" />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-language-button',
	metadata: { nestable: true },
}
