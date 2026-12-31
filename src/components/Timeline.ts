import {differenceInCalendarDays} from 'date-fns';
import {classNames} from '../classNames.js';
import {type Config} from '../config.js';
import {getContainer} from '../dom/tags.js';
import {type computedTaskType, type internalTaskType, type linkType} from '../internalTypes.js';
import {type callbackTaskClickType} from '../publicTypes.js';
import {getTimelineScale, type scaleCellType} from '../scale.js';
import {getLinkMarkup} from './Link.js';

type tableGridParams = {
	height: number;
	width: number;
	lineHeight: number;
	cellWidth: number;
	scale: scaleCellType[];
	tasks: internalTaskType[];
};

type tableLinksParams = {
	height: number;
	width: number;
	lineHeight: number;
	tasks: computedTaskType[];
	links: linkType[];
};

const getHeaderCell = (cell: scaleCellType, cellWidth: number, firstCell: boolean): string => {
	const classes = [classNames.timelineHeaderCell, classNames.borderBottom];
	if (!firstCell) {
		classes.push(classNames.borderLeft);
	}

	return getContainer(
		classes,
		{
			'box-sizing': 'border-box',
			height: 'inherit',
			width: `${cellWidth}px`,
			'min-width': `${cellWidth}px`,
		},
		cell.dayAsString,
	);
};

const getHeaderRow = (scaleHeader: scaleCellType[], lineHeight: number, cellWidth: number): string => {
	const content = scaleHeader.map((cell, index) => getHeaderCell(cell, cellWidth, index === 0)).join('');

	return getContainer(
		classNames.timelineHeaderRow,
		{
			'box-sizing': 'border-box',
			height: `${lineHeight}px`,
			display: 'flex',
			'flex-direction': 'row',
		},
		content,
	);
};

const getTableGridCell = (cellWidth: number, firstCell: boolean): string => {
	const classes = [classNames.timelineTableCell, classNames.borderBottom];
	if (!firstCell) {
		classes.push(classNames.borderLeft);
	}

	return getContainer(classes, {
		'box-sizing': 'border-box',
		height: 'inherit',
		width: `${cellWidth}px`,
		'min-width': `${cellWidth}px`,
	});
};

const getTableGridRow = (scaleHeader: scaleCellType[], lineHeight: number, cellWidth: number): string => {
	const content = scaleHeader.map((_cell, index) => getTableGridCell(cellWidth, index === 0)).join('');

	return getContainer(
		[classNames.timelineTableRow, classNames.borderBottom],
		{
			'box-sizing': 'border-box',
			height: `${lineHeight}px`,
			'flex-direction': 'row',
			display: 'flex',
		},
		content,
	);
};

const getTableGrids = (params: tableGridParams): string => {
	const content = params.tasks.map(() => getTableGridRow(params.scale, params.lineHeight, params.cellWidth)).join('');

	return getContainer(
		classNames.timelineTableGridView,
		{
			'box-sizing': 'border-box',
			position: 'absolute',
			top: 0,
			left: 0,
			height: `${params.height}px`,
			width: `${params.width}px`,
		},
		content,
	);
};

const getTableTask = (task: computedTaskType): string =>
	getContainer(
		classNames.timelineTableTask,
		{
			'box-sizing': 'border-box',
			position: 'absolute',
			top: `${task.top}px`,
			left: `${task.left}px`,
			height: `${task.height}px`,
			width: `${task.width}px`,
			'z-index': 10,
		},
		task.task.text,
		{
			'data-taskid': task.task.id.toString(),
			'data-date': task.task.startDate.getTime().toString(),
		},
	);

const getTableTasks = (height: number, width: number, tasks: computedTaskType[]): string => {
	const content = tasks.map((task) => getTableTask(task)).join('');

	return getContainer(
		classNames.timelineTableTaskView,
		{
			'box-sizing': 'border-box',
			position: 'absolute',
			top: 0,
			left: 0,
			height: `${height}px`,
			width: `${width}px`,
		},
		content,
	);
};

const getComputedTask = (tasks: computedTaskType[], id: number): computedTaskType => {
	const task = tasks.find((e) => e.task.id === id);
	if (typeof task === 'undefined') {
		throw new TypeError(`Cannot find task with id "${id}"`);
	}

	return task;
};

const getTableLinks = (params: tableLinksParams): string => {
	const content = params.links
		.map((link) =>
			getLinkMarkup({
				lineHeight: params.lineHeight,
				link,
				source: getComputedTask(params.tasks, link.source),
				target: getComputedTask(params.tasks, link.target),
			}),
		)
		.join('');

	return getContainer(
		classNames.timelineTableLinkView,
		{
			'box-sizing': 'border-box',
			position: 'absolute',
			top: 0,
			left: 0,
			height: `${params.height}px`,
			width: `${params.width}px`,
		},
		content,
	);
};

