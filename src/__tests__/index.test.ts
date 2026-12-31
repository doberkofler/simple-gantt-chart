import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {GanttChart} from '../index.js';
import {getElementByClassName} from '../dom/dom.js';

const noopTaskHandler = (): void => undefined;

describe('the class GanttChart', () => {
	beforeEach(() => {
		vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((frameHandler) => {
			frameHandler(0);
			return 0;
		});
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('should render a gantt chart', () => {
		expect.hasAssertions();

		// Set up our document body
		document.body.innerHTML = '<div id="gantt_here" style="position: absolute; top: 10px; left: 10px; width: 1000px; height: 500px;"></div>';

		const gantt = new GanttChart();

		gantt.setConfig({treeWidthPercentage: 30});

		gantt.setData([
			{id: 1, text: 'Planning', startDate: new Date('2020-01-01'), days: 1},
			{id: 2, text: 'Analysis', startDate: new Date('2020-01-02'), days: 1, dependencies: [1]},
			{id: 3, text: 'Design', startDate: new Date('2020-01-04'), days: 2, dependencies: [2]},
			{id: 4, text: 'Implementation', startDate: new Date('2020-01-07'), days: 2, dependencies: [3]},
			{id: 5, text: 'Testing', startDate: new Date('2020-01-07'), days: 2, dependencies: [3]},
			{id: 6, text: 'Deployment', startDate: new Date('2020-01-10'), days: 2, dependencies: [4, 5]},
		]);
		const container = document.querySelector<HTMLElement>('#gantt_here');
		if (container === null) {
			throw new Error('Container not found');
		}
		gantt.render(container);

		expect(container.innerHTML).toMatch(/^<div id=".*" class="gc_root_container_view"[^\n\r>\u2028\u2029]*>.*<\/div>$/u);

		// let's test scrolling
		const scrollbarElement = getElementByClassName('gc_timeline_scrollbar_cell');
		scrollbarElement.scrollLeft = 10;
		scrollbarElement.dispatchEvent(new Event('scroll'));
	});

	it('should attach task click events', () => {
		expect.hasAssertions();

		document.body.innerHTML = '<div id="gantt_here" style="position: absolute; top: 10px; left: 10px; width: 1000px; height: 500px;"></div>';

		const gantt = new GanttChart();
		gantt.setData([{id: 1, text: 'Task', startDate: new Date('2020-01-01'), days: 1}]);
		const clicked: number[] = [];
		const doubleClicked: number[] = [];
		gantt.attachTaskClickEvent('click', (task) => {
			clicked.push(task.id);
		});
		gantt.attachTaskClickEvent('dblclick', (task) => {
			doubleClicked.push(task.id);
		});

		const container = document.querySelector<HTMLElement>('#gantt_here');
		if (container === null) {
			throw new Error('Container not found');
		}
		gantt.render(container);

		const taskElement = document.querySelector<HTMLElement>('.gc_timeline_table_task');
		if (taskElement === null) {
			throw new Error('Task element not found');
		}
		taskElement.dispatchEvent(new MouseEvent('click', {bubbles: true}));
		taskElement.dispatchEvent(new MouseEvent('dblclick', {bubbles: true}));

		expect(clicked).toStrictEqual([1]);
		expect(doubleClicked).toStrictEqual([1]);
		expect(() => {
			gantt.attachTaskClickEvent('invalid' as 'click', noopTaskHandler);
		}).toThrow('The event type must be "click" or "dblclick"');
	});
});
