// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=84-23
// source=web/adapters/expressive-code.mjs
// component=Code block
import figma from 'figma'

const instance = figma.selectedInstance

// The bar shows the language name from expressive-code.mjs (languageNames); here the name goes back to its code.
// Unknown names are lowercased, which is how the plugin shows them (code in capitals). No name = plain text.
const languageCodes = {
	'C#': 'csharp', 'F#': 'fsharp', Razor: 'razor', JavaScript: 'js', TypeScript: 'ts',
	Markdown: 'md', Shell: 'sh', PowerShell: 'powershell',
}
const name = instance.getBoolean('Pokaż język') ? instance.getString('Język').trim() : ''
const language = name ? (languageCodes[name] ?? name.toLowerCase()) : 'text'
// Copied is a visual state of the copy button.
const code = instance.getString('Kod').split(/\r?\n|\u2028/).join('\n')

export default {
	example: figma.code`\`\`\`${language}
${code}
\`\`\``,
	id: 'starlight-code',
	metadata: { nestable: true },
}
