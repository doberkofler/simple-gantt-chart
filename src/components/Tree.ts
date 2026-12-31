import {classNames} from '../classNames.js';
import {type Config} from '../config.js';
import {getContainer} from '../dom/tags.js';
import {type internalTaskType} from '../internalTypes.js';
import {type headerColumnType} from '../publicTypes.js';

type sizedColumnType = headerColumnType & {width: number};

const calculateHeaderColumnSizes = (columns: headerColumnType[], headerWidth: number): sizedColumnType[] => {
	const allocatedWidth = columns.reduce((total, curr) => (typeof curr.width === 'number' ? total + curr.width : total), 0);
	const numberOfColumnsWithoutWidth = columns.filter((column) => typeof column.width !== 'number').length;
	const withOfUnspecifiedColumn = numberOfColumnsWithoutWidth === 0 ? 0 : Math.round((headerWidth - allocatedWidth) / numberOfColumnsWithoutWidth);

	return columns.map((column) => ({
		title: column.title,
		id: column.id,
		width: typeof column.width === 'number' ? column.width : withOfUnspecifiedColumn,
	}));
};

const getTaskCellContent = (task: internalTaskType, columnId: string): string => {
	switch (columnId) {
		case 'text': {
			return task.text;
		}

		case 'days': {
			return task.days.toString();
		}

		case 'id': {
			return task.id.toString();
		}

		case 'startDate': {
			return task.startDate.toString();
		}

		case 'endDate': {
			return task.endDate.toString();
		}

		default: {
			return '';
		}
	}
};

const getTableCell = (task: internalTaskType, column: sizedColumnType, firstCell: boolean, lastCell: boolean): string => {
	const classes = [classNames.treeTableCell];
	if (!firstCell) {
		classes.push(classNames.borderLeft);
	}
	if (lastCell) {
		classes.push(classNames.borderRightWide);
	}

	const content = getTaskCellContent(task, column.id);

	return getContainer(
		classes,
		{
			height: 'inherit',
			width: `${column.width}px`,
			'box-sizing': 'border-box',
		},
		content,
		{
			'data-columnid': column.id,
			'data-taskid': task.id,
		},
	);
};

const getTableRow = (task: internalTaskType, columns: sizedColumnType[], lineHeight: number): string => {
	const content = columns.map((column, colIndex) => getTableCell(task, column, colIndex === 0, colIndex === columns.length - 1)).join('');

	return getContainer(
		[classNames.treeTableRow, classNames.borderBottom],
		{
			height: `${lineHeight}px`,
			width: 'inherit',
			'box-sizing': 'border-box',
			display: 'flex',
			'flex-direction': 'row',
		},
		content,
		{
			'data-taskid': task.id,
		},
	);
};

const getHeaderCell = (column: sizedColumnType, firstCell: boolean, lastCell: boolean): string => {
	const classes = [classNames.treeHeaderCell, classNames.borderBottom];
	if (!firstCell) {
		classes.push(classNames.borderLeft);
	}
	if (lastCell) {
		classes.push(classNames.borderRightWide);
	}

	return getContainer(
		classes,
		{
			height: 'inherit',
			width: `${column.width}px`,
			'min-width': `${column.width}px`,
			'box-sizing': 'border-box',
		},
		column.title,
	);
};

const getHeaderRow = (header: sizedColumnType[], lineHeight: number): string => {
	const content = header.map((column, colIndex) => getHeaderCell(column, colIndex === 0, colIndex === header.length - 1)).join('');

	return getContainer(
		classNames.treeHeaderRow,
		{
			height: `${lineHeight}px`,
			'box-sizing': 'border-box',
			display: 'flex',
			'flex-direction': 'row',
		},
		content,
	);
};

export class Tree {
	readonly #config: Config;
	readonly #width: number;
	readonly #header: sizedColumnType[];

	public constructor(config: Config, width: number) {
		this.#config = config;
		this.#width = width;
		this.#header = calculateHeaderColumnSizes(config.columns, width);
	}

	public getHeader(): string {
		const styles = {
			'box-sizing': 'border-box',
			width: `${this.#width}px`,
			display: 'flex',
			'flex-direction': 'row',
		};
		const content = getHeaderRow(this.#header, this.#config.lineHeight);

		return getContainer(classNames.treeHeaderView, styles, content);
	}

	public getTable(): string {
		const content = this.#config.tasks.map((task) => getTableRow(task, this.#header, this.#config.lineHeight)).join('');

		return getContainer(
			classNames.treeTableView,
			{
				'box-sizing': 'border-box',
				width: `${this.#width}px`,
			},
			content,
		);
	}
}
