// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=259-99
// source=web/adapters/starlight.css
// component=hero (frontmatter)
import figma from 'figma'

const instance = figma.selectedInstance

// The hero of the start page is frontmatter of a page with template: splash, not a component.
// It has no eyebrow (docs/figma.md), and the title is the page title unless hero.title is set.
const yaml = (text) => JSON.stringify(text)
const titleStart = instance.getBoolean('Show title start') ? `${instance.getString('Title start')} ` : ''
const title = yaml(titleStart + instance.getString('Title'))
const tagline = yaml(instance.getString('Text'))

// The buttons are TacitButton instances: Primary = variant primary, the rest = secondary.
const buttons = instance.getBoolean('Show actions')
	? instance
			.findLayers((node) => node.type === 'INSTANCE' && node.name === 'TacitButton')
			.slice(0, instance.getBoolean('Show second action') ? 2 : 1)
			.flatMap((node) =>
				node.type === 'INSTANCE'
					? [`    - text: ${yaml(node.getString('Label'))}
      link: /docs/en/…/
      variant: ${node.getEnum('Variant', { Primary: 'primary', Default: 'secondary', Ghost: 'minimal', Danger: 'secondary' })}`]
					: [],
			)
	: []
const actions = buttons.length ? `
  actions:
${buttons.join('\n')}` : ''

export default {
	example: figma.code`---
title: ${title}
template: splash
hero:
  tagline: ${tagline}${actions}
---`,
	id: 'starlight-hero',
	metadata: { nestable: false },
}
