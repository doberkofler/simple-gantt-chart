/**
 * Copy the date and reset the time components to midnight.
 *
 * @param date - The date to normalize.
 * @returns a new date with the time set to 00:00:00.000.
 */
export const getDateWitoutTime = (date: Date): Date => {
	const temp = new Date(date);
	temp.setHours(0, 0, 0, 0);
	return temp;
};
