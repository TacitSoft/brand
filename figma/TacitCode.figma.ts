// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=84-23
// source=src/Tacit.Brand/TacitCode.razor
// component=TacitCode
import figma from 'figma'

const instance = figma.selectedInstance

// Copied is a visual state set by tacit-copy.js.
const language = instance.getBoolean('Pokaż język') ? ` Language="${instance.getString('Język')}"` : ''
// The code goes through a field: markup between the tags would add Razor's indentation to <pre>.
const lines = instance
	.getString('Kod')
	.split(/\r?\n|\u2028/)
	.map((line) => (line ? `\t\t${line}` : ''))
	.join('\n')

export default {
	example: figma.code`<TacitCode${language} Code="@Example" />

@code {
	private const string Example = """
${lines}
		""";
}`,
	imports: ['@using Tacit.Brand'],
	id: 'tacit-code',
	metadata: { nestable: false },
}
