import {Config} from './config.js';
import {setData} from './data.js';
import {render} from './render.js';
import {type callbackTaskClickType, type optionsType, type taskType} from './publicTypes.js';

export {type callbackTaskClickType, type headerColumnType, type optionsType, type taskType} from './publicTypes.js';

/**
 * Gantt Chart.
 */
export class GanttChart {
	readonly #config: Config;

	/**
	 * Constructor.
	 *
	 * @example const gantt = new GanttChart();
	 */
	public constructor() {
		this.#config = new Config();
	}

	/**
	 * Set configuration options.
	 *
	 * @param options - The configuration object.
	 * @example gantt.setConfig({treeWidthPercentage: 50});
	 */
	public setConfig(options: optionsType): void {
		this.#config.setConfig(options);
	}

	/**
	 * Set the tasks and dependencies.
	 *
	 * @param tasks - The tasks in the project.
	 * @example
	 * gantt.setData([
	 *   {id: 1, text: 'Planning', startDate: new Date('2020-01-01'), days: 1},
	 *   {id: 2, text: 'Analysis', startDate: new Date('2020-01-02'), days: 1, dependencies: [1]},
	 * ]);
	 */
	public setData(tasks: taskType[]): void {
		setData(tasks, this.#config);
	}

	/**
	 * Attach a callback event when a task has been clicked.
	 *
	 * @param event - The click event to wait for.
	 * @param taskClickHandler - The handler invoked when a task receives a click event.
	 * @example
	 * gantt.attachTaskClickEvent('click', (task: taskType) => alert(`clicked on task ${task.id}`));
	 */
	public attachTaskClickEvent(event: 'click' | 'dblclick', taskClickHandler: callbackTaskClickType): void {
		switch (event) {
			case 'click': {
				this.#config.callbackTaskClick = taskClickHandler;
				break;
			}

			case 'dblclick': {
				this.#config.callbackTaskDblClick = taskClickHandler;
				break;
			}

			default: {
				throw new TypeError('The event type must be "click" or "dblclick"');
			}
		}
	}

	/**
	 * Render the gantt chart in a given element.
	 *
	 * @param container - The container element.
	 * @example gantt.render(document.getElementById('gantt_here'));
	 */
	public render(container: HTMLElement): void {
		render(container, this.#config);
	}
}
