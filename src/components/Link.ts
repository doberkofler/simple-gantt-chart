import {getContainer} from '../dom/tags.js';
import {Direction, VectorDraw, type directionType, type pointType, type vectorType} from '../dom/VectorDraw.js';
import {type computedTaskType, type linkType} from '../internalTypes.js';

type renderLinkPara = {
	lineHeight: number;
	link: linkType;
	source: computedTaskType;
	target: computedTaskType;
};

type wrapperSizesType = {
	top: number;
	height: number;
	lineHeight: number;
	left: number;
	width: number;
};

const getLineSize = (vector: vectorType, lineWidth: number, containerWidth: number): {height: number; width: number; top: number; left: number} => {
	const size = vector.size + lineWidth;

	switch (vector.direction) {
		case Direction.left:
		case Direction.right: {
			return {
				height: lineWidth,
				width: size,
				top: (containerWidth - lineWidth) / 2,
				left: (containerWidth - lineWidth) / 2,
			};
		}

		case Direction.up:
		case Direction.down: {
			return {
				height: size,
				width: lineWidth,
				top: (containerWidth - lineWidth) / 2,
				left: (containerWidth - lineWidth) / 2,
			};
		}

		default: {
			throw new Error(`Invalid direction "${String(vector.direction)}"`);
		}
	}
};

const getLineContainerSize = (vector: vectorType, cellHeight: number, wrapperWidth: number): wrapperSizesType => {
	const y = vector.y + (cellHeight - wrapperWidth) / 2;

	switch (vector.direction) {
		case Direction.left: {
			return {
				top: y,
				height: wrapperWidth,
				lineHeight: wrapperWidth,
				left: vector.x - vector.size - wrapperWidth / 2,
				width: vector.size + wrapperWidth,
			};
		}

		case Direction.right: {
			return {
				top: y,
				lineHeight: wrapperWidth,
				height: wrapperWidth,
				left: vector.x - wrapperWidth / 2,
				width: vector.size + wrapperWidth,
			};
		}

		case Direction.up: {
			return {
				top: y - vector.size,
				lineHeight: vector.size + wrapperWidth,
				height: vector.size + wrapperWidth,
				left: vector.x - wrapperWidth / 2,
				width: wrapperWidth,
			};
		}

		case Direction.down: {
			return {
				top: y,
				lineHeight: vector.size + wrapperWidth,
				height: vector.size + wrapperWidth,
				left: vector.x - wrapperWidth / 2,
				width: wrapperWidth,
			};
		}

		default: {
			throw new TypeError(`Invalid direction "${String(vector.direction)}"`);
		}
	}
};

const getArrowMarkup = (point: pointType, direction: directionType, lineHeight: number, arrowSize: number): string => {
	let top = point.y;
	let left = point.x;

	switch (direction) {
		case Direction.right: {
			top -= (arrowSize - lineHeight) / 2;
			left -= arrowSize;
			break;
		}

		case Direction.left: {
			top -= (arrowSize - lineHeight) / 2;
			break;
		}

		case Direction.up: {
			left -= arrowSize;
			break;
		}

		case Direction.down: {
			top += arrowSize * 2;
			left -= arrowSize;
			break;
		}

		default: {
			throw new Error(`Invalid direction "${String(direction)}"`);
		}
	}

	return getContainer(`gc_link_arrow_${direction}`, {
		position: 'absolute',
		'margin-top': '-3px',
		top: `${top}px`,
		left: `${left}px`,
	});
};

const getLineMarkup = (vector: vectorType, cellHeight: number, lineWidth: number, containerWidth: number): string => {
	const lineRect = getLineSize(vector, lineWidth, containerWidth);
	const inner = getContainer(`gc_link_line_${vector.direction}`, {
		position: 'absolute',
		'margin-top': `${lineRect.top}px`,
		'margin-left': `${lineRect.left}px`,
		height: `${lineRect.height}px`,
		width: `${lineRect.width}px`,
	});

	const wrapperRect = getLineContainerSize(vector, cellHeight, containerWidth);
	return getContainer(
		'gc_link_container_view',
		{
			position: 'absolute',
			top: `${wrapperRect.top}px`,
			left: `${wrapperRect.left}px`,
			height: `${wrapperRect.height}px`,
			width: `${wrapperRect.width}px`,
		},
		inner,
	);
};

const calculateVectors = (sourceTask: computedTaskType, targetTask: computedTaskType, rowHeight: number): {vectors: vectorType[]; lastPoint: pointType} => {
	const fromPoint = {x: sourceTask.left + sourceTask.width, y: sourceTask.top};
	const toPoint = {x: targetTask.left, y: targetTask.top};

	// TODO: find out, why we must adjust the coordinates!
	fromPoint.x += 1;
	fromPoint.y -= 2;
	toPoint.y -= 2;

	const horizontalGap = 12;

	const vectorDraw = new VectorDraw({x: fromPoint.x, y: fromPoint.y});
	const horizontalDistance = toPoint.x - fromPoint.x;

	if (horizontalDistance > 2 * horizontalGap) {
		// the target task is in front of us
		vectorDraw.addVector(Direction.right, horizontalDistance / 2);
		vectorDraw.addVector(Direction.down, toPoint.y - fromPoint.y);
		vectorDraw.addVector(Direction.right, horizontalDistance / 2);
	} else {
		// the target task is behind us
		const verticalDistance = toPoint.y - fromPoint.y;
		const sign = verticalDistance > 0 ? 1 : -1;
		vectorDraw.addVector(Direction.right, horizontalGap);
		vectorDraw.addVector(Direction.down, sign * (rowHeight / 2));
		vectorDraw.addVector(Direction.right, toPoint.x - fromPoint.x - horizontalGap * 2);
		vectorDraw.addVector(Direction.down, sign * (Math.abs(verticalDistance) - rowHeight / 2));
		vectorDraw.addVector(Direction.right, horizontalGap);
	}

	return {
		vectors: vectorDraw.getVectors(),
		lastPoint: vectorDraw.getLastPosition(),
	};
};

/**
 * Render the markup for a link.
 *
 * @param para - The link rendering parameters.
 * @returns the link markup.
 */
export const getLinkMarkup = (para: renderLinkPara): string => {
	const arrowSize = 6;
	const lineWidth = 2;

	const linkPath = calculateVectors(para.source, para.target, para.lineHeight);
	const lastIndex = linkPath.vectors.length - 1;
	const lastVector = linkPath.vectors[lastIndex];
	if (lastVector === undefined) {
		throw new Error('The link path is empty');
	}

	const linesMarkup = linkPath.vectors
		.map((vector, index) => {
			const lineVector = index === lastIndex ? {...vector, size: vector.size - arrowSize} : vector;
			return getLineMarkup(
				lineVector,
				para.lineHeight, // cell height
				lineWidth, // line width
				para.lineHeight, // container width
			);
		})
		.join('');

	const arrowMarkup = getArrowMarkup(linkPath.lastPoint, lastVector.direction, para.lineHeight, arrowSize);

	return linesMarkup + arrowMarkup;
};
