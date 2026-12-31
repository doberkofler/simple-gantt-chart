import {addDays, isValid} from 'date-fns';
import {type Config} from './config.js';
import {type internalTaskType, type linkType} from './internalTypes.js';
import {type taskType} from './publicTypes.js';
import {isDate, isInteger} from './types.js';
import {hasDuplicates} from './util.js';

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const parseTask = (value: unknown): taskType => {
	const record = isRecord(value) ? value : {};
	const {id} = record;
	if (!isInteger(id) || id <= 0) {
		throw new TypeError('The property "id" must be a positive integer');
	}
	const {text} = record;
	if (typeof text !== 'string') {
		throw new TypeError(`The property "text" in task "${id}" must be a string`);
	}
	const {startDate} = record;
	if (!isDate(startDate) || !isValid(startDate)) {
		throw new TypeError(`The property "startDate" in task "${id}" must be a Date`);
	}
	const {days} = record;
	if (!isInteger(days) || days <= 0) {
		throw new TypeError('The property "days" must be a positive integer');
	}

	const rawDependencies = record['dependencies'];
	let dependencies: number[] | undefined;
	if (Array.isArray(rawDependencies)) {
		dependencies = rawDependencies.map((dependency: unknown) => {
			if (typeof dependency !== 'number') {
				throw new TypeError(`The task with id "${id}" has an invalid dependency "${String(dependency)}"`);
			}
			return dependency;
		});
	}

	return dependencies === undefined ? {id, text, startDate, days} : {id, text, startDate, days, dependencies};
};

const getLinks = (tasks: taskType[], taskIds: number[]): linkType[] => {
	const links: linkType[] = [];

	for (const task of tasks) {
		if (!Array.isArray(task.dependencies)) {
			continue;
		}
		if (hasDuplicates(task.dependencies)) {
			throw new TypeError(`The dependencies in the task with id "${task.id}" contain duplicates`);
		}
		for (const source of task.dependencies) {
			if (!taskIds.includes(source)) {
				throw new TypeError(`The task with id "${task.id}" has an invalid dependency "${source}"`);
			}
			links.push({source, target: task.id});
		}
	}

	return links;
};

/**
 * Validate and convert tasks into internal tasks and links.
 *
 * @param tasks - The tasks to process.
 * @param config - The configuration receiving the converted tasks.
 */
export const setData = (tasks: taskType[], config: Config): void => {
	if (!Array.isArray(tasks) || !tasks.every((e: unknown) => isRecord(e))) {
		throw new Error('The method "setData" expects the first parameter to be an array of tasks');
	}

	let scaleStart: Date | null = null;
	let scaleEnd: Date | null = null;

	const taskIds: number[] = [];
	const parsedTasks: taskType[] = [];
	const internalTasks: internalTaskType[] = [];
	for (const value of tasks) {
		const task = parseTask(value);
		if (taskIds.includes(task.id)) {
			throw new TypeError(`The task id "${task.id}" is used more then once`);
		}
		taskIds.push(task.id);

		const endDate = addDays(task.startDate, task.days);
		if (scaleStart === null || task.startDate < scaleStart) {
			scaleStart = task.startDate;
		}
		if (scaleEnd === null || endDate > scaleEnd) {
			scaleEnd = endDate;
		}

		parsedTasks.push(task);
		internalTasks.push({
			id: task.id,
			text: task.text,
			startDate: task.startDate,
			endDate,
			days: task.days,
		});
	}
	config.tasks = internalTasks;

	if (scaleStart !== null) {
		config.scaleStart = scaleStart;
	}
	if (scaleEnd !== null) {
		config.scaleEnd = scaleEnd;
	}

	config.links = getLinks(parsedTasks, taskIds);
};
