import {endOfMonth, startOfMonth} from 'date-fns';
import {v4 as uuid} from 'uuid';
import {getDateWitoutTime} from './date.js';
import {type internalTaskType, type linkType} from './internalTypes.js';
import {type callbackTaskClickType, type headerColumnType, type optionsType} from './publicTypes.js';
import {type scaleType, ScaleType} from './scale.js';

const getDefaultTreeColumns = (): headerColumnType[] => [
	{
		id: 'text',
		title: 'Tasks',
	},
	{
		id: 'days',
		title: 'Days',
		width: 60,
	},
];

const getColumns = (columns: headerColumnType[]): headerColumnType[] => {
	if (!Array.isArray(columns)) {
		throw new TypeError('The option "columns" must be an array');
	}

	const columnIds: string[] = [];
	const newColumns = columns.map((column) => {
		if (columnIds.includes(column.id)) {
			throw new TypeError(`The option columns uses the id "${column.id}" more then once`);
		}
		columnIds.push(column.id);

		return {...column};
	});

	const requiredColumns = ['text', 'days'];
	for (const column of requiredColumns) {
		if (!columnIds.includes(column)) {
			throw new TypeError(`The option "columns" does not contain the required column "${column}"`);
		}
	}

	return newColumns;
};

export class Config {
	public id: string;
	public columns: headerColumnType[];
	public scale: scaleType;
	public treeWidthPercentage: number;
	public timelineCellWidth: number;
	public lineHeight: number;
	public scaleStart: Date;
	public scaleEnd: Date;
	public tasks: internalTaskType[];
	public links: linkType[];
	public callbackTaskClick: callbackTaskClickType | null;
	public callbackTaskDblClick: callbackTaskClickType | null;

	public constructor() {
		const now = new Date();

		this.id = uuid();
		this.columns = getDefaultTreeColumns();
		this.scale = ScaleType.day;
		this.scaleStart = getDateWitoutTime(startOfMonth(now));
		this.scaleEnd = getDateWitoutTime(endOfMonth(now));
		this.treeWidthPercentage = 30;
		this.timelineCellWidth = 60;
		this.lineHeight = 34;
		this.tasks = [];
		this.links = [];
		this.callbackTaskClick = null;
		this.callbackTaskDblClick = null;
	}

	/**
	 * Validate and apply configuration options.
	 *
	 * @param options - The configuration options.
	 */
	public setConfig(options: optionsType): void {
		if (typeof options.treeWidthPercentage !== 'undefined') {
			if (typeof options.treeWidthPercentage === 'number' && options.treeWidthPercentage >= 0 && options.treeWidthPercentage <= 100) {
				this.treeWidthPercentage = options.treeWidthPercentage;
			} else {
				throw new TypeError(`The option "treeWidthPercentage" must be a number between 0 and 100: ${String(options.treeWidthPercentage)}`);
			}
		}

		if (typeof options.columns !== 'undefined') {
			this.columns = getColumns(options.columns);
		}
	}

	/**
	 * Find the rendered root element.
	 *
	 * @returns the root element.
	 */
	public getRootElement(): Element {
		const root = document.querySelector(`[id="${this.id}"]`);
		if (root === null) {
			throw new Error(`The element with id "${this.id}" cannot be found`);
		}

		return root;
	}

	/**
	 * Find exactly one descendant element by class name.
	 *
	 * @param className - The class name to find.
	 * @returns the matching element.
	 */
	public getElementByClassName(className: string): Element {
		const element = this.getRootElement().querySelector(`.${className}`);
		if (element === null) {
			throw new Error(`The selector ".${className}" cannot be found`);
		}

		return element;
	}

	/**
	 * Find all descendant elements by class name.
	 *
	 * @param className - The class name to find.
	 * @returns the matching elements.
	 */
	public getElementsByClassName(className: string): NodeListOf<Element> {
		return this.getRootElement().querySelectorAll(`.${className}`);
	}
}