const getTaskModel = (scale: scaleCellType[], tasks: internalTaskType[], lineHeight: number, cellWidth: number): computedTaskType[] => {
	const firstDayOnScale = scale[0]?.day;
	if (firstDayOnScale === undefined) {
		throw new Error('The scale is empty');
	}

	return tasks.map((task, index) => {
		const cellIndex = differenceInCalendarDays(task.startDate, firstDayOnScale);
		const taskDurationInDays = differenceInCalendarDays(task.endDate, task.startDate);
		const taskWidth = taskDurationInDays * cellWidth;

		return {
			task,
			top: lineHeight * index + 2,
			left: cellIndex * cellWidth,
			height: lineHeight - 4 - 1,
			width: taskWidth,
		};
	});
};

export class Timeline {
	readonly #config: Config;
	readonly #width: number;
	readonly #scale: scaleCellType[];
	readonly #taskModel: computedTaskType[];

	public constructor(config: Config, width: number) {
		this.#config = config;
		this.#width = width;
		this.#scale = getTimelineScale(config.scale, config.timelineCellWidth, config.scaleStart, config.scaleEnd);
		this.#taskModel = getTaskModel(this.#scale, this.#config.tasks, this.#config.lineHeight, config.timelineCellWidth);
	}

	public getTimelineHeight(): number {
		return this.#config.tasks.length * this.#config.lineHeight;
	}

	public getTimelineWidth(): number {
		return this.#scale.length * this.#config.timelineCellWidth;
	}

	public getHeader(): string {
		const content = getHeaderRow(this.#scale, this.#config.lineHeight, this.#config.timelineCellWidth);

		return getContainer(
			classNames.timelineHeaderView,
			{
				'box-sizing': 'border-box',
				width: `${this.#width}px`,
				display: 'flex',
				'flex-direction': 'row',
				'overflow-x': 'hidden',
				'overflow-y': 'hidden',
			},
			content,
		);
	}

	public getTable(): string {
		const timelineHeight = this.getTimelineHeight();

		const gridLayer = getTableGrids({
			height: timelineHeight,
			width: this.#width,
			lineHeight: this.#config.lineHeight,
			cellWidth: this.#config.timelineCellWidth,
			scale: this.#scale,
			tasks: this.#config.tasks,
		});
		const taskLayer = getTableTasks(timelineHeight, this.#width, this.#taskModel);
		const linkLayer = getTableLinks({
			height: timelineHeight,
			width: this.#width,
			lineHeight: this.#config.lineHeight,
			tasks: this.#taskModel,
			links: this.#config.links,
		});

		return getContainer(
			classNames.timelineTableView,
			{
				'box-sizing': 'border-box',
				position: 'relative',
				width: `${this.#width}px`,
				height: `${timelineHeight}px`,
				'overflow-x': 'hidden',
				'overflow-y': 'hidden',
			},
			gridLayer + taskLayer + linkLayer,
		);
	}

	/**
	 * Attach event handlers for the tasks and links.
	 */
	public attach(): void {
		const parentView = this.#config.getElementByClassName(classNames.timelineTableView);

		parentView.addEventListener(
			'click',
			(event) => {
				this.#onTaskEventHandler(event);
			},
			false,
		);
		parentView.addEventListener(
			'dblclick',
			(event) => {
				this.#onTaskEventHandler(event);
			},
			false,
		);
	}

	#onTaskEventHandler(event: Event): void {
		let taskClickHandler: callbackTaskClickType | null;
		switch (event.type) {
			case 'click': {
				taskClickHandler = this.#config.callbackTaskClick;
				break;
			}

			case 'dblclick': {
				taskClickHandler = this.#config.callbackTaskDblClick;
				break;
			}

			default: {
				throw new Error(`Invalid event type "${event.type}"`);
			}
		}

		if (taskClickHandler === null) {
			return;
		}

		const {target} = event;
		if (!(target instanceof HTMLElement) || !target.matches(`.${classNames.timelineTableTask}`)) {
			return;
		}

		const taskIdString = target.dataset['taskid'];
		if (taskIdString === undefined) {
			throw new TypeError('Attribute "data-taskid" not found');
		}

		const taskID = Number.parseInt(taskIdString, 10);
		const task = this.#config.tasks.find((e) => e.id === taskID);
		if (typeof task === 'undefined') {
			throw new TypeError(`Task with id "${taskID}" not found`);
		}

		taskClickHandler(task);
	}
}
