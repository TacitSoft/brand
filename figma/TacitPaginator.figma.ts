// url=https://www.figma.com/design/LUkrTSxQV5CJdQWXn8R4cj/Tacit.Brand-%E2%80%93-Design-System?node-id=98-121
// source=src/Tacit.Brand.QuickGrid/TacitPaginator.razor
// component=TacitPaginator
import figma from 'figma'

const instance = figma.selectedInstance

// The summary, the page number and the disabled arrows come from PaginationState, shared with QuickGrid.
export default {
	example: figma.code`<TacitPaginator State="pagination" />`,
	imports: ['@using Tacit.Brand.QuickGrid'],
	id: 'tacit-paginator',
	metadata: { nestable: true },
}
