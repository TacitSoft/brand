// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=84-24
// source=src/Tacit.Brand/TacitCommand.razor
// component=TacitCommand
import figma from 'figma'

const instance = figma.selectedInstance

const command = instance.getString('Polecenie')
const copyLabel = instance.getString('Etykieta przycisku')
// „Kopiuj” is the parameter's default value, so it adds nothing.
const copy = copyLabel === 'Kopiuj' ? '' : ` CopyLabel="${copyLabel}"`

export default {
	example: figma.code`<TacitCommand Command="${command}"${copy} />`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-command',
	metadata: { nestable: true },
}
