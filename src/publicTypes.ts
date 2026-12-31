/**
 * Task type definition.
 *
 * @typedef {Object} taskType
 * @property {number} id - The unique id of the task.
 * @property {string} text - The title of the task.
 * @property {Date} startDate - The start date of the task.
 * @property {number} days - The duration in days of the task.
 * @property {Array<number>} [dependencies] - The optional list of tasks this tasks depends upon.
 */
export type taskType = {
	id: number;
	text: string;
	startDate: Date;
	days: number;
	dependencies?: number[];
};

/**
 * Tree column type definition.
 *
 * @typedef {Object} headerColumnType
 * @property {string} id - The unique id of the column.
 * @property {string} title - The title of the column.
 * @property {number} [width] - The optional width in pixel of the column.
 */
export type headerColumnType = {
	id: string;
	title: string;
	width?: number;
};

/**
 * Gantt chart configuration options type definition.
 *
 * @typedef {Object} optionsType
 * @property {number} [treeWidthPercentage] - The percentual width of the tree.
 * @property {Array<headerColumnType>} [columns] - The columns of the tree.
 */
export type optionsType = {
	treeWidthPercentage?: number;
	columns?: headerColumnType[];
};

/**
 * Task click callback.
 */
export type callbackTaskClickType = (task: taskType) => void;
