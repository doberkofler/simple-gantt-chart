import {addDays, differenceInCalendarDays, format} from 'date-fns';
import {getDateWitoutTime} from './date.js';

export type scaleType = 'day';

export const ScaleType = {
	day: 'day',
} as const satisfies Record<string, scaleType>;

export type scaleCellType = {
	day: Date;
	dayAsString: string;
	left: number;
};

const getScaleDay = (cellWidth: number, startDate: Date, endDate: Date): scaleCellType[] => {
	if (endDate < startDate) {
		throw new Error('Invalid date range');
	}

	const startDateWithoutTime = getDateWitoutTime(startDate);
	let endDateWithoutTime = getDateWitoutTime(endDate);

	// make it at least 31 days
	const numberOfDays = differenceInCalendarDays(endDateWithoutTime, startDateWithoutTime);
	if (numberOfDays < 31) {
		endDateWithoutTime = addDays(endDateWithoutTime, 31 - numberOfDays);
	}

	const days: scaleCellType[] = [];
	let left = 0;
	for (let day = new Date(startDateWithoutTime); day <= endDateWithoutTime; day = addDays(day, 1)) {
		days.push({
			day: new Date(day),
			dayAsString: format(day, 'd. MMM'),
			left,
		});
		left += cellWidth;
	}

	return days;
};

/**
 * Build the timeline scale cells.
 *
 * @param scale - The scale type.
 * @param cellWidth - The width of one timeline cell.
 * @param startDate - The first date on the scale.
 * @param endDate - The last date on the scale.
 * @returns the scale cells.
 */
export const getTimelineScale = (scale: string, cellWidth: number, startDate: Date, endDate: Date): scaleCellType[] => {
	switch (scale) {
		case ScaleType.day: {
			return getScaleDay(cellWidth, startDate, endDate);
		}
		default: {
			throw new TypeError(`Invalid scale "${scale}"`);
		}
	}
};
