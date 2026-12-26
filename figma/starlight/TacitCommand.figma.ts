// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=84-24
// source=web/adapters/expressive-code.mjs
// component=Code block
import figma from 'figma'

const instance = figma.selectedInstance

// A one-line block in a shell language without a title becomes TacitCommand (expressive-code.mjs, shellLanguages).
// The button label comes from the page language, so 'Etykieta przycisku' adds nothing.
const command = instance.getString('Polecenie')

export default {
	example: figma.code`\`\`\`bash
${command}
\`\`\``,
	id: 'starlight-command',
	metadata: { nestable: true },
}
